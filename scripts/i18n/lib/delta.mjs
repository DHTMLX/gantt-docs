import { existsSync } from "node:fs";
import { join } from "node:path";
import { parsePage, renderBlock, blockSegments, sources, headingTexts } from "./blocks.mjs";
import { protect, hasProse } from "./inline.mjs";
import { translatedSource } from "./segments.mjs";
import { uniqueSlugs } from "./slug.mjs";
import { decodePage, readPage, writePage } from "./text.mjs";
import { showFile } from "./git.mjs";
import { lcsPairs } from "./lcs.mjs";
import { englishRoot, localeRoot } from "./repo.mjs";

// Update of a translated page after English changed. The translated page must align block by block
// with the English page at the recorded commit (same non-blank block types in the same order). Then:
// a block that English did not change keeps its translated text as is; a changed or new block is
// built from the new English page, and only its prose goes to the translator; a removed block goes.
// Front matter is handled field by field, so a translated label survives a change of another field.

const nonBlank = (page) => page.blocks.map((block, index) => ({ block, index })).filter(({ block }) => block.type !== "blank");

function blockKey(page, block) {
  return `${block.type}\u0000${renderBlock(block, sources(page))}`;
}

function alignment(oldEnglish, translated) {
  const a = nonBlank(oldEnglish);
  const b = nonBlank(translated);
  if (a.length !== b.length) return { aligned: false, reason: `${a.length} English blocks, ${b.length} translated` };
  const at = a.findIndex((x, i) => x.block.type !== b[i].block.type);
  if (at >= 0) return { aligned: false, reason: `block #${at + 1} is ${a[at].block.type} in English, ${b[at].block.type} in the translation` };
  return { aligned: true, map: new Map(a.map((x, i) => [x.index, b[i].index])) };
}

// `translatedRaw`: the translated page to start from (default: the file on disk). `fromPage`: the
// path of the English page at `commit`, when the page was renamed since.
function load(repo, locale, page, commit, { translatedRaw = null, fromPage = page } = {}) {
  const oldRaw = showFile(repo, commit, `docs/${fromPage}`);
  if (oldRaw === null) throw new Error(`docs/${fromPage} does not exist at ${commit}`);
  const translatedFile = join(localeRoot(repo, locale), page);
  if (translatedRaw === null && !existsSync(translatedFile)) throw new Error(`${locale} has no page ${page}`);
  const english = readPage(join(englishRoot(repo), page));
  const translated = translatedRaw === null ? readPage(translatedFile) : decodePage(translatedRaw);
  return {
    english,
    translated,
    translatedFile,
    oldPage: parsePage(decodePage(oldRaw).text),
    newPage: parsePage(english.text),
    trPage: parsePage(translated.text)
  };
}

// The plan of an update: for each new English block, either the translated block to reuse or "new".
function plan(data) {
  const { oldPage, newPage, trPage } = data;
  const align = alignment(oldPage, trPage);
  if (!align.aligned) return align;
  const oldList = nonBlank(oldPage);
  const newList = nonBlank(newPage);
  // new block index -> old block index
  const match = lcsPairs(newList.map(({ block }) => blockKey(newPage, block)), oldList.map(({ block }) => blockKey(oldPage, block)));
  const reuse = new Map();
  const changed = [];
  newList.forEach(({ block, index }, j) => {
    if (match.has(j)) reuse.set(index, align.map.get(oldList[match.get(j)].index));
    else changed.push({ index, previous: previousOf(j, match, oldList, newList) });
  });
  return { aligned: true, reuse, changed, map: align.map };
}

// The old block a changed block most likely replaces: the unmatched old block of the same type at the
// same offset after the last matched block before it.
function previousOf(j, match, oldList, newList) {
  let k = j - 1;
  while (k >= 0 && !match.has(k)) k -= 1;
  const offset = j - k - 1;
  const oldStart = k >= 0 ? match.get(k) + 1 : 0;
  const candidate = oldList[oldStart + offset];
  const taken = new Set(match.values());
  if (!candidate || taken.has(oldStart + offset) || candidate.block.type !== newList[j].block.type) return null;
  return candidate.index;
}

