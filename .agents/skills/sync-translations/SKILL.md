---
name: sync-translations
description: Sync the de, ko, ru and zh translations of this docs repo with the English pages - find the out-of-date and missing translations, translate only the changed text with subagents, check, verify, record the sync and build. Use when asked to "sync the translations", "update the translations", "translate page X", "validate the ru build", to check which translations are out of date, or after English pages changed. In this repo, use it instead of the shared docs-i18n skill, whose translation rules it follows.
---

# Sync translations

The tool `node scripts/i18n/i18n.mjs` does every mechanical step (see `scripts/i18n/README.md`). Subagents do the language work. You run commands, start subagents and report; you read only command output and the subagents' short replies.

This is the form of the shared `docs-i18n` skill for this repo. It follows the same translation rules (`references/translation-rules.md`) and gives the same results: changed, new, renamed and deleted English pages are all brought into the translations, and the synced locales are built at the end. It translates only the changed text and adds checks and a verifier.

| what the writer asks | what to do |
|---|---|
| "sync the translations", "update ru" | the procedure below, for all locales or with `--locale ru` |
| "translate page X" (to ru) | the procedure with `--page X` (and `--locale ru`) |
| "validate the ru build", "fix the build errors" | the section "Validate the build" only |
| "translate the docs into" a new locale | not this skill: the shared `docs-i18n` skill sets up a locale (its init mode). Once the locale has its folder in `i18n/`, this procedure translates its pages |

## Rules

- Never read translated text: not the translated pages in `i18n/`, and not the files in `.i18n-work/` (segments, context, pairs, defects). Pass paths to the subagents. You may count lines (`wc -l`).
- Never edit a translated page or a segments file yourself. The translator does.
- Commit nothing. The writer reviews and commits.
- If you cannot start subagents, stop and tell the writer. Do not translate in your own context.

## Subagents

| role | Claude Code | Codex |
|---|---|---|
| translator | agent `i18n-translator` (Sonnet) | `gpt-5.6-luna`, reasoning `high` |
| verifier | agent `i18n-verifier` (Sonnet) | `gpt-5.6-luna`, reasoning `xhigh` |

Start each one with a fresh context (Codex: no forked turns). Its prompt ends with exactly these two lines, with the locale last:

```
Work folder: .i18n-work
Locale: de
```

For Claude Code, the prompt is only these two lines: the agent definition holds the brief, the translation rules and the terminology. For Codex, put this line before them: "Read `translator-brief.md` (verifier: `verifier-brief.md`), `translation-rules.md` and `terminology.md` in `.agents/skills/sync-translations/references/` completely and follow them."

Keep one translator and one verifier per locale for the whole run. Send a correction to the same subagent if your tool can continue it (Claude Code: `SendMessage` to its agent id); otherwise start a new one with the same prompt and the correction as one more line before the last two. The translator replies `WROTE <n>` and `UNSURE <page and segment numbers, or none>`; the verifier, which corrects what it finds itself, replies `ready` or `corrected <n>`. No reply holds translated text, and no subagent writes a report file (in Claude Code a subagent cannot).

## Procedure

1. **Survey.** Run `node scripts/i18n/i18n.mjs sync status`: one line per locale. `stale` pages lack English changes, `missing` pages have no translation, `unknown` and `untracked` pages have no verified record, `orphan` pages have no English page (it was renamed or deleted).
2. **Prepare.** Run one of:
   - `node scripts/i18n/i18n.mjs prepare` - all locales, every page that English changed. This is the default for "sync the translations". A `stale` page gets the changed text, a `missing` page is translated whole, the translation of a renamed page moves with it, and the translation of a deleted page is deleted.
   - `prepare --page <page>` - only the pages the writer named; `<page>` is the path under `docs/`, for example `guides/installation.md`.
   - `prepare --stale-only` - without the `missing` pages.
   - `prepare --page <page> --whole` - translate a page whole again, replacing its translation. Use it for an `unknown` or `untracked` page, and only when the writer asked for it or agreed.

   Add `--locale <l>` when the writer named locales.

   Prepare prints one line per locale and a total. If it refuses because of uncommitted changes, name the pages to the writer and stop. If it reports an unfinished sync, it names the stage of each unfinished locale. Ask the writer whether to continue it or to discard it (run prepare again with `--reset`). To continue, run steps 4 to 8 for each locale it names, `de` first if it is named: the translator leaves the segments that are already translated.
