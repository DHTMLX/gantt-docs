import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve } from "node:path";
import { brokenAnchors, fixAnchors } from "./anchors.mjs";
import { checkPage } from "./check.mjs";
import { applyDelta, deltaFor } from "./delta.mjs";
import { git, historyByPath, renamesUnder, resolveCommit, showFile } from "./git.mjs";
import { formatPairs, pairsFor } from "./pairs.mjs";
import { englishRoot, listPages, localeRoot, locales, requireLocale, toPosix } from "./repo.mjs";
import { assemble, extractSegments, formatSegments, parseSegments } from "./segments.mjs";
import { pageStatuses, pruneRecord, readRecord, syncMark } from "./sync.mjs";
import { decodePage, readPage, writePage } from "./text.mjs";

// A translation sync in three steps, one work folder per locale (default `<repo>/.i18n-work/<locale>/`):
//   prepare - choose the pages, write the translator's segments files and work list, save the
//             translated pages as they are and the checker and anchor output before any change;
//   build   - write the pages from the saved translations and the translated segments, repair
//             the anchors of these pages, and report only the problems that were not there
//             before; write the verifier's input;
//   finish  - record the pages as synced with the current English pages.
// The work folder holds every file a subagent reads or writes; the commands print counts and paths
// only, so the agent that runs them never reads translated text.

// A page's procedure. `delete`: the English page is gone, so the translated page goes. A renamed page
// is a `delta`, `code` or `whole` page with `movedFrom`, the path the translation has now.
const PROCEDURES = ["delta", "code", "patch", "whole", "delete"];
const sha = (text) => createHash("sha256").update(text).digest("hex");
const translatedPath = (locale, page) => `i18n/${locale}/docusaurus-plugin-content-docs/current/${page}`;

export function workRoot(repo, work) {
  return resolve(work ?? join(repo, ".i18n-work"));
}

function folders(repo, work, locale) {
  const dir = join(workRoot(repo, work), locale);
  return {
    dir,
    state: join(dir, "state.json"),
    seg: (page) => join(dir, "segments", `${page}.seg`),
    ctx: (page) => join(dir, "segments", `${page}.ctx`),
    original: (page) => join(dir, "original", page),
    file: (name) => join(dir, name)
  };
}

// An argument of a command in the work files: quoted unless it holds only plain path characters, so
// that a path with a space works in bash, PowerShell and cmd.
const arg = (value) => (/^[\w./:@+=-]+$/u.test(value) ? value : `"${value}"`);

// Paths in the work files: relative to the repo when the work folder is inside it (subagents run in
// the repo), absolute otherwise.
function shower(repo, work) {
  const inside = !relative(resolve(repo), workRoot(repo, work)).startsWith("..") && !isAbsolute(relative(resolve(repo), workRoot(repo, work)));
  return {
    path: (p) => toPosix(inside ? relative(resolve(repo), p) : resolve(p)),
    repoFile: (rel) => (inside ? rel : toPosix(join(resolve(repo), rel))),
    git: inside ? "git" : `git -C ${arg(toPosix(resolve(repo)))}`
  };
}

function write(file, text) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text, "utf8");
}

function readState(f, locale) {
  if (!existsSync(f.state)) throw new Error(`${locale}: no work folder; run prepare first`);
  return JSON.parse(readFileSync(f.state, "utf8"));
}

function targetLocales(repo, work, list, { prepared = false } = {}) {
  if (list.length > 0) {
    for (const l of list) requireLocale(repo, l);
    return list;
  }
  if (!prepared) return locales(repo);
  const found = locales(repo).filter((l) => existsSync(folders(repo, work, l).state));
  if (found.length === 0) throw new Error("no work folder; run prepare first");
  return found;
}

// The repo paths under docs/ and i18n/ with uncommitted changes, untracked files included.
function dirtySet(repo) {
  const out = git(repo, ["status", "--porcelain=v1", "-z", "--untracked-files=all", "--", "docs", "i18n"]);
  const dirty = new Set();
  const entries = out.split("\0");
  for (let i = 0; i < entries.length; i += 1) {
    const entry = entries[i];
    if (entry.length < 4) continue;
    dirty.add(entry.slice(3));
    if (entry[0] === "R" || entry[0] === "C") dirty.add(entries[(i += 1)]);
  }
  return dirty;
}

