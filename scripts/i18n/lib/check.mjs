import { parsePage, TRANSLATABLE_FRONT_MATTER } from "./blocks.mjs";
import { inlineFacts, protect, PLACEHOLDER } from "./inline.mjs";
import { normalizeCode, firstDifference } from "./code-compare.mjs";
import { lcsPairs } from "./lcs.mjs";

// Mechanical comparison of a translated page with its English page. Each finding has a severity:
// `defect` (the page is wrong) or `warning` (worth a look; legitimate cases exist). A finding that
// lists items also has `subject` (the message without the list) and `items`: [{ value, count }].
// `english` and `translated` are decoded pages from text.mjs.

const SCRIPTS = {
  hangul: { pattern: /[가-힣ᄀ-ᇿ㄰-㆏]/u, allowed: ["ko"] },
  cyrillic: { pattern: /[Ѐ-ӿ]/u, allowed: ["ru"] },
  han: { pattern: /[一-鿿]/u, allowed: ["zh", "ko"] },
  kana: { pattern: /[぀-ヿ]/u, allowed: [] }
};
const MALFORMED_LINKS = [
  { pattern: /\]\([^()\s]*）/u, what: "a link closed with a full-width `）`" },
  { pattern: /］\(|\]（/u, what: "a link written with full-width brackets" },
  { pattern: /\[\[[^\]]*\]\([^)]*\)\]/u, what: "a link wrapped in an extra pair of `[ ]`" },
  { pattern: /\]\s+\((?:\/|[\w./-]+\.mdx?|https?:)/u, what: "a space between `]` and `(` of a link" }
];
const UNTRANSLATED_MIN_WORDS = 5;

// `base` (optional): { english, translated } decoded pages before the change, see
// compareFrontMatterWithBase.
export function checkPage(english, translated, locale, { base = null } = {}) {
  const findings = [];
  const defect = (kind, message, detail = {}) => findings.push({ severity: "defect", kind, message, ...detail });
  const warning = (kind, message, detail = {}) => findings.push({ severity: "warning", kind, message, ...detail });

  if (translated.bom) defect("encoding", "the page starts with a UTF-8 BOM");
  if (translated.mixed) defect("line-endings", "the page mixes CRLF and LF line endings");
  else if (translated.eol !== english.eol) defect("line-endings", `line endings are ${name(translated.eol)}, English uses ${name(english.eol)}`);

  const en = parsePage(english.text);
  const tr = parsePage(translated.text);

  compareFrontMatter(en, tr, defect);
  if (base) compareFrontMatterWithBase(en, tr, base, defect);
  compareSequence("heading levels", levels(en), levels(tr), defect, "headings");
  compareSequence("admonition markers", admonitions(en), admonitions(tr), defect, "admonitions");
  compareSequence("module lines", moduleLines(en), moduleLines(tr), defect, "modules");
  compareSequence("@-notation lines", atKeys(en), atKeys(tr), defect, "notation");
  compareTables(en, tr, defect);
  compareCode(en, tr, defect, warning);
  compareInline(en, tr, defect, warning);
  checkProse(en, tr, locale, defect, warning);
  return findings;
}

function name(eol) {
  return eol === "\r\n" ? "CRLF" : "LF";
}

function compareFrontMatter(en, tr, defect) {
  const keys = (page) => page.blocks.find((b) => b.type === "frontmatter")?.keys ?? [];
  const missing = keys(en).filter((k) => !keys(tr).includes(k));
  if (missing.length > 0) defect("front-matter", `front matter lacks ${missing.map((k) => `\`${k}\``).join(", ")}`);
  const enFields = frontMatterValues(en);
  const empty = [...frontMatterValues(tr)].filter(([, value]) => value.trim() === "").map(([key]) => key).concat(blankFrontMatterKeys(tr));
  for (const key of empty) {
    if ((enFields.get(key) ?? "").trim() !== "") defect("front-matter", `front matter \`${key}\` is empty`);
  }
}

// Translatable keys written with no value at all (`title:`): the parser keeps such a line literal.
// A key followed by indented lines (a YAML block value) is not blank.
function blankFrontMatterKeys(page) {
  const block = page.blocks.find((b) => b.type === "frontmatter");
  if (!block) return [];
  // A value segment stands in as one non-blank character, so only keys without a value stay blank.
  const lines = block.pieces.map((p) => (typeof p === "string" ? p : "\u0001")).join("").split("\n");
  return lines.flatMap((line, i) => {
    const m = line.match(/^(\w+):[ \t]*$/u);
    return m && TRANSLATABLE_FRONT_MATTER.has(m[1]) && !/^[ \t]/u.test(lines[i + 1] ?? "") ? [m[1]] : [];
  });
}

