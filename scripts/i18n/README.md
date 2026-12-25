# Translation tool

`scripts/i18n/` keeps the translations in `i18n/<locale>/` in sync with the English pages in `docs/`. It does the mechanical part of a translation sync: it finds the pages to update, gives a translator only the changed text, builds the pages, checks them against English, repairs anchor links and records which English version each page matches. It does not translate: a person or an agent translates the text it gives out.

An agent normally runs it through the `sync-translations` skill (`.agents/skills/sync-translations/SKILL.md`). This file is for running it by hand and for changing it.

It needs Node.js (tested with version 24) and git, and no packages: it works in a fresh clone without an install. Run it from anywhere; it works on the docs repo that holds it (`--repo <path>` selects another one):

```
node scripts/i18n/i18n.mjs <command> [options]
npm run i18n -- <command> [options]
```

`node scripts/i18n/i18n.mjs --help` lists every command and option. Pages are paths under `docs/`, for example `guides/installation.md`.

## The sync record

Each locale has `i18n/<locale>/docusaurus-plugin-content-docs/current/.sync.json`: for each translated page, the English commit whose version of the page the translation matches, or `null` when that is not known. Commit it with the translated pages. Docusaurus ignores it.

Next to it is `.sync`, the marker of the shared `docs-i18n` skill: one English commit for the whole locale, older than every English change that the locale still lacks. The tool only writes it, whenever it writes the record, so that `docs-i18n` can also run on this repo; the state of a page comes from `.sync.json`. It cannot express `unknown` pages: `docs-i18n` takes them as synced. After a run of `docs-i18n`, record the pages that it brought up to date with `sync mark`.

`sync status` compares the record with the git history of `docs/`:

| state | meaning |
|---|---|
| `synced` | the translation matches the current English page |
| `stale` | English changed since the recorded commit; the output names the English commits |
| `missing` | no translated page |
| `unknown` | the record is `null` |
| `untracked` | the page has no record |
| `orphan` | a translated page with no English page: it was renamed or deleted, or never existed |

`sync status` without `--locale` prints one line per locale. `sync mark --locale <l> --page <p> --write` records a page as synced with the current English page; run it after you bring a page up to date by hand, and never after other edits. A write of the record also drops the record of a page that has no translated page any more (deleted or moved).

## A sync in three commands

```
node scripts/i18n/i18n.mjs prepare        # every page that English changed, all locales
# translate the segments files listed in .i18n-work/<locale>/work.md
node scripts/i18n/i18n.mjs build          # write the pages, check them
# have the changed text verified and corrected (.i18n-work/<locale>/verify.md), then build again
node scripts/i18n/i18n.mjs finish         # record the pages as synced
```

`prepare [--locale <l>...] [--page <p>...] [--stale-only] [--whole] [--reset]` chooses the pages: by default every `stale` and `missing` page and every page whose English page was renamed or deleted; with `--stale-only` without the `missing` pages; with `--page` the named pages. A `stale` page gets the changed English segments only. A `missing` page, or a named page with `--whole`, is translated whole. A translated page that does not align block by block with its old English page is patched by hand: the work list gives the `git diff` of the English change. A change in code only needs no translation.