function dirtyPaths(repo, paths) {
  if (paths.size === 0) return [];
  const dirty = dirtySet(repo);
  return [...paths].filter((p) => dirty.has(p));
}

// English as prepare saw it: the working file has the same bytes and, with `committed`, the page at
// HEAD (whose commit finish records) has the same text.
function englishDrift(repo, items, { committed }) {
  return items.filter((i) => {
    const file = join(englishRoot(repo), i.page);
    if (i.procedure === "delete") return existsSync(file) || (committed && showFile(repo, "HEAD", `docs/${i.page}`) !== null);
    if (!existsSync(file)) return true;
    const raw = readFileSync(file, "utf8");
    if (sha(raw) !== i.english) return true;
    if (!committed) return false;
    const head = showFile(repo, "HEAD", `docs/${i.page}`);
    return head === null || decodePage(head).text !== decodePage(raw).text;
  });
}

function stage(state) {
  if (!state.built) return "prepared, not built";
  return state.built.ok ? "built, not finished" : "built with new problems, not finished";
}

// ---------------------------------------------------------------- prepare

// What happened to the English page of each translated page that has none: it was renamed (`moves`:
// new path -> old path) or deleted (`deleted`). A translated page whose English page is not in the
// history is neither: it stays an orphan for the writer.
function movedAndDeleted(repo, locale) {
  const english = new Set(listPages(englishRoot(repo)));
  const translated = new Set(listPages(localeRoot(repo, locale)));
  const orphans = [...translated].filter((p) => !english.has(p)).sort();
  const moves = new Map();
  const deleted = new Set();
  if (orphans.length === 0) return { moves, deleted };
  const renames = renamesUnder(repo, "docs");
  const history = historyByPath(repo, "docs");
  for (const old of orphans) {
    const seen = new Set([old]);
    let to = renames.get(old);
    while (to && !english.has(to) && !seen.has(to)) {
      seen.add(to);
      to = renames.get(to);
    }
    if (to && english.has(to) && !translated.has(to) && !moves.has(to)) moves.set(to, old);
    else if (history.has(old) || renames.has(old)) deleted.add(old);
  }
  return { moves, deleted };
}

function choosePages(repo, locale, { pages: list, staleOnly, whole }) {
  const { moves, deleted } = movedAndDeleted(repo, locale);
  // A renamed page may be named by its old path.
  const newPath = new Map([...moves].map(([to, from]) => [from, to]));
  const pages = [...new Set(list.map((p) => newPath.get(p) ?? p))];
  const named = pages.length > 0;
  if (named) {
    const translated = localeRoot(repo, locale);
    for (const p of pages) {
      if (!existsSync(join(englishRoot(repo), p)) && !existsSync(join(translated, p))) throw new Error(`no English page ${p}`);
    }
  }
  const chosen = [];
  const left = {};
  const notes = [];
  for (const s of pageStatuses(repo, locale, { pages: named ? pages : null })) {
    if (deleted.has(s.page)) {
      chosen.push({ page: s.page, procedure: "delete", status: "deleted", from: null });
      continue;
    }
    if (moves.has(s.page)) {
      const movedFrom = moves.get(s.page);
      // Without a known English version there is nothing to compare: the page is translated whole.
      const from = readRecord(repo, locale).pages[movedFrom] ?? null;
      chosen.push({ page: s.page, movedFrom, procedure: from === null || (named && whole) ? "whole" : "delta", status: "moved", from });
      continue;
    }
    if (newPath.has(s.page)) continue;
    if (s.status === "orphan") {
      if (named) notes.push(`${s.page}: no English page`);
      else left.orphan = (left.orphan ?? 0) + 1;
      continue;
    }
    if (named && whole) chosen.push({ page: s.page, procedure: "whole", status: s.status, from: s.commit ?? null });
    else if (s.status === "stale") chosen.push({ page: s.page, procedure: "delta", status: s.status, from: s.commit });
    else if (s.status === "missing" && (named || !staleOnly)) chosen.push({ page: s.page, procedure: "whole", status: s.status, from: null });
    else if (named) notes.push(s.status === "synced" ? `${s.page}: already synced, nothing to do` : `${s.page}: ${s.status}; pass --whole to translate the whole page again`);
    else if (s.status !== "synced") left[s.status] = (left[s.status] ?? 0) + 1;
  }
  return { chosen, left, notes };
}