// Translatable front matter values (title, description and the others) of a parsed page.
function frontMatterValues(page) {
  const block = page.blocks.find((b) => b.type === "frontmatter");
  const values = new Map();
  if (!block) return values;
  for (const piece of block.pieces) if (typeof piece === "object") values.set(page.segments[piece.seg].kind, page.segments[piece.seg].source);
  return values;
}

// A translated front matter value must change only when its English value changed. `base` holds the
// decoded English page at the translation's sync commit and the decoded translated page at the task's
// base commit; a field changed in the translation while English kept it is a defect (task 04 met an
// overwritten `sidebar_label`).
function compareFrontMatterWithBase(en, tr, base, defect) {
  const enNow = frontMatterValues(en);
  const enBefore = frontMatterValues(parsePage(base.english.text));
  const trBefore = frontMatterValues(parsePage(base.translated.text));
  for (const [key, value] of frontMatterValues(tr)) {
    if (!trBefore.has(key) || trBefore.get(key) === value) continue;
    if (enBefore.get(key) === enNow.get(key)) {
      defect("front-matter", `front matter \`${key}\` changed from "${trBefore.get(key)}" to "${value}", but English \`${key}\` did not change`);
    }
  }
}

function levels(page) {
  return page.blocks.filter((b) => b.type === "heading").map((b) => `h${b.level}`);
}
function admonitions(page) {
  return page.blocks.filter((b) => b.type === "admonition").map((b) => `${b.marker}${b.name}`);
}
function moduleLines(page) {
  return page.blocks.filter((b) => b.type === "module").map((b) => b.pieces[0].trim());
}
function atKeys(page) {
  return page.blocks.filter((b) => b.type === "at").map((b) => `@${b.key}`);
}

function compareSequence(what, a, b, defect, kind) {
  if (a.join("\n") === b.join("\n")) return;
  const at = a.findIndex((x, i) => x !== b[i]);
  const i = at < 0 ? a.length : at;
  defect(kind, `${what} differ: English has ${a.length}, translation ${b.length}; first difference at #${i + 1} (English ${a[i] ?? "none"}, translation ${b[i] ?? "none"})`);
}

function compareTables(en, tr, defect) {
  const rows = (page) => page.blocks.filter((b) => b.type === "table-row" || b.type === "table-separator").map((b) => b.cells);
  const a = rows(en);
  const b = rows(tr);
  if (a.length !== b.length) {
    defect("tables", `table rows differ: English has ${a.length}, translation ${b.length}`);
    return;
  }
  a.forEach((cells, i) => {
    if (cells !== b[i]) defect("tables", `table row #${i + 1} has ${b[i]} cells, English has ${cells} (an unescaped \`|\` splits a cell)`);
  });
}

function compareCode(en, tr, defect, warning) {
  const blocks = (page) => page.blocks.filter((b) => b.type === "code");
  const a = blocks(en);
  const b = blocks(tr);
  if (a.length !== b.length) {
    // Pair blocks by content so that one missing block does not shift every later comparison.
    const key = (block) => normalizeCode(block.body, block.info).join("\n").replace(/\s+/gu, "");
    const matched = lcsPairs(a.map(key), b.map(key));
    const missing = a.map((_, i) => i).filter((i) => !matched.has(i));
    const used = new Set(matched.values());
    const extra = b.map((_, i) => i).filter((i) => !used.has(i));
    const first = (blocks, list) => list.slice(0, 5).map((i) => `#${i + 1} (\`${normalizeCode(blocks[i].body, blocks[i].info)[0] ?? ""}\`)`).join(", ");
    defect("code", `code blocks differ: English has ${a.length}, translation ${b.length}; English blocks without an equal translated block: ${first(a, missing) || "none"}${missing.length > 5 ? ", ..." : ""}; translated blocks without an equal English block: ${first(b, extra) || "none"}${extra.length > 5 ? ", ..." : ""}`);
    return;
  }
  for (let i = 0; i < a.length; i += 1) {
    if (a[i].info !== b[i].info) defect("code", `code block #${i + 1}: info string \`${b[i].info}\`, English \`${a[i].info}\``);
    const english = normalizeCode(a[i].body, a[i].info);
    const translated = normalizeCode(b[i].body, b[i].info);
    const diff = firstDifference(english, translated);
    if (!diff) continue;
    const message = `code block #${i + 1} differs from English (comments and spacing ignored): English \`${diff.english}\`, translation \`${diff.translated}\``;
    if (firstDifference(english, translated, { literals: true })) defect("code", message);
    else warning("code-strings", `${message}; only string contents differ`);
  }
}

