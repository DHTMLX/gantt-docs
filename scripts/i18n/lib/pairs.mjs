import { parsePage } from "./blocks.mjs";
import { protect, hasProse } from "./inline.mjs";

// Aligned English and translated prose of one page, for a verifier that judges meaning only.
// Segments pair one to one when both pages have the same sequence of prose segment kinds; otherwise
// pairing goes section by section (between headings), and a section that does not align is shown
// as two whole blocks.

function prose(page) {
  return page.segments
    .map((s, index) => ({ index, kind: s.kind, text: s.source }))
    .filter((s) => hasProse(protect(s.text).text));
}

function sections(list) {
  const out = [[]];
  for (const s of list) {
    if (s.kind === "heading") out.push([]);
    out.at(-1).push(s);
  }
  return out;
}

const shape = (list) => list.map((s) => s.kind).join(",");

export function pairsFor(english, translated) {
  const en = prose(parsePage(english.text));
  const tr = prose(parsePage(translated.text));
  if (shape(en) === shape(tr)) return { aligned: true, items: en.map((e, i) => ({ kind: e.kind, segments: [e.index], en: e.text, tr: tr[i].text })) };
  const a = sections(en);
  const b = sections(tr);
  if (a.length !== b.length) return { aligned: false, items: [{ kind: "page", segments: en.map((s) => s.index), en: en.map((s) => s.text).join("\n\n"), tr: tr.map((s) => s.text).join("\n\n") }] };
  const items = [];
  a.forEach((section, k) => {
    if (shape(section) === shape(b[k])) section.forEach((e, i) => items.push({ kind: e.kind, segments: [e.index], en: e.text, tr: b[k][i].text }));
    else items.push({ kind: "section", segments: section.map((s) => s.index), en: section.map((s) => s.text).join("\n\n"), tr: b[k].map((s) => s.text).join("\n\n") });
  });
  return { aligned: false, items };
}

// Link targets are dropped: the checker compares them, and the verifier needs only the labels.
const compactText = (text) => text.replace(/\]\([^)\s]*(?:\s+"[^"]*")?\)/gu, "]");

// Each item is numbered with its English segment number, the number in a segments file; a whole
// section or page shows its first and last segment. `changed` (a set of segment numbers) marks the
// items that hold changed segments.
const label = (segments) => (segments.length === 0 ? "-" : segments.length === 1 ? `${segments[0]}` : `${segments[0]}-${segments.at(-1)}`);

export function formatPairs(page, { aligned, items }, { changed = null } = {}) {
  const head = `# ${page}${aligned ? "" : " (not fully aligned: some parts are shown as whole sections)"}\n`;
  const mark = (item) => (changed && item.segments.some((s) => changed.has(s)) ? " (changed)" : "");
  return head + items.map((item) => `\n## ${label(item.segments)} ${item.kind}${mark(item)}\nEN: ${compactText(item.en)}\nTR: ${compactText(item.tr)}\n`).join("");
}
