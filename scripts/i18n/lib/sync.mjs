import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { checkPage } from "./check.mjs";
import { decodePage, readPage } from "./text.mjs";
import { git, historyByPath, commitsSince, resolveCommit, showFile } from "./git.mjs";
import { englishRoot, localeRoot, listPages, locales, toPosix } from "./repo.mjs";

// The per-page sync record of a locale: `.sync.json` in the locale's docs folder.
//   { "schema": 1, "pages": { "<page>": "<English commit sha>" | null } }
// The commit is the English commit whose version of `docs/<page>` the translation matches; null
// means "not known, needs a check". Docusaurus ignores the file (a dotfile, not Markdown).
const RECORD = ".sync.json";
// The marker of the shared `docs-i18n` skill: one English commit for the whole locale. That skill
// ports `git diff <commit>..HEAD -- docs`, and translates the whole locale again when the file is not
// there. This tool only writes it, so that either skill can run on the repo.
const SHARED_MARKER = ".sync";
// Findings that make a recorded version doubtful: the page structure differs from that version.
const STRUCTURAL = new Set(["headings", "code", "tables", "admonitions"]);

export function recordFile(repo, locale) {
  return join(localeRoot(repo, locale), RECORD);
}

export function readRecord(repo, locale) {
  const file = recordFile(repo, locale);
  if (!existsSync(file)) return { schema: 1, pages: {} };
  const record = JSON.parse(readFileSync(file, "utf8"));
  if (record.schema !== 1 || typeof record.pages !== "object") throw new Error(`${file}: unsupported format`);
  return record;
}

// Only pages that have a translated page keep a record: the record of a page that was deleted or
// moved goes with the next write.
function writeRecord(repo, locale, pages) {
  const translated = new Set(listPages(localeRoot(repo, locale)));
  const sorted = Object.fromEntries(Object.keys(pages).filter((k) => translated.has(k)).sort().map((k) => [k, pages[k]]));
  const eol = readPage(join(englishRoot(repo), listPages(englishRoot(repo))[0])).eol;
  const text = `${JSON.stringify({ schema: 1, pages: sorted }, null, 2)}\n`;
  writeFileSync(recordFile(repo, locale), eol === "\n" ? text : text.replace(/\n/gu, eol), "utf8");
  writeSharedMarker(repo, locale);
}

// Saves the record again for the translated pages there are now: after a sync that only deleted pages.
export function pruneRecord(repo, locale) {
  writeRecord(repo, locale, readRecord(repo, locale).pages);
}

// The newest commit that no missed English change is part of: HEAD when the locale misses none.
// `unknown` and `untracked` pages do not count: the marker cannot express them. Null when a missed
// change is in the first commit of the repo.
export function sharedMarker(repo, locale) {
  const history = historyByPath(repo, "docs");
  const missed = new Set();
  for (const s of pageStatuses(repo, locale)) {
    if (s.status === "stale") for (const sha of s.newer) missed.add(sha);
    else if (s.status === "missing" && history.has(s.page)) missed.add(history.get(s.page).at(-1).sha);
    else if (s.status === "orphan" && history.has(s.page)) missed.add(git(repo, ["log", "-1", "--format=%H", "--", `docs/${s.page}`]).trim());
  }
  if (missed.size === 0) return resolveCommit(repo, "HEAD");
  try {
    return git(repo, ["merge-base", "--octopus", ...[...missed].map((sha) => `${sha}^`)]).trim();
  } catch {
    return null;
  }
}

// Keeps a marker that already gives the same `docs/` as the new one, so that a sync with nothing to
// record changes no file.
function writeSharedMarker(repo, locale) {
  const marker = sharedMarker(repo, locale);
  if (marker === null) return;
  const file = join(localeRoot(repo, locale), SHARED_MARKER);
  if (existsSync(file)) {
    const before = readFileSync(file, "utf8").trim();
    try {
      if (/^[0-9a-f]{7,40}$/u.test(before) && git(repo, ["diff", "--name-only", before, marker, "--", "docs"]) === "") return;
    } catch {
      // A commit this clone does not have: write the new one.
    }
  }
  writeFileSync(file, `${marker}\n`, "utf8");
}

// Status of every English page in a locale: missing, untracked, unknown, stale or synced;
// translated pages with no English page are orphans.
export function pageStatuses(repo, locale, { pages = null } = {}) {
  const record = readRecord(repo, locale).pages;
  const history = historyByPath(repo, "docs");
  const english = new Set(listPages(englishRoot(repo)));
  const translated = new Set(listPages(localeRoot(repo, locale)));
  const list = pages ?? [...english];
  const statuses = [];
  for (const page of list) {
    if (!english.has(page)) {
      if (translated.has(page)) statuses.push({ page, status: "orphan" });
      continue;
    }
    if (!translated.has(page)) {
      statuses.push({ page, status: "missing" });
      continue;
    }
    if (!Object.hasOwn(record, page)) {
      statuses.push({ page, status: "untracked" });
      continue;
    }
    const commit = record[page];
    if (commit === null) {
      statuses.push({ page, status: "unknown" });
      continue;
    }
    const commits = history.get(page) ?? [];
    const at = commits.findIndex((c) => c.sha === commit);
    const newer = at >= 0 ? commits.slice(0, at).map((c) => c.sha) : commitsSince(repo, commit, `docs/${page}`).map((l) => l.split(" ")[0]);
    statuses.push(newer.length === 0 ? { page, status: "synced", commit } : { page, status: "stale", commit, newer });
  }
  if (!pages) for (const page of translated) if (!english.has(page)) statuses.push({ page, status: "orphan" });
  return statuses;
}

