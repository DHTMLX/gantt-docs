import { parseScalar, formatScalar } from "./yaml-scalar.mjs";
import { uniqueSlugs } from "./slug.mjs";

// Splits a docs page (LF text) into blocks. A block is a template of literal pieces and segment
// references; `segments` holds the prose that a translation may replace. Rendering the template with
// the segment sources gives the page back byte for byte.
//
// The parser is line-based and covers the constructs of gantt-docs and scheduler-docs: front matter,
// fenced code, headings, admonitions, Markdown tables, list items, block quotes, HTML/JSX lines,
// `import`/`export` lines, `@short:`-style lines, and paragraphs.

const FENCE = /^(\s*)(`{3,}|~{3,})/u;
const HEADING = /^(#{1,6})([ \t]+)(.*?)(?:([ \t]*)\{#([^}\s]+)\})?([ \t]*)$/u;
const ADMONITION = /^(\s*)(:{3,})([A-Za-z]*)(.*)$/u;
const TABLE_ROW = /^\s*\|/u;
const LIST_ITEM = /^(\s*)([-*+]|\d+[.)])([ \t]+)(.*)$/u;
const QUOTE = /^(\s*>[ \t]?)(.*)$/u;
const AT_NOTATION = /^@(\w+):(.*)$/u;
const MODULE_LINE = /^(import|export)\s/u;
const HTML_LINE = /^\s*<[!/A-Za-z]/u;
export const TRANSLATABLE_FRONT_MATTER = new Set(["title", "sidebar_label", "description", "metaTitle", "metaDescription"]);

export function parsePage(text) {
  const lines = text.split("\n");
  const finalNewline = lines.at(-1) === "";
  if (finalNewline) lines.pop();
  const blocks = [];
  const segments = [];
  const segment = (kind, source, extra = {}) => {
    segments.push({ kind, source, ...extra });
    return { seg: segments.length - 1, ...extra.render };
  };
  let i = 0;

  const delimiter = (line) => /^---[ \t]*$/u.test(line);
  if (lines.length > 0 && delimiter(lines[0])) {
    const end = lines.findIndex((line, k) => k > 0 && delimiter(line));
    if (end > 0) {
      const pieces = [`${lines[0]}\n`];
      for (const line of lines.slice(1, end)) {
        const field = line.match(/^([\w-]+):(\s*)(.*)$/u);
        if (field && TRANSLATABLE_FRONT_MATTER.has(field[1]) && field[3].trim() !== "") {
          const trail = field[3].match(/\s*$/u)[0];
          const { text: value, style } = parseScalar(field[3]);
          pieces.push(`${field[1]}:${field[2]}`, segment(field[1], value, { render: { yaml: style } }), `${trail}\n`);
        } else {
          pieces.push(`${line}\n`);
        }
      }
      pieces.push(`${lines[end]}\n`);
      blocks.push({ type: "frontmatter", pieces, keys: lines.slice(1, end).map((l) => l.match(/^([\w-]+):/u)?.[1]).filter(Boolean) });
      i = end + 1;
    }
  }

  while (i < lines.length) {
    const line = lines[i];
    const fence = line.match(FENCE);
    if (fence) {
      const marker = fence[2];
      let j = i + 1;
      while (j < lines.length && !closesFence(lines[j], marker)) j += 1;
      const end = Math.min(j, lines.length - 1);
      blocks.push({ type: "code", pieces: [joinLines(lines.slice(i, end + 1))], info: line.slice(fence[0].length).trim(), body: lines.slice(i + 1, j) });
      i = end + 1;
      continue;
    }
    if (line.trim() === "") {
      blocks.push({ type: "blank", pieces: [`${line}\n`] });
      i += 1;
      continue;
    }
    if (line.trimStart().startsWith("<!--")) {
      let j = i;
      while (j < lines.length - 1 && !lines[j].includes("-->")) j += 1;
      blocks.push({ type: "comment", pieces: [joinLines(lines.slice(i, j + 1))] });
      i = j + 1;
      continue;
    }
    const heading = line.match(HEADING);
    if (heading) {
      const pieces = [`${heading[1]}${heading[2]}`, segment("heading", heading[3])];
      blocks.push({ type: "heading", level: heading[1].length, id: heading[5] ?? null, idGap: heading[4] ?? " ", pieces, tail: `${heading[6]}\n` });
      i += 1;
      continue;
    }
    const admonition = line.match(ADMONITION);
    if (admonition && admonition[2].length >= 3) {
      const title = admonition[4];
      const pieces = [`${admonition[1]}${admonition[2]}${admonition[3]}`];
      if (title.trim() !== "") {
        const lead = title.match(/^\s*/u)[0];
        const trail = title.match(/\s*$/u)[0];
        pieces.push(lead, segment("admonition-title", title.trim()), `${trail}\n`);
      } else {
        pieces.push(`${title}\n`);
      }
      blocks.push({ type: "admonition", marker: admonition[2], name: admonition[3], pieces });
      i += 1;
      continue;
    }
    if (MODULE_LINE.test(line)) {
      blocks.push({ type: "module", pieces: [`${line}\n`] });
      i += 1;
      continue;
    }
    const at = line.match(AT_NOTATION);
    if (at) {
      const pieces = at[1] === "short" && at[2].trim() !== ""
        ? [`@short:${at[2].match(/^\s*/u)[0]}`, segment("short", at[2].trim()), `${at[2].match(/\s*$/u)[0]}\n`]
        : [`${line}\n`];
      blocks.push({ type: "at", key: at[1], pieces });
      i += 1;
      continue;
    }
    if (TABLE_ROW.test(line)) {
      blocks.push(tableRow(line, segment));
      i += 1;
      continue;
    }
    if (HTML_LINE.test(line)) {
      // An opening tag whose attributes run over several lines stays one literal block.
      if (/^\s*<[A-Za-z][^>]*$/u.test(line)) {
        let j = i;
        while (j < lines.length - 1 && !lines[j].includes(">")) j += 1;
        blocks.push({ type: "html", pieces: [joinLines(lines.slice(i, j + 1))] });
        i = j + 1;
        continue;
      }
      blocks.push(proseLine("html", "", line, segment));
      i += 1;
      continue;
    }
    const quote = line.match(QUOTE);
    if (quote) {
      blocks.push(proseLine("quote", quote[1], quote[2], segment));
      i += 1;
      continue;
    }
    // List item or paragraph: continuation lines join the segment until a blank line or a new block.
    const item = line.match(LIST_ITEM);
    let j = i + 1;
    while (j < lines.length && continues(lines[j])) j += 1;
    const continuation = lines.slice(i + 1, j);
    // Continuation lines keep any indentation beyond their common minimum inside the segment.
    const indent = continuation.map((l) => l.match(/^\s*/u)[0]).reduce((a, b) => (b.length < a.length ? b : a), continuation[0]?.match(/^\s*/u)[0] ?? "");
    const rest = continuation.map((l) => l.slice(indent.length));
    if (item) {
      const prefix = `${item[1]}${item[2]}${item[3]}`;
      blocks.push(proseBlock("item", prefix, [item[4], ...rest], indent, segment));
    } else {
      const lead = line.match(/^\s*/u)[0];
      blocks.push(proseBlock("paragraph", lead, [line.slice(lead.length), ...rest], indent, segment));
    }
    i = j;
  }

  // The template ends every line with "\n"; a page without a final newline drops the last one.
  const last = blocks.at(-1);
  if (last && !finalNewline) last.dropFinalNewline = true;
  return { blocks, segments };
}

function continues(line) {
  return line.trim() !== ""
    && !FENCE.test(line)
    && !HEADING.test(line)
    && !(ADMONITION.test(line) && line.trimStart().startsWith(":::"))
    && !TABLE_ROW.test(line)
    && !LIST_ITEM.test(line)
    && !QUOTE.test(line)
    && !AT_NOTATION.test(line)
    && !MODULE_LINE.test(line)
    && !HTML_LINE.test(line)
    && !line.trimStart().startsWith("<!--");
}

function closesFence(line, marker) {
  const match = line.match(/^\s*(`{3,}|~{3,})\s*$/u);
  return Boolean(match) && match[1][0] === marker[0] && match[1].length >= marker.length;
}