function proseSources(page) {
  return page.segments.map((s) => s.source);
}

function compareInline(en, tr, defect, warning) {
  const facts = (page) => proseSources(page).map(inlineFacts);
  const collect = (list, key, map = (x) => x) => list.flatMap((f) => f[key].map(map));
  const a = facts(en);
  const b = facts(tr);
  // `/x.md`, `./x.md`, `x.md` and the site path `/x/` name the same page; the anchor is the anchors
  // command's business.
  const withoutAnchor = (t) => {
    const target = t.replace(/#.*$/u, "");
    if (target === "" && t.startsWith("#")) return "(same-page anchor)";
    if (/^[a-z]+:/iu.test(target)) return target;
    return target.replace(/^\.?\//u, "").replace(/\/$/u, "").replace(/\.mdx?$/u, "").replace(/(^|\/)index$/u, "");
  };
  multisetDiff("inline code", collect(a, "code"), collect(b, "code"), defect, "inline-code");
  multisetDiff("link targets", collect(a, "targets", withoutAnchor), collect(b, "targets", withoutAnchor), defect, "links");
  multisetDiff("URLs", collect(a, "urls"), collect(b, "urls"), warning, "urls");
}

function multisetDiff(what, english, translated, report, kind) {
  const count = (list) => list.reduce((m, x) => m.set(x, (m.get(x) ?? 0) + 1), new Map());
  const a = count(english);
  const b = count(translated);
  const surplus = (from, to) => [...from].filter(([x, n]) => (to.get(x) ?? 0) < n).map(([x, n]) => ({ value: x, count: n - (to.get(x) ?? 0) }));
  const list = (items) => items.map(({ value, count }) => `\`${value}${count > 1 ? ` (x${count})` : ""}\``).join(", ");
  const missing = surplus(a, b);
  const extra = surplus(b, a);
  if (missing.length > 0) report(kind, `${what} missing in the translation: ${list(missing)}`, { subject: `${what} missing in the translation`, items: missing });
  if (extra.length > 0) report(kind, `${what} not in English: ${list(extra)}`, { subject: `${what} not in English`, items: extra });
}

function checkProse(en, tr, locale, defect, warning) {
  const englishTexts = new Set(proseSources(en).map((s) => s.trim()));
  const englishUrls = new Set(proseSources(en).flatMap((s) => inlineFacts(s).urls));
  const untranslated = [];
  tr.segments.forEach((segment) => {
    const { text: protectedText, tokens } = protect(segment.source);
    const visible = protectedText.replace(PLACEHOLDER, " ");
    for (const [script, rule] of Object.entries(SCRIPTS)) {
      if (!rule.allowed.includes(locale) && rule.pattern.test(visible)) {
        defect("script", `${script} text in a ${locale} page: "${excerpt(segment.source)}"`);
      }
    }
    for (const rule of MALFORMED_LINKS) {
      if (rule.pattern.test(segment.source)) defect("links", `${rule.what}: "${excerpt(segment.source)}"`);
    }
    // A bare URL with no space before the next word: Markdown takes the word into the URL, which
    // gives a wrong link, or with a port (`http://localhost:5173**...`) a docs build that fails.
    if (tokens.some((t) => t.kind === "url" && /[^\x00-\x7F]/u.test(t.value) && !englishUrls.has(t.value))) {
      defect("links", `a URL that runs into the text after it (no space): "${excerpt(segment.source)}"`);
    }
    const words = visible.match(/\p{L}+/gu) ?? [];
    if (words.length >= UNTRANSLATED_MIN_WORDS && englishTexts.has(segment.source.trim()) && segment.kind !== "cell") {
      untranslated.push(excerpt(segment.source));
    }
  });
  if (untranslated.length > 0) {
    warning("untranslated", `${untranslated.length} segment(s) identical to English, e.g. "${untranslated[0]}"`);
  }
}

function excerpt(text) {
  const flat = text.replace(/\s+/gu, " ").trim();
  return flat.length > 90 ? `${flat.slice(0, 87)}...` : flat;
}