// A page to sync, worked out without writing anything: the state entry and the files to write.
function planItem(repo, locale, c) {
  const translatedFile = join(localeRoot(repo, locale), c.movedFrom ?? c.page);
  const originalRaw = existsSync(translatedFile) ? readFileSync(translatedFile, "utf8") : null;
  const englishRaw = c.procedure === "delete" ? null : readFileSync(join(englishRoot(repo), c.page), "utf8");
  const item = { page: c.page, procedure: c.procedure, from: c.from, english: englishRaw === null ? null : sha(englishRaw), original: originalRaw !== null, segments: 0 };
  if (c.movedFrom) item.movedFrom = c.movedFrom;
  const files = { originalRaw, seg: null, ctx: null };
  if (c.procedure === "delete") return { item, files, status: c.status };
  let delta = null;
  if (c.procedure === "delta") {
    delta = deltaFor(repo, locale, c.page, c.from, { translatedRaw: originalRaw, fromPage: c.movedFrom });
    // A renamed page has no file at its new path that a translator could patch.
    if (!delta.aligned && c.movedFrom) item.procedure = "whole";
  }
  if (item.procedure === "delta") {
    const d = delta;
    if (!d.aligned) {
      item.procedure = "patch";
      item.reason = d.reason;
    } else if (d.entries.length === 0) {
      item.procedure = "code";
    } else {
      item.segments = d.entries.length;
      files.seg = formatSegments(d.entries, `changed segments of ${c.page} since ${c.from.slice(0, 8)}: ${d.entries.length}`);
      files.ctx = d.context;
    }
  } else {
    const entries = extractSegments(decodePage(englishRaw).text);
    item.segments = entries.length;
    files.seg = formatSegments(entries, `segments of ${c.page}: ${entries.length}`);
  }
  return { item, files, status: c.status };
}

const OVER_LIMITS = "over the limits";

function toLimit(value, name) {
  if (value === null || value === undefined) return Infinity;
  const n = Number(value);
  if (!Number.isInteger(n) || n < 0) throw new Error(`${name} needs a whole number`);
  return n;
}

// Within limits, for a run that cannot ask the writer: the changed pages, then the new ones, each in
// path order across the locales, as long as the page translations and segments stay within both
// limits. Deleted pages need no translation and do not count. Replacing an existing translation
// (`--whole`) needs the writer's confirmation, so it is left out.
function applyLimits(plans, limits) {
  const replaces = (e) => e.item.procedure === "whole" && e.status !== "missing" && e.status !== "moved";
  for (const plan of plans) {
    for (const e of plan.entries.filter(replaces)) plan.left[e.status] = (plan.left[e.status] ?? 0) + 1;
    plan.entries = plan.entries.filter((e) => !replaces(e));
  }
  const taken = new Set();
  let used = { pages: 0, segments: 0 };
  const isNew = new Set(plans.flatMap((p) => p.entries.filter((e) => e.status === "missing").map((e) => e.item.page)));
  const inOrder = [...new Set(plans.flatMap((p) => p.entries.map((e) => e.item.page)))].sort();
  for (const page of [...inOrder.filter((p) => !isNew.has(p)), ...inOrder.filter((p) => isNew.has(p))]) {
    const of = plans.flatMap((p) => p.entries.filter((e) => e.item.page === page));
    const next = { pages: used.pages + of.filter((e) => e.item.procedure !== "delete").length, segments: used.segments + of.reduce((n, e) => n + e.item.segments, 0) };
    if (next.pages > limits.pages || next.segments > limits.segments) break;
    used = next;
    taken.add(page);
  }
  for (const plan of plans) {
    const over = plan.entries.filter((e) => !taken.has(e.item.page)).length;
    if (over > 0) plan.left[OVER_LIMITS] = over;
    plan.entries = plan.entries.filter((e) => taken.has(e.item.page));
  }
}