function joinLines(lines) {
  return lines.map((l) => `${l}\n`).join("");
}

function proseLine(type, prefix, body, segment) {
  const lead = body.match(/^\s*/u)[0];
  const trail = body.slice(lead.length).match(/\s*$/u)[0];
  const core = body.slice(lead.length, body.length - trail.length);
  if (core === "") return { type, pieces: [`${prefix}${body}\n`] };
  return { type, pieces: [`${prefix}${lead}`, segment(type, core), `${trail}\n`] };
}

function proseBlock(type, prefix, textLines, indent, segment) {
  const source = textLines.join("\n");
  const trail = source.match(/[ \t]*$/u)[0];
  const core = source.slice(0, source.length - trail.length);
  return { type, pieces: [prefix, segment(type, core, { render: { indent } }), `${trail}\n`] };
}

// Splits a Markdown table row on `|` outside code spans and not escaped.
export function splitCells(line) {
  const cells = [];
  let current = "";
  let tick = 0;
  for (let k = 0; k < line.length; k += 1) {
    const ch = line[k];
    if (ch === "`") {
      let run = 1;
      while (line[k + run] === "`") run += 1;
      if (tick === 0) tick = run;
      else if (tick === run) tick = 0;
      current += line.slice(k, k + run);
      k += run - 1;
      continue;
    }
    if (ch === "\\" && line[k + 1] === "|") {
      current += "\\|";
      k += 1;
      continue;
    }
    if (ch === "|" && tick === 0) {
      cells.push(current);
      current = "";
      continue;
    }
    current += ch;
  }
  cells.push(current);
  return cells;
}

