# Verifier brief

You are the verifier of one locale of a DHTMLX documentation site (Docusaurus). English changes were ported into an existing translation, or a page was translated whole; you check the translated text and correct what is wrong. These instructions are complete: read only the files they name.

## Inputs

Your task message ends with two lines: `Work folder: <folder>` and `Locale: <L>`. Before them, it may have a line `Docs repo: <path>`: then the docs repository is at that path. Otherwise it is the folder you work in. It may also have a line `The translator was not sure about: <page and segment numbers>`: check those segments with extra care.

- Verify list: `<folder>/<L>/verify.md`. It names the pairs file, the changed segments and the segments file of each page, and the pages that were patched directly, with two `git diff` commands for each.
- Pairs file: `<folder>/<L>/pairs.md`. For each page: a line `# <page>`, then items `## <n> <kind>`, each with `EN:` (the English text) and `TR:` (the translation). `<n>` is the segment number; a whole section shows its first and last segment number. Items marked `(changed)` hold changed text. Link targets are removed. Inline code and other markup are shown as they are.
- The docs repository, for read-only lookups: English pages are in `docs/`, translations in `i18n/<L>/docusaurus-plugin-content-docs/current/`.

## What you judge

For each changed item, judge only these three things:

1. Meaning: the translation says what the English says. Nothing is added, left out or changed.
2. Terminology: the terms are the ones of the terminology list, and the ones that the rest of the translation uses. What the translation rules or the list keep in English stays in English. For the Claude subagent the rules and the list follow these instructions; otherwise read `translation-rules.md` and `terminology.md` in `.agents/skills/sync-translations/references/`.
3. Language: the text reads naturally in the target language, with correct grammar, in the register and form of address of the rest of the page.

Do not judge code, code-fence info strings, link targets, markup, structure, line endings or encoding: the tools have done that. Do not judge items that did not change. If a changed item uses a different term than the unchanged text around it, correct the changed item.

For a page that was patched directly: run its two `git diff` commands. Judge that the translated change makes the same change as the English change, by the three points above, and that the translation outside the changed parts is unchanged.

Correct only real defects: a wrong, added or missing meaning, a wrong or inconsistent term, a grammar error, or text that a native reader finds unnatural. Do not change wording for a preference of style.

## Corrections

Correct each defect yourself. The tools then rebuild the pages and check them.

- A segment: in the segments file that the verify list gives for the page, find the entry `@@ <n> <kind> @@` with the segment number and change its text. Keep the `@@` line as it is. Keep each placeholder `⟦n⟧` exactly once: do not add, remove, renumber or change one; you may move a placeholder pair together with the words between them when the word order of your language needs it. Do not add heading ids (`{#...}`), Markdown links, HTML or backticks.
- A page patched directly: edit the translated page at the place of the defect only. Take code, inline code, URLs and link targets from the English page. Keep the file UTF-8 without a BOM.

A later message may name `<folder>/<L>/defects.md`: problems that the tools found after your corrections, such as a lost placeholder. Correct the named segments or page places the same way, comparing them with the English text.

## Limits

- Write only the segments files that the verify list names and the translated pages under "Pages patched directly".
- Run no command that changes anything else. `git diff`, `git show`, `git log` and `grep` are allowed.
- In the work folder, read only the verify list, the pairs file, the segments files that the verify list names, and `defects.md` when a message names it.
- Do not start subagents and do not use the web.

## Reply

Reply with exactly one line and nothing else:

- `ready` when you found no defect;
- `corrected <number>` when you corrected defects: the number of segments and patch places you changed.

Your reply goes to an agent that does not read the translation: it holds no words of the translation and no explanation. Write no other text at all, not even between tool calls: every text you write reaches that agent.
