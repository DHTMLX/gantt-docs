#!/usr/bin/env node

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArguments, requireOptions } from "./lib/args.mjs";
import { decodePage, readPage, writePage } from "./lib/text.mjs";
import { resolveCommit, showFile } from "./lib/git.mjs";
import { extractSegments, formatSegments, parseSegments, assemble } from "./lib/segments.mjs";
import { checkPage } from "./lib/check.mjs";
import { brokenAnchors, fixAnchors } from "./lib/anchors.mjs";
import { pairsFor, formatPairs } from "./lib/pairs.mjs";
import { deltaFor, applyDelta } from "./lib/delta.mjs";
import { syncStatus, syncMark, syncBootstrap, readRecord } from "./lib/sync.mjs";
import { englishRoot, localeRoot, listPages, requireRepo, requireLocale, toPosix } from "./lib/repo.mjs";
import { prepare, build, finish } from "./lib/work.mjs";
import { checkAgents } from "./lib/agents.mjs";

// The docs repo that holds this script (scripts/i18n/ -> repo root); --repo overrides it.
const DEFAULT_REPO = resolve(fileURLToPath(new URL("../..", import.meta.url)));

const COMMANDS = {
  extract: {
    spec: { values: { "--repo": "repo", "--page": "page", "--out": "out" } },
    required: ["page"],
    run: extractCommand
  },
  assemble: {
    spec: { values: { "--repo": "repo", "--locale": "locale", "--page": "page", "--segments": "segments", "--out": "out" } },
    required: ["locale", "page", "segments"],
    run: assembleCommand
  },
  check: {
    spec: { values: { "--repo": "repo", "--locale": "locale", "--base": "base" }, lists: { "--page": "pages" }, flags: { "--json": "json", "--warnings": "warnings" } },
    required: ["locale"],
    run: checkCommand
  },
  anchors: {
    spec: { values: { "--repo": "repo", "--locale": "locale" }, lists: { "--page": "pages" }, flags: { "--fix": "fix", "--apply": "apply", "--json": "json" } },
    required: ["locale"],
    run: anchorsCommand
  },
  pairs: {
    spec: { values: { "--repo": "repo", "--locale": "locale", "--out": "out" }, lists: { "--page": "pages" } },
    required: ["locale"],
    run: pairsCommand
  },
  delta: {
    spec: { values: { "--repo": "repo", "--locale": "locale", "--page": "page", "--from": "from", "--out": "out", "--context": "context", "--segments": "segments" }, flags: { "--apply": "apply" } },
    required: ["locale", "page"],
    run: deltaCommand
  },
  sync: {
    spec: {
      values: { "--repo": "repo", "--locale": "locale", "--commit": "commit", "--verified": "verified" },
      lists: { "--page": "pages" },
      flags: { "--json": "json", "--write": "write" },
      positional: "action"
    },
    required: [],
    run: syncCommand
  },
  prepare: {
    spec: { values: { "--repo": "repo", "--work": "work", "--max-pages": "maxPages", "--max-segments": "maxSegments" }, lists: { "--locale": "locales", "--page": "pages" }, flags: { "--stale-only": "staleOnly", "--whole": "whole", "--reset": "reset" } },
    required: [],
    run: prepare
  },
  build: {
    spec: { values: { "--repo": "repo", "--work": "work" }, lists: { "--locale": "locales" } },
    required: [],
    run: build
  },
  finish: {
    spec: { values: { "--repo": "repo", "--work": "work" }, lists: { "--locale": "locales" } },
    required: [],
    run: finish
  },
  agents: {
    spec: { values: { "--repo": "repo" }, flags: { "--write": "write" } },
    required: [],
    run: agentsCommand
  }
};