export function prepare({ repo, work, locales: list, pages, staleOnly = false, whole, reset, maxPages = null, maxSegments = null }) {
  const limits = maxPages != null || maxSegments != null ? { pages: toLimit(maxPages, "--max-pages"), segments: toLimit(maxSegments, "--max-segments") } : null;
  const head = resolveCommit(repo, "HEAD");
  const plans = targetLocales(repo, work, list).map((locale) => ({ locale, f: folders(repo, work, locale), ...choosePages(repo, locale, { pages, staleOnly, whole }) }));

  // Refuse before anything is written.
  const unfinished = [];
  for (const { locale, f } of plans) {
    if (reset || !existsSync(f.state)) continue;
    const state = readState(f, locale);
    if (!state.finished) unfinished.push(`${locale}: ${stage(state)}`);
  }
  if (unfinished.length > 0) throw new Error(`an unfinished sync is in ${workRoot(repo, work)}:\n${unfinished.join("\n")}\nContinue it (translate, build, verify and finish each locale listed), or pass --reset to discard it.`);
  for (const plan of plans) plan.entries = plan.chosen.map((c) => planItem(repo, plan.locale, c));
  if (limits) applyLimits(plans, limits);
  const paths = new Set();
  for (const { locale, entries } of plans) {
    for (const { item } of entries) {
      paths.add(`docs/${item.page}`);
      paths.add(translatedPath(locale, item.page));
      if (item.movedFrom) {
        paths.add(`docs/${item.movedFrom}`);
        paths.add(translatedPath(locale, item.movedFrom));
      }
    }
  }
  const dirty = dirtyPaths(repo, paths);
  if (dirty.length > 0) throw new Error(`uncommitted changes in pages to sync; commit or discard them first:\n${dirty.join("\n")}`);

  const show = shower(repo, work);
  for (const plan of plans) {
    const { locale, f, entries } = plan;
    rmSync(f.dir, { recursive: true, force: true });
    for (const { item, files } of entries) {
      if (files.originalRaw !== null) write(f.original(item.page), files.originalRaw);
      if (files.seg !== null) write(f.seg(item.page), files.seg);
      if (files.ctx !== null) write(f.ctx(item.page), files.ctx);
    }
    const items = entries.map((e) => e.item);
    const baseDefects = items.filter((i) => i.original && i.procedure !== "delete").flatMap((i) => defectsOf(i.page, checkPage(decodePage(readFileSync(join(englishRoot(repo), i.page), "utf8")), decodePage(readFileSync(f.original(i.page), "utf8")), locale)));
    write(f.file("check-base.json"), `${JSON.stringify(baseDefects, null, 1)}\n`);
    write(f.file("check-base.txt"), lines(baseDefects.map(defectLine)));
    write(f.file("anchors-base.txt"), lines(anchorLines(brokenAnchors(repo, locale))));
    const state = { schema: 1, locale, commit: head, prepared: new Date().toISOString(), pages: items };
    write(f.state, `${JSON.stringify(state, null, 1)}\n`);
    write(f.file("work.md"), workList(locale, items, f, show));
    plan.items = items;
  }

  let total = { pages: 0, segments: 0 };
  for (const { locale, f, items, left, notes } of plans) {
    for (const note of notes) console.log(`${locale}: ${note}`);
    const by = Object.fromEntries(PROCEDURES.map((p) => [p, items.filter((i) => i.procedure === p)]));
    const segs = items.reduce((n, i) => n + i.segments, 0);
    const moved = items.filter((i) => i.movedFrom).length;
    total = { pages: total.pages + items.length - by.delete.length, segments: total.segments + segs };
    const rest = Object.entries(left).map(([k, v]) => (k === OVER_LIMITS ? `${v} ${OVER_LIMITS}` : `${k} ${v}`)).join(", ");
    console.log(`${locale}: ${items.length} page(s), ${segs} segment(s): delta ${by.delta.length} (${by.delta.reduce((n, i) => n + i.segments, 0)} segments), whole ${by.whole.length} (${by.whole.reduce((n, i) => n + i.segments, 0)} segments), patch ${by.patch.length}, code only ${by.code.length}, delete ${by.delete.length}${moved > 0 ? ` (${moved} of these renamed)` : ""}${rest ? `; not included: ${rest}` : ""}${items.length > 0 ? ` -> ${show.path(f.file("work.md"))}` : ""}`);
  }
  console.log(`total: ${total.pages} page translation(s), ${total.segments} segment(s) to translate`);
  return 0;
}

