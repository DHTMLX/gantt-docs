// The heading id Docusaurus generates when a heading has no explicit `{#id}` (github-slugger rules:
// lower case, markup and punctuation dropped except `-` and `_`, each whitespace character becomes `-`).
// Duplicate headings on one page get `-1`, `-2` suffixes from Docusaurus; `uniqueSlugs` applies that.
// The heading text is trimmed before punctuation is removed, as in Docusaurus: `onFilter ()` gives
// `onfilter-`.
export function slug(headingText) {
  return decodeEntities(headingText.replace(/<[^>]+>/gu, ""))
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s_-]/gu, "")
    .replace(/\s/gu, "-");
}

const NAMED = { lt: "<", gt: ">", amp: "&", quot: '"', apos: "'", nbsp: " " };

// Entities in a heading are text to the slugger: `&#60;script&#62;` slugs as `script`.
function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/giu, (whole, name) => {
    if (name[0] === "#") return String.fromCodePoint(name[1].toLowerCase() === "x" ? parseInt(name.slice(2), 16) : Number(name.slice(1)));
    return NAMED[name.toLowerCase()] ?? whole;
  });
}

export function uniqueSlugs(headingTexts) {
  const seen = new Map();
  return headingTexts.map((text) => {
    const base = slug(text);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  });
}

// The "compact" form older translations used for anchors: the slug without `-` and `_`.
export function compact(id) {
  return id.replace(/[-_]/gu, "");
}