function tableRow(line, segment) {
  const cells = splitCells(line);
  const separator = cells.slice(1, -1).every((c) => /^\s*:?-+:?\s*$/u.test(c)) && cells.length > 2;
  const pieces = [];
  cells.forEach((cell, index) => {
    if (index > 0) pieces.push("|");
    const lead = cell.match(/^\s*/u)[0];
    const core = cell.trim();
    const trail = cell.slice(lead.length + core.length);
    if (separator || core === "" || index === 0 || index === cells.length - 1 && core === "") {
      pieces.push(cell);
    } else {
      pieces.push(lead, segment("cell", core), trail);
    }
  });
  pieces.push("\n");
  // Cells between the outer pipes; a row without a closing pipe keeps its last cell.
  const count = cells.length - 1 - (cells.at(-1).trim() === "" ? 1 : 0);
  return { type: separator ? "table-separator" : "table-row", cells: count, pieces };
}

// Renders the page. `texts[i]` replaces segment i (raw Markdown, inline markup included).
// With `addIds`, every heading of level 2 and below without an explicit id gets `{#<slug of idSource>}`,
// where `idSources` are the English heading texts in page order.
export function renderPage(page, texts, { idSources = null } = {}) {
  const headingIds = idSources ? uniqueSlugs(idSources) : null;
  let headingIndex = -1;
  let out = "";
  for (const block of page.blocks) {
    if (block.type === "heading") headingIndex += 1;
    out += renderBlock(block, texts, { addId: headingIds && block.type === "heading" ? headingIds[headingIndex] : null });
  }
  return out;
}

// One block. `addId` is the id a heading without an explicit id gets (headings of level 2 and below).
export function renderBlock(block, texts, { addId = null } = {}) {
  let chunk = "";
  for (const piece of block.pieces) {
    if (typeof piece === "string") {
      chunk += piece;
      continue;
    }
    const text = texts[piece.seg];
    if (piece.yaml !== undefined) chunk += formatScalar(text, piece.yaml);
    else if (piece.indent !== undefined) chunk += text.split("\n").join(`\n${piece.indent}`);
    else chunk += text;
  }
  if (block.type === "heading") {
    if (block.id) chunk += `${block.idGap}{#${block.id}}`;
    else if (addId && block.level >= 2) chunk += ` {#${addId}}`;
    chunk += block.tail;
  }
  if (block.dropFinalNewline) chunk = chunk.slice(0, -1);
  return chunk;
}

// Segment indexes a block refers to.
export function blockSegments(block) {
  return block.pieces.filter((p) => typeof p !== "string").map((p) => p.seg);
}

export function sources(page) {
  return page.segments.map((s) => s.source);
}

// English heading texts in page order, for `renderPage(..., { idSources })`.
export function headingTexts(page) {
  return page.blocks.filter((b) => b.type === "heading").map((b) => page.segments[b.pieces[1].seg].source);
}