export function syncStatus({ repo, locale, pages, json }) {
  if (!locale) return syncSummary(repo, { json });
  const statuses = pageStatuses(repo, locale, { pages: pages.length > 0 ? pages : null });
  if (json) {
    console.log(JSON.stringify(statuses, null, 1));
  } else {
    for (const s of statuses) {
      if (s.status === "synced") continue;
      const extra = s.status === "stale" ? ` (${s.newer.length} English commit(s) since ${s.commit.slice(0, 8)}: ${s.newer.map((c) => c.slice(0, 8)).join(", ")})` : "";
      console.log(`${s.page}: ${s.status}${extra}`);
    }
  }
  const counts = statuses.reduce((m, s) => m.set(s.status, (m.get(s.status) ?? 0) + 1), new Map());
  console.error(`${locale}: ${[...counts].map(([k, v]) => `${k} ${v}`).join(", ")}`);
  return 0;
}

// One line per locale: the number of pages in each state. Pages whose state needs work are named by
// `sync status --locale <l>`.
function syncSummary(repo, { json }) {
  const result = {};
  for (const locale of locales(repo)) {
    const counts = {};
    for (const s of pageStatuses(repo, locale)) counts[s.status] = (counts[s.status] ?? 0) + 1;
    result[locale] = counts;
  }
  if (json) console.log(JSON.stringify(result, null, 1));
  else for (const [locale, counts] of Object.entries(result)) console.log(`${locale}: ${Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(", ")}`);
  return 0;
}

// Records pages as synced with English at `commit` (default HEAD): each page's value is the last
// English commit up to `commit` that touched it.
export function syncMark({ repo, locale, pages, commit, write, quiet = false }) {
  if (pages.length === 0) throw new Error("--page is required");
  const until = resolveCommit(repo, commit ?? "HEAD");
  const history = historyByPath(repo, "docs", { until });
  const record = readRecord(repo, locale).pages;
  for (const page of pages) {
    if (!existsSync(join(localeRoot(repo, locale), page))) throw new Error(`${locale} has no page ${page}`);
    const last = history.get(page)?.[0];
    if (!last) throw new Error(`docs/${page} has no commit up to ${until}`);
    record[page] = last.sha;
    if (!quiet) console.log(`${page}: ${last.sha.slice(0, 8)}`);
  }
  if (write) writeRecord(repo, locale, record);
  else if (!quiet) console.error("dry run: pass --write to save");
  return 0;
}

// The first record of a locale, from what can be verified now:
// - pages listed in `verified` (one page per line) were checked against English at `commit`
//   (default HEAD): their value is the last English commit up to it;
// - other translated pages: English commits newer than the last commit that touched the translated
//   page are taken as not ported. With none, the value is the English page's last commit; otherwise
//   it is the newest English commit older than the translation, or null when there is none;
// - a page whose structure differs from its recorded English version gets null.
// With `write`, saves the record.
export function syncBootstrap({ repo, locale, verified, commit, write }) {
  const until = resolveCommit(repo, commit ?? "HEAD");
  const english = historyByPath(repo, "docs", { until });
  const prefix = toPosix(join("i18n", locale, "docusaurus-plugin-content-docs", "current"));
  const translatedHistory = historyByPath(repo, prefix);
  const verifiedPages = new Set(verified ? readFileSync(verified, "utf8").split(/\r?\n/u).map((l) => l.trim()).filter(Boolean) : []);
  const pages = {};
  const counts = { verified: 0, synced: 0, stale: 0, unknown: 0, structure: 0 };
  for (const page of listPages(localeRoot(repo, locale))) {
    const commits = english.get(page);
    if (!commits) continue;
    if (verifiedPages.has(page)) {
      pages[page] = commits[0].sha;
      counts.verified += 1;
      continue;
    }
    const touched = translatedHistory.get(page)?.[0];
    const time = touched ? touched.time : Number.POSITIVE_INFINITY;
    const older = commits.find((c) => c.time <= time);
    const value = older ? older.sha : null;
    if (value === null) {
      pages[page] = null;
      counts.unknown += 1;
      continue;
    }
    const englishAt = showFile(repo, value, `docs/${page}`);
    const translated = readPage(join(localeRoot(repo, locale), page));
    const structural = englishAt === null ? [] : checkPage(decodePage(englishAt), translated, locale).filter((f) => f.severity === "defect" && STRUCTURAL.has(f.kind));
    if (structural.length > 0) {
      pages[page] = null;
      counts.structure += 1;
      continue;
    }
    pages[page] = value;
    if (value === commits[0].sha) counts.synced += 1;
    else counts.stale += 1;
  }
  for (const page of verifiedPages) {
    if (!Object.hasOwn(pages, page)) throw new Error(`verified page ${page} has no translated page or no English history`);
  }
  console.log(`${locale}: verified ${counts.verified}, synced by history ${counts.synced}, stale ${counts.stale}, unknown ${counts.unknown}, structure differs ${counts.structure}`);
  if (!write) {
    console.error("dry run: pass --write to save");
    return 0;
  }
  writeRecord(repo, locale, pages);
  return 0;
}