function workList(locale, items, f, show) {
  const segItems = items.filter((i) => i.segments > 0);
  const patches = items.filter((i) => i.procedure === "patch");
  const out = [`# Work list: ${locale}`, ""];
  out.push(`Segments files to translate in place (${segItems.length} files, ${segItems.reduce((n, i) => n + i.segments, 0)} segments). A file of a changed page has a context file: the same path with the extension .ctx instead of .seg. A whole-page file has none.`, "");
  for (const i of segItems) out.push(`- ${show.path(f.seg(i.page))} (${i.procedure === "whole" ? "whole page, " : ""}${i.segments})`);
  if (segItems.length === 0) out.push("- none");
  out.push("", `Pages to patch directly (${patches.length}): the translated page does not align block by block with English.`, "");
  for (const i of patches) {
    out.push(`- English page: ${show.repoFile(`docs/${i.page}`)}`, `  Translated page: ${show.repoFile(translatedPath(locale, i.page))}`, `  English change to port: ${show.git} diff ${i.from.slice(0, 10)} HEAD -- ${arg(`docs/${i.page}`)}`);
  }
  if (patches.length === 0) out.push("- none");
  return `${out.join("\n")}\n`;
}

// ---------------------------------------------------------------- build

// The checker's defects of a page as data. A defect that lists items (inline code, link targets)
// carries its subject, for example "inline code missing in the translation", and each item's count.
function defectsOf(page, findings) {
  return findings.filter((x) => x.severity === "defect").map((x) => ({ page, kind: x.kind, message: x.message, subject: x.subject ?? null, items: x.items ?? null }));
}

const defectLine = (d) => `${d.page}: [${d.kind}] ${d.message}`;

function anchorLines(broken) {
  return broken.map((b) => `${b.page}: ${b.url} - ${b.problem}${b.served === "english" ? " (English page served)" : ""}`);
}

const lines = (list) => (list.length === 0 ? "" : `${list.join("\n")}\n`);
const readLines = (file) => (existsSync(file) ? readFileSync(file, "utf8").split("\n").filter(Boolean) : []);

// The defects in `after` (from defectsOf) that are not in `base`. A defect with items is new when
// an item is missing or extra more often than in base; another defect is new when base has no
// defect of the same page, kind and message.
export function newDefects(base, after) {
  return after.filter((d) => {
    const same = base.filter((b) => b.page === d.page && b.kind === d.kind && (d.items ? b.items && b.subject === d.subject : b.message === d.message));
    if (same.length === 0) return true;
    if (!d.items) return false;
    const known = new Map();
    for (const b of same) for (const i of b.items) known.set(i.value, Math.max(known.get(i.value) ?? 0, i.count));
    return d.items.some((i) => i.count > (known.get(i.value) ?? 0));
  });
}

function fingerprint(repo, locale, f, items) {
  const hash = createHash("sha256");
  for (const i of items) {
    hash.update(`${i.page}\0`);
    if (existsSync(f.seg(i.page))) hash.update(readFileSync(f.seg(i.page)));
    const file = join(localeRoot(repo, locale), i.page);
    hash.update(existsSync(file) ? readFileSync(file) : "\0none");
  }
  return hash.digest("hex");
}