const HELP = `usage: node scripts/i18n/i18n.mjs <command> [--repo <docs repo>] [options]

--repo defaults to the docs repo that holds this script. See scripts/i18n/README.md.

A translation sync (work folder: <repo>/.i18n-work/<locale>/, or --work <dir>):
  prepare   [--locale <l>...] [--page <p>...] [--stale-only] [--whole] [--reset]
            [--max-pages <n>] [--max-segments <n>]
                                                       changed, new, renamed and deleted English pages (with --page,
                                                       the named pages) -> segments files, work list;
                                                       --stale-only: without the pages that have no translation;
                                                       --whole: translate the named pages whole;
                                                       --max-pages/--max-segments: only the pages that fit
                                                       (page translations, segments)
  build     [--locale <l>...]                          write the pages from the translated segments, repair anchors,
                                                       report new problems, write the verifier's input
  finish    [--locale <l>...]                          record the built pages as synced
  agents    [--write]                                  check the Claude agent files against the skill's briefs

Single steps:

  extract   --page <p> [--out <file>]                 prose segments of an English page, for a translator
  assemble  --locale <l> --page <p> --segments <file> [--out <file>]
                                                       build the translated page from English + translated segments
  check     --locale <l> [--page <p>...] [--base <commit>] [--warnings] [--json]
                                                       compare translated pages with English (default: all);
                                                       --base: also report front matter changed since <commit>
                                                       while English kept it
  anchors   --locale <l> [--page <p>...] [--fix [--apply]] [--json]
                                                       broken anchor links; --fix repairs them (dry run without --apply)
  pairs     --locale <l> --page <p>... [--out <file>]  aligned English/translated prose, for a verifier
  delta     --locale <l> --page <p> [--from <commit>] [--out <file>] [--context <file>]
                                                       changed English segments since the page's sync record
  delta     --locale <l> --page <p> --segments <file> --apply [--from <commit>]
                                                       update the translated page with translated changed segments
  sync status    [--locale <l>] [--page <p>...] [--json]
                                                       without --locale: one summary line per locale
  sync mark      --locale <l> --page <p>... [--commit <c>] --write
  sync bootstrap --locale <l> [--verified <file>] [--write]

Pages are paths relative to docs/, for example guides/installation.md.`;

try {
  const [name, ...rest] = process.argv.slice(2);
  if (!name || name === "--help" || name === "-h") {
    console.log(HELP);
    process.exit(0);
  }
  const command = COMMANDS[name];
  if (!command) throw new Error(`unknown command ${name}; use --help`);
  const options = parseArguments(rest, command.spec);
  if (options.help) {
    console.log(HELP);
    process.exit(0);
  }
  options.repo = resolve(options.repo ?? DEFAULT_REPO);
  requireOptions(options, command.required);
  requireRepo(options.repo);
  // `anchors` also checks the English pages themselves (--locale en).
  if (options.locale && !(name === "anchors" && options.locale === "en")) requireLocale(options.repo, options.locale);
  process.exitCode = command.run(options) ?? 0;
} catch (error) {
  console.error(`i18n: ${error.message}`);
  process.exitCode = 2;
}

function output(text, out) {
  if (!out) {
    process.stdout.write(text);
    return;
  }
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, text, "utf8");
}

function englishPage(repo, page) {
  const file = join(englishRoot(repo), page);
  if (!existsSync(file)) throw new Error(`no English page ${page}`);
  return readPage(file);
}

function extractCommand({ repo, page, out }) {
  const entries = extractSegments(englishPage(repo, page).text);
  output(formatSegments(entries, `segments of ${page}: ${entries.length}`), out);
  if (out) console.log(`${page}: ${entries.length} segments -> ${out}`);
}

function assembleCommand({ repo, locale, page, segments, out }) {
  const english = englishPage(repo, page);
  const text = assemble(english.text, parseSegments(readFileSync(segments, "utf8")));
  const target = out ?? join(localeRoot(repo, locale), page);
  mkdirSync(dirname(target), { recursive: true });
  writePage(target, text, english.eol);
  console.log(`${page}: written ${target}`);
}

function translatedPages(repo, locale, pages) {
  const list = pages.length > 0 ? pages : listPages(localeRoot(repo, locale));
  return list.filter((p) => {
    if (!existsSync(join(localeRoot(repo, locale), p))) throw new Error(`${locale} has no page ${p}`);
    return existsSync(join(englishRoot(repo), p));
  });
}

