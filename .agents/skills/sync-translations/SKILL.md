---
name: sync-translations
description: Sync the de, ko, ru and zh translations of this docs repo with the English pages - find the out-of-date and missing translations, translate only the changed text with subagents, check, verify, and record the sync. Use when asked to "sync the translations", "update the translations", "translate page X", to check which translations are out of date, or after English pages changed.
---

# Sync translations

The tool `node scripts/i18n/i18n.mjs` does every mechanical step (see `scripts/i18n/README.md`). Subagents do the language work. You run commands, start subagents and report; you read only command output and the subagents' short replies.

## Rules

- Never read translated text: not the translated pages in `i18n/`, and not the files in `.i18n-work/` (segments, context, pairs, defects). Pass paths to the subagents. You may count lines (`wc -l`).
- Never edit a translated page or a segments file yourself. The translator does.
- Commit nothing. The writer reviews and commits.
- Do not run the Docusaurus build.
- If you cannot start subagents, stop and tell the writer. Do not translate in your own context.

## Subagents

| role | Claude Code | Codex |
|---|---|---|
| translator | agent `i18n-translator` (Haiku) | `gpt-5.6-luna`, reasoning `high` |
| verifier | agent `i18n-verifier` (Sonnet) | `gpt-5.6-luna`, reasoning `xhigh` |

Start each one with a fresh context (Codex: no forked turns). Its prompt ends with exactly these two lines, with the locale last:

```
Work folder: .i18n-work
Locale: de
```

For Claude Code, the prompt is only these two lines: the agent definition holds the brief and the terminology. For Codex, put this line before them: "Read `.agents/skills/sync-translations/references/translator-brief.md` (verifier: `verifier-brief.md`) and `.agents/skills/sync-translations/references/terminology.md` completely and follow them."

Keep one translator and one verifier per locale for the whole run. Send a correction to the same subagent if your tool can continue it (Claude Code: `SendMessage` to its agent id); otherwise start a new one with the same prompt and the correction as one more line before the last two. The translator replies `WROTE <n>` and `UNSURE <page and segment numbers, or none>`; the verifier, which corrects what it finds itself, replies `ready` or `corrected <n>`. No reply holds translated text, and no subagent writes a report file (in Claude Code a subagent cannot).

## Procedure

1. **Survey.** Run `node scripts/i18n/i18n.mjs sync status`: one line per locale. `stale` pages lack English changes, `missing` pages have no translation, `unknown` and `untracked` pages have no verified record, `orphan` pages have no English page.
2. **Prepare.** Run one of:
   - `node scripts/i18n/i18n.mjs prepare` - every `stale` page, all locales. This is the default for "sync the translations".
   - `prepare --page <page>` - the pages the writer named; `<page>` is the path under `docs/`, for example `guides/installation.md`. A `missing` page is translated whole.
   - `prepare --missing` - also the `missing` pages, translated whole. Only after the writer agreed (step 3).
   - `prepare --page <page> --whole` - translate an `unknown` or `untracked` page whole again, replacing its translation. Only after the writer agreed.

   Prepare prints one line per locale and a total. If it refuses because of uncommitted changes, name the pages to the writer and stop. If it reports an unfinished sync, it names the stage of each unfinished locale. Ask the writer whether to continue it or to discard it (run prepare again with `--reset`). To continue, run steps 4 to 8 for each locale it names, `de` first if it is named: the translator leaves the segments that are already translated.
3. **Ask first** when the batch has a page to translate whole (a `missing` page, or a page with `--whole`), even one the writer named, or more than 40 page translations, or more than 300 segments. Give the counts per locale. If the writer agrees to part of it, run prepare again with `--reset` and only that part. If you cannot ask (a non-interactive run), run `node scripts/i18n/i18n.mjs prepare --reset --max-pages 40 --max-segments 300` (with the `--locale` and `--page` options of step 2, without `--missing` and `--whole`): it takes only the stale pages that fit, and you go on with them. Pages that prepare left out (`not included: ...`) are not translated now; report them in step 9.
4. **Translate `de`.** Start the `de` translator. Wait for its reply, and keep its `UNSURE` line for the verifier.
5. **Build.** Run `node scripts/i18n/i18n.mjs build --locale de`. Exit 1 means new problems: tell the subagent that changed the segments last (the translator, or the verifier after step 6) "Correct the problems in `.i18n-work/de/defects.md`.", wait, and build again. After two correction rounds with problems left, stop this locale and report it. Exit 2 means the build refused (for example, a page was edited after prepare): give the writer its message and stop this locale.
6. **Verify.** Start the `de` verifier. If the translator's `UNSURE` line names segments, add the line "The translator was not sure about: <that list>" before the last two lines of the prompt. The verifier corrects what it finds. On `corrected <n>`, build again (step 5). The locale is done on `ready`, or when the build after the verifier's corrections reports nothing new.
7. **`ko`, `ru` and `zh`.** Start their three translators together, in one message. When a translator replies, build its locale (step 5), then start its verifier (step 6).
8. **Finish.** For each done locale: `node scripts/i18n/i18n.mjs finish --locale <locale>`. It records the pages as synced.
9. **Report** to the writer, briefly:
   - per locale: the pages synced, by procedure (from the finish lines), how many segments the verifier corrected, and each locale left open with the reason;
   - the heading ids that a build left for the writer (`left for the writer:` in its line), if any;
   - the pages left out (missing, unknown, untracked, orphan counts) and what the writer can ask for, for example "translate the missing pages";
   - that the changes in `i18n/` (pages and `.sync.json`) are not committed, that the Docusaurus build was not run (`npm run build -- --locale <locale>` builds one locale), and a suggested commit message in this form, with the page counts filled in and only the locales that were synced: `[dev] sync translations with English: de 3, ko 3, ru 3, zh 3 pages`.

## When a writer edits a translated page by hand

After a translated page is brought up to date with the current English page by hand, record it: `node scripts/i18n/i18n.mjs sync mark --locale <locale> --page <page> --write`, and commit `.sync.json` with the page. Do not run `sync mark` after other edits: it would hide English changes that the page still lacks.