// A page that build writes is as prepare saved it, or as the last build left it. Anything else is
// an edit made in between, which a build would overwrite.
function untouched(repo, locale, f, item) {
  const file = join(localeRoot(repo, locale), item.page);
  if (item.procedure === "delete") return !existsSync(file) || readFileSync(file).equals(readFileSync(f.original(item.page)));
  if (item.movedFrom) {
    const original = readFileSync(f.original(item.page));
    const old = join(localeRoot(repo, locale), item.movedFrom);
    // With a rename that changes only letter case, both paths are one file on Windows and macOS.
    const oneFile = item.movedFrom.toLowerCase() === item.page.toLowerCase();
    if (oneFile && existsSync(file) && readFileSync(file).equals(original)) return true;
    if (!oneFile && existsSync(old) && !readFileSync(old).equals(original)) return false;
    if (!existsSync(file)) return true;
  } else if (!existsSync(file)) return !item.original;
  const now = readFileSync(file);
  if (item.original && !item.movedFrom && now.equals(readFileSync(f.original(item.page)))) return true;
  return item.output !== undefined && item.output !== null && sha(now) === item.output;
}

// Removes a translated page and the folders that are empty without it.
function removePage(root, page) {
  rmSync(join(root, page), { force: true });
  for (let dir = dirname(page); dir !== "."; dir = dirname(dir)) {
    const folder = join(root, dir);
    if (!existsSync(folder)) continue;
    if (readdirSync(folder).length > 0) return;
    rmdirSync(folder);
  }
}