export function deltaFor(repo, locale, page, commit, options = {}) {
  const data = load(repo, locale, page, commit, options);
  const p = plan(data);
  if (!p.aligned) return p;
  const { newPage, oldPage, trPage } = data;
  const entries = [];
  const context = [];
  for (const { index, previous } of p.changed) {
    const block = newPage.blocks[index];
    const segs = block.type === "frontmatter" ? changedFrontMatterSegments(oldPage, newPage) : blockSegments(block);
    for (const seg of segs) {
      const { text } = protect(newPage.segments[seg].source);
      if (hasProse(text)) entries.push({ index: seg, kind: newPage.segments[seg].kind, text });
    }
    if (previous !== null && block.type !== "frontmatter") {
      const oldBlock = oldPage.blocks[previous];
      const trBlock = trPage.blocks[p.map.get(previous)];
      context.push(`## block ${index} (${block.type})\nOLD EN: ${renderBlock(oldBlock, sources(oldPage)).trim()}\nOLD TR: ${renderBlock(trBlock, sources(trPage)).trim()}\nNEW EN: ${renderBlock(block, sources(newPage)).trim()}\n`);
    }
  }
  return { aligned: true, entries, context: context.join("\n") };
}

function frontMatterFields(page) {
  const block = page.blocks.find((b) => b.type === "frontmatter");
  const fields = new Map();
  if (!block) return fields;
  for (const seg of blockSegments(block)) fields.set(page.segments[seg].kind, { seg, source: page.segments[seg].source });
  return fields;
}

function changedFrontMatterSegments(oldPage, newPage) {
  const before = frontMatterFields(oldPage);
  return [...frontMatterFields(newPage)].filter(([key, f]) => before.get(key)?.source !== f.source).map(([, f]) => f.seg);
}

export function applyDelta(repo, locale, page, commit, translatedSegments, options = {}) {
  const data = load(repo, locale, page, commit, options);
  const p = plan(data);
  if (!p.aligned) throw new Error(`the ${locale} page does not align with English at ${commit} (${p.reason})`);
  const { newPage, oldPage, trPage } = data;
  const texts = sources(newPage);
  const needed = new Set();
  const problems = [];
  const changedSegs = new Set();
  for (const { index } of p.changed) {
    const block = newPage.blocks[index];
    for (const seg of block.type === "frontmatter" ? changedFrontMatterSegments(oldPage, newPage) : blockSegments(block)) changedSegs.add(seg);
  }
  for (const seg of changedSegs) {
    const { text, tokens } = protect(newPage.segments[seg].source);
    if (!hasProse(text)) continue;
    needed.add(seg);
    const entry = translatedSegments.get(seg);
    if (!entry) {
      problems.push(`segment ${seg} (${newPage.segments[seg].kind}) is missing`);
      continue;
    }
    const result = translatedSource(seg, newPage.segments[seg], entry, tokens);
    if (result.problems.length > 0) problems.push(...result.problems);
    else texts[seg] = result.text;
  }
  for (const seg of translatedSegments.keys()) if (!needed.has(seg)) problems.push(`segment ${seg} is not a changed segment`);
  if (problems.length > 0) throw new Error(problems.join("\n"));

  // Unchanged front matter fields keep their translated values.
  const trFields = frontMatterFields(trPage);
  for (const [key, field] of frontMatterFields(newPage)) {
    if (!changedSegs.has(field.seg) && trFields.has(key)) texts[field.seg] = trFields.get(key).source;
  }

  const ids = uniqueSlugs(headingTexts(newPage));
  let headingIndex = -1;
  let out = "";
  newPage.blocks.forEach((block, index) => {
    if (block.type === "heading") headingIndex += 1;
    const chunk = p.reuse.has(index)
      ? renderBlock({ ...trPage.blocks[p.reuse.get(index)], dropFinalNewline: false }, sources(trPage))
      : renderBlock({ ...block, dropFinalNewline: false }, texts, { addId: block.type === "heading" ? ids[headingIndex] : null });
    out += chunk;
  });
  if (newPage.blocks.at(-1)?.dropFinalNewline) out = out.slice(0, -1);
  writePage(data.translatedFile, out, data.translated.eol);
}
