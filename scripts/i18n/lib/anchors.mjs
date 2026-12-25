import { existsSync } from "node:fs";
import { join, relative } from "node:path";
import { parsePage, renderPage, sources } from "./blocks.mjs";
import { protect, restore } from "./inline.mjs";
import { uniqueSlugs, compact } from "./slug.mjs";
import { readPage, writePage } from "./text.mjs";
import { englishRoot, localeRoot, listPages, resolveLink, toPosix } from "./repo.mjs";

// Anchor links of one locale: a link `page.md#id` must name an id of the target page as served in
// that locale - the translated page, or the English page when the locale has no translation.

// Ids a page defines: explicit `{#id}`, Docusaurus slugs of the other headings, `<a id/name>`, and
// the `id` of any other HTML element, such as `<h3 id="promises">` (its text is a segment) or
// `<my-widget id="x">`. A tag inside a code span or an HTML comment is text, not an element: the
// `tag` tokens of `protect` leave both out.
export function pageIds(page) {
  const headings = page.blocks.filter((b) => b.type === "heading");
  const generated = uniqueSlugs(headings.map((b) => page.segments[b.pieces[1].seg].source));
  const ids = new Set();
  headings.forEach((b, i) => ids.add(b.id ?? generated[i]));
  for (const segment of page.segments) {
    for (const token of protect(segment.source).tokens) {
      if (token.kind !== "tag") continue;
      const attribute = /^<a\s/iu.test(token.value) ? /\s(?:id|name)=["']([^"']+)["']/gu : /\sid=["']([^"']+)["']/gu;
      for (const match of token.value.matchAll(attribute)) ids.add(match[1]);
    }
  }
  for (const block of page.blocks) {
    if (block.type === "html") for (const match of block.pieces[0].matchAll(/\s(?:id|name)=["']([^"']+)["']/gu)) ids.add(match[1]);
  }
  return ids;
}

// The anchored links of a page's prose (code is skipped): { url, target page or null, anchor }.
export function anchoredLinks(page, fromPage, exists) {
  const links = [];
  for (const segment of page.segments) {
    for (const token of protect(segment.source).tokens) {
      if (token.kind !== "link" || token.role !== "close") continue;
      const url = token.value.slice(2, -1).replace(/\s+"[^"]*"$/u, "");
      const hash = url.indexOf("#");
      if (hash < 0) continue;
      const anchor = url.slice(hash + 1);
      if (anchor === "") continue;
      const target = url.startsWith("#") ? fromPage : resolveLink(fromPage, url, exists);
      if (target) links.push({ url, target, anchor });
    }
  }
  return links;
}

export class Site {
  constructor(repo, locale) {
    this.repo = repo;
    this.locale = locale;
    this.english = englishRoot(repo);
    this.localized = locale === "en" ? null : localeRoot(repo, locale);
    this.cache = new Map();
  }
  translated(rel) {
    return Boolean(this.localized) && existsSync(join(this.localized, rel));
  }
  exists(rel) {
    return this.translated(rel) || existsSync(join(this.english, rel));
  }
  served(rel) {
    return this.translated(rel) ? join(this.localized, rel) : join(this.english, rel);
  }
  load(file) {
    if (!this.cache.has(file)) {
      const decoded = readPage(file);
      this.cache.set(file, { decoded, page: parsePage(decoded.text), changed: false });
    }
    return this.cache.get(file);
  }
  idsOf(rel) {
    return pageIds(this.load(this.served(rel)).page);
  }
}

// Broken anchor links of a locale. `pages` limits the linking pages (default: every page the locale
// serves, translated or English fallback). Each result: { page, url, target, anchor, problem,
// served: "translated" | "english" }. In a locale, a link whose anchor exists but names another
// section than the English link at the same place is reported too (problem "different section").
export function brokenAnchors(repo, locale, { pages = null } = {}) {
  const site = new Site(repo, locale);
  const list = pages ?? [...new Set([...listPages(site.english), ...(site.localized ? listPages(site.localized) : [])])].sort();
  const broken = [];
  for (const rel of list) {
    const file = site.served(rel);
    if (!existsSync(file)) continue;
    const { page } = site.load(file);
    for (const link of anchoredLinks(page, rel, (p) => site.exists(p))) {
      if (!site.exists(link.target)) {
        broken.push({ page: rel, ...link, problem: "no such page" });
      } else if (!site.idsOf(link.target).has(link.anchor)) {
        broken.push({ page: rel, ...link, served: site.translated(link.target) ? "translated" : "english", problem: "no such id" });
      }
    }
    if (site.localized && site.translated(rel) && existsSync(join(site.english, rel))) broken.push(...sectionMismatches(site, rel));
  }
  return broken;
}