function buildLocale(repo, work, locale) {
  const f = folders(repo, work, locale);
  const state = readState(f, locale);
  const changed = englishDrift(repo, state.pages, { committed: false });
  if (changed.length > 0) throw new Error(`${locale}: English changed since prepare: ${changed.map((i) => i.page).join(", ")}; run prepare --reset`);
  const edited = state.pages.filter((i) => i.procedure !== "patch" && !untouched(repo, locale, f, i));
  if (edited.length > 0) throw new Error(`${locale}: translated pages edited after prepare: ${edited.map((i) => i.page).join(", ")}; a build would overwrite the edits. Commit or discard them, then run prepare --reset`);

  const problems = [];
  const built = [];
  let eolRestored = 0;
  const root = localeRoot(repo, locale);
  for (const item of state.pages) {
    const target = join(root, item.page);
    if (item.procedure === "delete") {
      removePage(root, item.page);
      continue;
    }
    const original = item.original ? readFileSync(f.original(item.page), "utf8") : null;
    const english = readPage(join(englishRoot(repo), item.page));
    const restoreOriginal = () => {
      if (item.movedFrom || original === null) removePage(root, item.page);
      if (original !== null) write(join(root, item.movedFrom ?? item.page), original);
    };
    if (item.procedure === "patch") {
      const before = decodePage(original);
      const patched = existsSync(target) ? readPage(target) : null;
      if (patched === null || patched.text === before.text) {
        // Saved with other line endings or a BOM and no other change: that is no patch.
        if (patched !== null) write(target, original);
        problems.push(`${item.page}: the page is not patched yet`);
      } else if (patched.bom || patched.mixed || patched.eol !== before.eol) {
        // An editor may save the patched page with other line endings or a BOM: write it back with
        // the line endings of the page before the patch, UTF-8 without BOM.
        writePage(target, patched.text, before.eol);
        eolRestored += 1;
      }
      continue;
    }
    let segments = new Map();
    try {
      if (item.procedure !== "code") segments = parseSegments(readFileSync(f.seg(item.page), "utf8"));
      // The old page goes first: after a rename that changes only letter case, removing it later could
      // remove the new page. An error puts it back.
      if (item.movedFrom) removePage(root, item.movedFrom);
      mkdirSync(dirname(target), { recursive: true });
      if (item.procedure === "whole") writePage(target, assemble(english.text, segments), english.eol);
      else applyDelta(repo, locale, item.page, item.from, segments, { translatedRaw: original, fromPage: item.movedFrom });
      built.push({ item, changed: new Set(segments.keys()) });
    } catch (error) {
      restoreOriginal();
      for (const line of error.message.split("\n")) problems.push(`${item.page}: ${line}`);
    }
  }

  // Anchor repair covers the links of the pages of this sync and writes only those pages. A link
  // that needs a heading id on another page is left for the writer: no segment can correct it.
  const only = new Set(state.pages.filter((i) => i.procedure !== "delete").map((i) => i.page));
  const fixed = fixAnchors(repo, locale, { apply: true, only, canWrite: (rel) => only.has(rel) });
  const outside = fixed.unresolved.filter((u) => u.outside);
  const anchorsNow = anchorLines(brokenAnchors(repo, locale));
  const baseAnchors = new Set(readLines(f.file("anchors-base.txt")));
  const leftOut = (l) => outside.some((u) => l.startsWith(`${u.page}: ${u.url} - `));
  const newAnchors = anchorsNow.filter((l) => !baseAnchors.has(l) && !leftOut(l));

  const after = [];
  for (const item of state.pages) {
    const file = join(localeRoot(repo, locale), item.page);
    if (!existsSync(file)) continue;
    const base = baseFor(repo, f, item, state.commit);
    after.push(...defectsOf(item.page, checkPage(readPage(join(englishRoot(repo), item.page)), readPage(file), locale, { base })));
  }
  const defects = newDefects(JSON.parse(readFileSync(f.file("check-base.json"), "utf8")), after).map(defectLine);

  const show = shower(repo, work);
  write(f.file("defects.md"), defectsFile(locale, problems, defects, newAnchors));
  write(f.file("pairs.md"), built.filter((b) => b.changed.size > 0).map(({ item, changed: set }) => formatPairs(item.page, pairsFor(readPage(join(englishRoot(repo), item.page)), readPage(join(localeRoot(repo, locale), item.page))), { changed: set })).join("\n"));
  write(f.file("verify.md"), verifyList(locale, state.pages, built, f, show));

  for (const item of state.pages) {
    if (item.procedure === "patch") continue;
    const file = join(localeRoot(repo, locale), item.page);
    item.output = existsSync(file) ? sha(readFileSync(file)) : null;
  }
  const ok = problems.length + defects.length + newAnchors.length === 0;
  state.built = { at: new Date().toISOString(), ok, fingerprint: fingerprint(repo, locale, f, state.pages) };
  delete state.finished;
  write(f.state, `${JSON.stringify(state, null, 1)}\n`);
  const count = (p) => state.pages.filter((i) => i.procedure === p).length;
  const ids = [...new Set(outside.map((u) => `${u.outside.target}#${u.outside.id}`))];
  const left = ids.length > 0 ? `; left for the writer: ${ids.length} heading id(s) on pages outside this sync: ${ids.join(", ")} (anchors --locale ${locale} --fix shows the repair)` : "";
  console.log(`${locale}: written ${built.length} of ${count("delta") + count("code") + count("whole")} page(s), deleted ${count("delete")}, patch ${count("patch")}${eolRestored ? ` (line endings restored on ${eolRestored})` : ""}; anchors: links rewritten ${fixed.relinked}, ids added ${fixed.idsAdded}; new problems: segments ${problems.length}, checker ${defects.length}, anchors ${newAnchors.length}${ok ? "" : ` -> ${show.path(f.file("defects.md"))}`}; verifier input ${show.path(f.file("verify.md"))}${left}`);
  return ok;
}

// What `check --base` compares front matter with: the translated page before the sync, and English
// at the page's sync commit.
function baseFor(repo, f, item, commit) {
  if (!item.original) return null;
  const english = showFile(repo, item.from ?? commit, `docs/${item.movedFrom ?? item.page}`);
  if (english === null) return null;
  return { english: decodePage(english), translated: decodePage(readFileSync(f.original(item.page), "utf8")) };
}

function defectsFile(locale, problems, defects, anchors) {
  const out = [`# New problems: ${locale}`, ""];
  if (problems.length + defects.length + anchors.length === 0) return `${out.join("\n")}No new problems.\n`;
  if (problems.length > 0) out.push("## Segments and patches", "", "Correct the named segment in its segments file, or the named page.", "", ...problems.map((p) => `- ${p}`), "");
  if (defects.length > 0) out.push("## Checker", "", "The translated page differs from the English page in code, inline code, links or structure. Correct the segment that holds the text; take code, inline code and link targets from English.", "", ...defects.map((p) => `- ${p}`), "");
  if (anchors.length > 0) out.push("## Anchors", "", "A link points to a heading id that the target page does not have, or to another section than the English link.", "", ...anchors.map((p) => `- ${p}`), "");
  return `${out.join("\n")}`;
}