function checkCommand({ repo, locale, pages, json, warnings, base: baseArgument }) {
  const results = [];
  // A bad revision is an error, not a silently skipped comparison.
  const base = baseArgument ? resolveCommit(repo, baseArgument) : null;
  const record = base ? readRecord(repo, locale).pages : null;
  for (const page of translatedPages(repo, locale, pages)) {
    const findings = checkPage(englishPage(repo, page), readPage(join(localeRoot(repo, locale), page)), locale, { base: base ? baseOf(repo, locale, page, base, record) : null })
      .filter((f) => warnings || f.severity === "defect");
    if (findings.length > 0) results.push({ page, findings });
  }
  if (json) console.log(JSON.stringify(results, null, 1));
  else for (const { page, findings } of results) for (const f of findings) console.log(`${page}: ${f.severity} [${f.kind}] ${f.message}`);
  const defects = results.reduce((n, r) => n + r.findings.filter((f) => f.severity === "defect").length, 0);
  console.error(`${locale}: ${defects} defect(s) on ${results.filter((r) => r.findings.some((f) => f.severity === "defect")).length} page(s)`);
  return defects > 0 ? 1 : 0;
}

// The pages before the task: the translated page at the base commit, and English at the page's sync
// commit (the English version that translation matched), or at the base commit without a record.
function baseOf(repo, locale, page, base, record) {
  const translated = showFile(repo, base, toPosix(join("i18n", locale, "docusaurus-plugin-content-docs", "current", page)));
  if (translated === null) return null;
  const english = showFile(repo, record[page] ?? base, `docs/${page}`);
  if (english === null) return null;
  return { english: decodePage(english), translated: decodePage(translated) };
}

function anchorsCommand({ repo, locale, pages, fix, apply, json }) {
  if (fix) {
    const result = fixAnchors(repo, locale, { apply });
    if (json) console.log(JSON.stringify(result, null, 1));
    else {
      for (const u of result.unresolved) console.log(`${u.page}: unresolved ${u.url} - ${u.problem}`);
      console.log(`${locale}: links rewritten ${result.relinked}, heading ids added ${result.idsAdded}, files ${result.files}${apply ? " written" : " (dry run)"}, unresolved ${result.unresolved.length}`);
    }
    return result.unresolved.length > 0 ? 1 : 0;
  }
  const broken = brokenAnchors(repo, locale, { pages: pages.length > 0 ? pages : null });
  if (json) console.log(JSON.stringify(broken, null, 1));
  else for (const b of broken) console.log(`${b.page}: ${b.url} - ${b.problem}${b.served === "english" ? " (English page served)" : ""}`);
  console.error(`${locale}: ${broken.length} broken anchor link(s)`);
  return broken.length > 0 ? 1 : 0;
}

function pairsCommand({ repo, locale, pages, out }) {
  if (pages.length === 0) throw new Error("--page is required");
  const parts = pages.map((page) => formatPairs(page, pairsFor(englishPage(repo, page), readPage(join(localeRoot(repo, locale), page)))));
  output(parts.join("\n"), out);
}

function deltaCommand({ repo, locale, page, from, out, context, segments, apply }) {
  const commit = from ?? readRecord(repo, locale).pages[page];
  if (!commit) throw new Error(`${page} has no sync record in ${locale}; pass --from <commit>`);
  if (apply) {
    if (!segments) throw new Error("--apply needs --segments");
    applyDelta(repo, locale, page, commit, parseSegments(readFileSync(segments, "utf8")));
    console.log(`${page}: updated in ${locale}`);
    return 0;
  }
  const delta = deltaFor(repo, locale, page, commit);
  if (!delta.aligned) {
    console.error(`${page}: the ${locale} page does not align with English at ${commit.slice(0, 8)} (${delta.reason}); translate the whole page`);
    return 1;
  }
  output(formatSegments(delta.entries, `changed segments of ${page} since ${commit.slice(0, 8)}: ${delta.entries.length}`), out);
  if (context) output(delta.context, context);
  if (out) console.log(`${page}: ${delta.entries.length} changed segment(s) -> ${out}`);
  return 0;
}

function agentsCommand({ repo, write }) {
  const results = checkAgents(repo, { write });
  for (const r of results) console.log(`${r.name}: ${r.state}`);
  return results.every((r) => r.state === "ok" || r.state === "written") ? 0 : 1;
}

function syncCommand(options) {
  const [action] = options.action;
  if (action !== "status" && !options.locale) throw new Error("--locale is required");
  if (action === "status") return syncStatus(options);
  if (action === "mark") return syncMark(options);
  if (action === "bootstrap") return syncBootstrap(options);
  throw new Error("sync needs an action: status, mark or bootstrap");
}