3. **Ask first** when the total is more than 40 page translations or more than 300 segments; give the counts per locale and how many pages are new. Otherwise go on. If the writer agrees to part of it, run prepare again with `--reset` and only that part. If you cannot ask (a non-interactive run), run `node scripts/i18n/i18n.mjs prepare --reset --max-pages 40 --max-segments 300` (with the `--locale` and `--page` options of step 2, without `--whole`): it takes only the pages that fit, changed pages first, and you go on with them. Pages that prepare left out (`not included: ...`) are not translated now; report them in step 10. A batch with no segments and no page to patch (only code, renamed or deleted pages) needs no subagent: build and finish it.
4. **Translate `de`.** Start the `de` translator. Wait for its reply, and keep its `UNSURE` line for the verifier.
5. **Build.** Run `node scripts/i18n/i18n.mjs build --locale de`. Exit 1 means new problems: tell the subagent that changed the segments last (the translator, or the verifier after step 6) "Correct the problems in `.i18n-work/de/defects.md`.", wait, and build again. After two correction rounds with problems left, stop this locale and report it. Exit 2 means the build refused (for example, a page was edited after prepare): give the writer its message and stop this locale.
6. **Verify.** Start the `de` verifier. If the translator's `UNSURE` line names segments, add the line "The translator was not sure about: <that list>" before the last two lines of the prompt. The verifier corrects what it finds. On `corrected <n>`, build again (step 5). The locale is done on `ready`, or when the build after the verifier's corrections reports nothing new.
7. **`ko`, `ru` and `zh`.** Start their three translators together, in one message. When a translator replies, build its locale (step 5), then start its verifier (step 6).
8. **Finish.** For each done locale: `node scripts/i18n/i18n.mjs finish --locale <locale>`. It records the pages as synced.
9. **Validate the build** of the finished locales (the section below).
10. **Report** to the writer, briefly:
   - per locale: the pages synced, by procedure (from the finish lines; name the renamed and deleted pages), how many segments the verifier corrected, and each locale left open with the reason;
   - the heading ids that a build left for the writer (`left for the writer:` in its line), if any;
   - the pages left out (unknown, untracked, orphan counts) and what the writer can ask for, for example "translate page X again";
   - for a renamed or deleted page: that `docker/redirects.conf` needs a redirect from its old URL, for English and every translation, if it has none yet;
   - the result of the build, or that it was not run and why;
   - that the changes in `i18n/` (pages, `.sync.json` and `.sync`) are not committed, and a suggested commit message in this form, with the page counts filled in and only the locales that were synced: `[dev] sync translations with English: de 3, ko 3, ru 3, zh 3 pages`.

## Validate the build

1. If `node_modules/` is missing, do not install it: say that the build was not run, and give the command.
2. Run one build for all the locales, in the background: `npm run build -- --locale de --locale ko > .i18n-work/build.log 2>&1` (only the locales to validate). It can take several minutes. Read only the exit code and the lines with `ERROR`, `Error:`, `WARN` or `broken` and the few lines after them.
3. Correct what the translation caused:
   - a broken anchor: `node scripts/i18n/i18n.mjs anchors --locale <locale> --fix --apply`. It adds the English heading id to the translated heading.
   - a broken link in a translated page: `node scripts/i18n/i18n.mjs check --locale <locale> --page <page>` names the link that differs from English. Tell the translator to correct it. If the English page has the same broken link, it is an English problem: report it.
   - any other error: report it, do not correct it.
4. After a correction, build again, at most three times. Do not run `sync mark` for these corrections: they do not change which English version a page matches.

The build also reports problems that were there before the sync. Report them as such.

## When a writer edits a translated page by hand

After a translated page is brought up to date with the current English page by hand, record it: `node scripts/i18n/i18n.mjs sync mark --locale <locale> --page <page> --write`, and commit `.sync.json` with the page. Do not run `sync mark` after other edits: it would hide English changes that the page still lacks.