function verifyList(locale, items, built, f, show) {
  const out = [`# Verify list: ${locale}`, "", `Pairs file: ${show.path(f.file("pairs.md"))}`, ""];
  out.push("In the pairs file, the number after `##` is the segment number. Judge the items marked (changed); read the other items of a page only for terminology and context. Correct a defect in the page's segments file, in the entry with the same number.", "");
  const withPairs = built.filter((b) => b.changed.size > 0);
  out.push(`Pages in the pairs file (${withPairs.length}), with their changed segments and segments file:`, "");
  for (const { item, changed } of withPairs) out.push(`- ${item.page}: ${[...changed].sort((a, b) => a - b).join(", ")}${item.procedure === "whole" ? " (whole page)" : ""}; segments file ${show.path(f.seg(item.page))}`);
  if (withPairs.length === 0) out.push("- none");
  const patches = items.filter((i) => i.procedure === "patch");
  out.push("", `Pages patched directly (${patches.length}), not in the pairs file. Compare the English change with the change in the translation; correct a defect in the translated page itself:`, "");
  for (const i of patches) {
    out.push(`- ${i.page}: ${show.repoFile(translatedPath(locale, i.page))}`, `  English change: ${show.git} diff ${i.from.slice(0, 10)} HEAD -- ${arg(`docs/${i.page}`)}`, `  Translated change: git diff --no-index -- ${arg(show.path(f.original(i.page)))} ${arg(show.repoFile(translatedPath(locale, i.page)))}`);
  }
  if (patches.length === 0) out.push("- none");
  return `${out.join("\n")}\n`;
}

export function build({ repo, work, locales: list }) {
  let ok = true;
  for (const locale of targetLocales(repo, work, list, { prepared: true })) ok = buildLocale(repo, work, locale) && ok;
  return ok ? 0 : 1;
}

// ---------------------------------------------------------------- finish

export function finish({ repo, work, locales: list }) {
  const targets = targetLocales(repo, work, list, { prepared: true });
  const states = targets.map((locale) => {
    const f = folders(repo, work, locale);
    const state = readState(f, locale);
    if (state.finished) return { locale, f, state, done: true };
    if (!state.built) throw new Error(`${locale}: not built yet; run build`);
    if (!state.built.ok) throw new Error(`${locale}: the last build reported new problems; correct them and run build`);
    if (fingerprint(repo, locale, f, state.pages) !== state.built.fingerprint) throw new Error(`${locale}: segments or pages changed since the last build; run build`);
    // finish records the English commit at HEAD: it must be the English the pages were built from.
    const drift = englishDrift(repo, state.pages, { committed: true });
    if (drift.length > 0) throw new Error(`${locale}: English changed since prepare: ${drift.map((i) => i.page).join(", ")}; run prepare --reset`);
    return { locale, f, state };
  });
  for (const { locale, f, state, done } of states) {
    if (done) {
      console.log(`${locale}: already finished`);
      continue;
    }
    const pages = state.pages.filter((i) => i.procedure !== "delete").map((i) => i.page);
    if (pages.length > 0) syncMark({ repo, locale, pages, commit: null, write: true, quiet: true });
    else if (state.pages.length > 0) pruneRecord(repo, locale);
    const notSynced = pages.length === 0 ? [] : pageStatuses(repo, locale, { pages }).filter((s) => s.status !== "synced");
    if (notSynced.length > 0) throw new Error(`${locale}: not synced after mark: ${notSynced.map((s) => s.page).join(", ")}`);
    state.finished = new Date().toISOString();
    write(f.state, `${JSON.stringify(state, null, 1)}\n`);
    const by = PROCEDURES.map((p) => `${p} ${state.pages.filter((i) => i.procedure === p).length}`).join(", ");
    console.log(`${locale}: ${pages.length} page(s) marked synced (${by})`);
  }
  return 0;
}