// Heading ids of a parsed page, one per heading, in order (explicit id, else the Docusaurus slug).
function headingIds(page) {
  const headings = page.blocks.filter((b) => b.type === "heading");
  return uniqueSlugs(headings.map((b) => page.segments[b.pieces[1].seg].source)).map((s, i) => headings[i].id ?? s);
}
function headingLevels(page) {
  return page.blocks.filter((b) => b.type === "heading").map((b) => b.level).join();
}

// Links of a translated page whose anchor was replaced by another section of the same page: per
// target page, the translation links a section that no English link of this page names, while an
// English link to another section of that target has no translated counterpart. Sections are
// compared by heading position, so translated ids and slugs need not equal English ones. Targets
// whose translated heading structure differs from English are skipped; plain dropped links are the
// checker's business.
function sectionMismatches(site, rel) {
  const exists = (p) => site.exists(p);
  const en = anchoredLinks(site.load(join(site.english, rel)).page, rel, exists);
  const tr = anchoredLinks(site.load(join(site.localized, rel)).page, rel, exists);
  const found = [];
  for (const target of new Set(tr.map((l) => l.target))) {
    if (!site.exists(target) || !existsSync(join(site.english, target))) continue;
    const enPage = site.load(join(site.english, target)).page;
    const servedPage = site.load(site.served(target)).page;
    if (site.translated(target) && headingLevels(servedPage) !== headingLevels(enPage)) continue;
    const enIds = headingIds(enPage);
    const trIds = site.translated(target) ? headingIds(servedPage) : enIds;
    const count = (list) => list.reduce((m, x) => m.set(x, (m.get(x) ?? 0) + 1), new Map());
    const enSections = count(en.filter((l) => l.target === target).map((l) => enIds.indexOf(l.anchor)).filter((i) => i >= 0));
    const trLinks = tr.filter((l) => l.target === target).map((l) => ({ link: l, section: trIds.indexOf(l.anchor) })).filter((x) => x.section >= 0);
    const trSections = count(trLinks.map((x) => x.section));
    const lost = [...enSections].filter(([s, n]) => (trSections.get(s) ?? 0) < n).map(([s]) => s);
    if (lost.length === 0) continue;
    for (const { link, section } of trLinks) {
      if ((trSections.get(section) ?? 0) <= (enSections.get(section) ?? 0)) continue;
      found.push({ page: rel, ...link, served: site.translated(target) ? "translated" : "english", problem: `different section: the translation links heading ${section + 1} of ${target}, which no English link names; English links ${lost.map((s) => `#${enIds[s]}`).join(", ")} there` });
    }
  }
  return found;
}

// Repairs broken anchors of a locale, the way task 04 did by hand:
// 1. find the English heading the anchor means (by id or slug, else by its compact form);
// 2. the translated target heading at the same position (same heading level sequence) gets the
//    English id as `{#...}` when it has no explicit id; when it has one, links are pointed at it;
// 3. links from translated pages are rewritten to the decided id. Links from English pages served
//    in the locale (no translation) cannot be rewritten; for them only step 2 applies.
// `only` (a set of page paths) limits the repair to the links of those pages: only they are
// relinked, and a heading id is added only for their links, never where links from pages outside
// `only` use the heading's old id. `canWrite(page)` can refuse the page that would get the id: the
// link is then unresolved, with `outside: { target, id }`.
// Returns { relinked, idsAdded, written: [page paths], unresolved: [...] }; writes files only with
// `apply`.
export function fixAnchors(repo, locale, { apply = false, only = null, canWrite = null } = {}) {
  const site = new Site(repo, locale);
  const decided = new Map();
  const unresolved = [];
  let idsAdded = 0;
  const englishPages = listPages(site.english);
  const sourcesToScan = englishPages.filter((rel) => site.exists(rel));
  // Anchors that English pages served in the locale link to: these links cannot be rewritten, so an
  // id that would remove such an anchor from its target is refused.
  const fixedAnchors = new Set();
  for (const rel of sourcesToScan.filter((r) => !site.translated(r))) {
    for (const link of anchoredLinks(site.load(join(site.english, rel)).page, rel, (p) => site.exists(p))) fixedAnchors.add(`${link.target}#${link.anchor}`);
  }
  // With `only`, the links of the other translated pages are not rewritten either.
  const keptAnchors = new Set();
  if (only) {
    for (const rel of sourcesToScan.filter((r) => site.translated(r) && !only.has(r))) {
      for (const link of anchoredLinks(site.load(site.served(rel)).page, rel, (p) => site.exists(p))) keptAnchors.add(`${link.target}#${link.anchor}`);
    }
  }
  for (const rel of sourcesToScan) {
    if (only && !only.has(rel)) continue;
    const file = site.served(rel);
    const fromTranslation = site.translated(rel);
    const { page } = site.load(file);
    for (const link of anchoredLinks(page, rel, (p) => site.exists(p))) {
      if (!site.translated(link.target)) continue;
      const key = `${link.target}#${link.anchor}`;
      if (decided.has(key)) continue;
      const targetIds = site.idsOf(link.target);
      if (targetIds.has(link.anchor)) {
        decided.set(key, link.anchor);
        continue;
      }
      const decision = mapAnchor(site, link.target, link.anchor);
      if (decision.problem) {
        unresolved.push({ page: rel, url: link.url, problem: decision.problem });
        decided.set(key, null);
        continue;
      }
      if (!fromTranslation && decision.id !== link.anchor) {
        unresolved.push({ page: rel, url: link.url, problem: `English page links #${link.anchor}; the translated heading has id {#${decision.id}}` });
        decided.set(key, null);
        continue;
      }
      if (decision.addTo && decision.oldId !== decision.id && fixedAnchors.has(`${link.target}#${decision.oldId}`)) {
        unresolved.push({ page: rel, url: link.url, problem: `adding {#${decision.id}} to the translated heading would break links from English pages to #${decision.oldId}` });
        decided.set(key, null);
        continue;
      }
      if (decision.addTo && decision.oldId !== decision.id && keptAnchors.has(`${link.target}#${decision.oldId}`)) {
        unresolved.push({ page: rel, url: link.url, problem: `adding {#${decision.id}} to the translated heading would break links from pages outside this sync to #${decision.oldId}` });
        decided.set(key, null);
        continue;
      }
      if (decision.addTo && canWrite && !canWrite(link.target)) {
        unresolved.push({ page: rel, url: link.url, problem: `a heading of ${link.target} needs {#${decision.id}}, and this run may not change that page`, outside: { target: link.target, id: decision.id } });
        decided.set(key, null);
        continue;
      }
      if (decision.addTo) {
        decision.addTo.block.id = decision.id;
        decision.addTo.entry.changed = true;
        idsAdded += 1;
        // Links that worked through the heading's old slug follow it to the new id.
        if (decision.oldId !== decision.id) decided.set(`${link.target}#${decision.oldId}`, decision.id);
      }
      decided.set(key, decision.id);
    }
  }
  let relinked = 0;
  for (const rel of listPages(site.localized)) {
    if (only && !only.has(rel)) continue;
    const entry = site.load(join(site.localized, rel));
    entry.page.segments.forEach((segment) => {
      // Only link targets change: code spans and other text keep a literal `(#id)`.
      const { text, tokens } = protect(segment.source);
      let touched = false;
      for (const token of tokens) {
        if (token.kind !== "link" || token.role !== "close") continue;
        const parts = token.value.match(/^\]\(([^)\s#]*)#([^)\s]+)(\s+"[^"]*")?\)$/u);
        if (!parts) continue;
        const [, path, anchor, title = ""] = parts;
        const target = path === "" ? rel : resolveLink(rel, `${path}#${anchor}`, (p) => site.exists(p));
        const id = target ? decided.get(`${target}#${anchor}`) : null;
        if (!id || id === anchor) continue;
        token.value = `](${path}#${id}${title})`;
        relinked += 1;
        touched = true;
      }
      if (touched) {
        segment.source = restore(text, tokens);
        entry.changed = true;
      }
    });
  }
  const written = [];
  for (const [file, entry] of site.cache) {
    if (!entry.changed) continue;
    written.push(toPosix(relative(site.localized, file)));
    if (apply) writePage(file, renderPage(entry.page, sources(entry.page)), entry.decoded.eol);
  }
  return { relinked, idsAdded, files: written.length, written: written.sort(), unresolved };
}

function mapAnchor(site, target, anchor) {
  const englishFile = join(site.english, target);
  if (!existsSync(englishFile)) return { problem: "no English page" };
  const en = site.load(englishFile).page;
  const trEntry = site.load(join(site.localized, target));
  const tr = trEntry.page;
  const enHeadings = en.blocks.filter((b) => b.type === "heading");
  const trHeadings = tr.blocks.filter((b) => b.type === "heading");
  const enIds = uniqueSlugs(enHeadings.map((b) => en.segments[b.pieces[1].seg].source)).map((s, i) => enHeadings[i].id ?? s);
  let index = enIds.indexOf(anchor);
  if (index < 0) {
    const matches = enIds.map((id, i) => [i, compact(id)]).filter(([, c]) => c === compact(anchor));
    if (matches.length === 1) index = matches[0][0];
  }
  if (index < 0) return { problem: "anchor is not a heading of the English page" };
  const wanted = enIds[index];
  const byId = trHeadings.find((b) => b.id && (b.id === wanted || compact(b.id) === compact(wanted)));
  if (byId) return { id: byId.id };
  if (enHeadings.map((b) => b.level).join() !== trHeadings.map((b) => b.level).join()) {
    return { problem: `heading structure differs from English (${enHeadings.length} English headings, ${trHeadings.length} translated)` };
  }
  const heading = trHeadings[index];
  if (heading.id) return { id: heading.id };
  return { id: wanted, oldId: headingIds(tr)[index], addTo: { block: heading, entry: trEntry } };
}