A renamed or deleted English page is found in the git history (git's rename detection). `build` moves the translation of a renamed page to the new path and ports what changed in its text; it is translated whole when its record is `null` or it does not align with its old English page. `build` deletes the translation of a deleted page. A translated page whose English page was never in the history stays an `orphan` for the writer. Redirects from the old URLs (`docker/redirects.conf`) are not the tool's work.

With `--max-pages <n>` and `--max-segments <n>`, it takes the changed pages, then the new ones, each in path order, as long as the page translations (pages times locales) and segments stay within both numbers; a page with `--whole` that has a translation is left out. The skill uses them when it cannot ask the writer.

It writes the work folder `.i18n-work/<locale>/` (git ignores it; `--work <dir>` puts it elsewhere):

| file | content |
|---|---|
| `work.md` | the translator's list: segments files and pages to patch |
| `segments/<page>.seg` | the English text to translate, in place |
| `segments/<page>.ctx` | for a changed page: the old English, the old translation and the new English of each changed block |
| `original/<page>` | the translated page before the sync |
| `check-base.json`, `check-base.txt`, `anchors-base.txt` | the checker and anchor problems before the sync (the checker's as data and as text) |
| `state.json` | the pages, the procedure of each, and the build state |

`build [--locale <l>...]` writes each page from its saved original and its translated segments, so it can run again after every correction. A patched page is left as edited, with its original line endings; one that differs from its original only in line endings or a BOM is not patched. Then it repairs the anchor links of these pages (a heading id it adds may land on another translated page, never on one with uncommitted changes or where other pages link the heading's old id), checks the pages and writes:

| file | content |
|---|---|
| `defects.md` | the problems that were not there before the sync: segment errors (a missing placeholder, an empty segment), checker defects, broken anchors |
| `pairs.md` | the English and translated text side by side, numbered by segment, changed items marked |
| `verify.md` | the verifier's list: the changed segments and the segments file of each page, and the `git diff` commands of each patched page |

It exits with 1 when `defects.md` lists a problem. A checker defect that was there before the sync counts as new when it got worse, for example an inline code missing twice instead of once.

`finish [--locale <l>...]` runs `sync mark` for the pages of the work folder. It refuses when the last build reported problems, when a segments file or page changed after it, or when an English page differs from the one prepare saw (in the working tree or at `HEAD`, whose commit it records).

Guards. `prepare` refuses a page whose English or translated file has uncommitted changes, and a work folder of an unfinished sync: it names the stage of each locale (`--reset` discards it). `build` refuses when an English page changed after `prepare`, and when a page it writes was edited after `prepare` (a patched page excepted): the build would overwrite the edit.

## The segments file

One entry per prose segment: a line `@@ <n> <kind> @@` (the segment number and its kind, such as `paragraph`, `heading`, `item`, `cell` or a front matter key), then the text, then a blank line. Inline code, link targets, HTML tags, images and similar markup are replaced by placeholders `⟦n⟧`; a link label stays as text between two placeholders. Code blocks are not in the file. A translator replaces the text of each entry, keeps each `@@` line, and keeps each placeholder exactly once.

## Single steps

| command | what it does |
|---|---|
| `extract --page <p>` | the segments of an English page |
| `assemble --locale <l> --page <p> --segments <file>` | the translated page from English and translated segments; each heading gets the English id as `{#...}` |
| `delta --locale <l> --page <p>` | the changed segments of a stale page; with `--segments <file> --apply`, the updated page |
| `check --locale <l> [--page <p>...] [--base <commit>]` | structure, code, inline code, links, tables, front matter, line endings, BOM and text in another script, compared with English; exit 1 on a defect |
| `anchors --locale <l> [--fix [--apply]]` | broken anchor links and links to another section than the English link; `--fix` repairs anchors |
| `pairs --locale <l> --page <p>...` | the English and translated text side by side |
| `agents [--write]` | checks that `.claude/agents/i18n-*.md` carry the skill's briefs, translation rules and terminology |

## Changing the tool

Run the tests: `node --test scripts/i18n/i18n.test.mjs` (or `npm run test:i18n`). They also check that the Claude agent files match the skill's reference files; after you edit a brief, `translation-rules.md` or `terminology.md`, run `node scripts/i18n/i18n.mjs agents --write`.

gantt-docs and scheduler-docs hold identical copies of `scripts/i18n/`. Make each change in both repos.

Limits: the page parser is line-based and covers the Markdown and MDX that these docs use. `check`, `pairs` and `delta` need the translated page to have the same block structure as English. The checker does not judge meaning; a verifier does.
