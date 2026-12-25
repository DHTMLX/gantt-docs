import { parsePage, renderPage, sources, headingTexts } from "./blocks.mjs";
import { protect, restore, hasProse } from "./inline.mjs";

// The segments file is what a translator reads and returns: one entry per prose segment, with every
// protected part replaced by a placeholder. Format:
//
//   @@ <index> <kind> @@
//   <text, one or more lines>
//
// `index` is the segment's position on the English page; entries are separated by a blank line.
const MARKER = /^@@ (\d+) ([\w-]+) @@$/gmu;

// The prose segments of an English page, protected. `only` limits the result to the given indexes.
export function extractSegments(englishText, { only = null } = {}) {
  const page = parsePage(englishText);
  const entries = [];
  page.segments.forEach((segment, index) => {
    if (only && !only.has(index)) return;
    const { text } = protect(segment.source);
    if (hasProse(text)) entries.push({ index, kind: segment.kind, text });
  });
  return entries;
}

export function formatSegments(entries, header) {
  const body = entries.map((e) => `@@ ${e.index} ${e.kind} @@\n${e.text}\n`).join("\n");
  return `${header ? `<!-- ${header} -->\n\n` : ""}${body}`;
}

export function parseSegments(fileText) {
  const text = fileText.replace(/\r\n/gu, "\n");
  const markers = [...text.matchAll(MARKER)];
  const result = new Map();
  markers.forEach((marker, k) => {
    const start = marker.index + marker[0].length + 1;
    const end = k + 1 < markers.length ? markers[k + 1].index : text.length;
    const index = Number(marker[1]);
    if (result.has(index)) throw new Error(`segment ${index} appears more than once`);
    result.set(index, { kind: marker[2], text: text.slice(start, end).replace(/^\n+/u, "").trimEnd() });
  });
  return result;
}

// The raw Markdown of one translated segment, or the problems that prevent it. Both write paths
// (`assemble` and `delta --apply`) use it, so a translated entry is validated the same way.
export function translatedSource(index, segment, entry, tokens = protect(segment.source).tokens) {
  const problems = [];
  if (entry.kind !== segment.kind) problems.push(`segment ${index}: kind ${entry.kind}, English has ${segment.kind}`);
  if (entry.text.trim() === "") return { problems: [...problems, `segment ${index} is empty`] };
  try {
    // A list item whose text starts on the next line keeps that line break.
    const lead = segment.source.match(/^\n*/u)[0];
    return { problems, text: restore(lead + entry.text, tokens) };
  } catch (error) {
    return { problems: [...problems, `segment ${index}: ${error.message}`] };
  }
}

// Builds the translated page from the English page and the translated segments. Segments without
// prose keep their English source. `previous` (index -> raw translated text) supplies segments that
// are not in `translated`, for an update of an existing page. Throws with every problem found.
export function assemble(englishText, translated, { previous = new Map() } = {}) {
  const page = parsePage(englishText);
  const texts = sources(page);
  const problems = [];
  const expected = new Set();
  page.segments.forEach((segment, index) => {
    const { text, tokens } = protect(segment.source);
    if (!hasProse(text)) return;
    expected.add(index);
    const entry = translated.get(index);
    if (!entry) {
      if (previous.has(index)) texts[index] = previous.get(index);
      else problems.push(`segment ${index} (${segment.kind}) is missing`);
      return;
    }
    const result = translatedSource(index, segment, entry, tokens);
    if (result.problems.length > 0) problems.push(...result.problems);
    else texts[index] = result.text;
  });
  for (const index of translated.keys()) {
    if (!expected.has(index)) problems.push(`segment ${index} does not exist on the English page`);
  }
  if (problems.length > 0) throw new Error(problems.join("\n"));
  return renderPage(page, texts, { idSources: headingTexts(page) });
}
