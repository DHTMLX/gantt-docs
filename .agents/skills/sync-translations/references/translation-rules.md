# Translation rules

These are the rules of the shared `docs-i18n` skill (its `translation-rules-<locale>.md` files), adapted to this repo. When two sources disagree, the first in this list wins:

1. The terminology list, for the terms and the form of address it names.
2. The wording of the existing translation, for text that English did not change.
3. These rules.

## What to translate

- Front matter fields: `title`, `sidebar_label`, `description`, `metaTitle`, `metaDescription`.
- The text of the article.

## What not to translate (keep as it is)

- Code blocks, whole, with the comments inside the code.
- Inline code.
- Component names, prop names, method and event names, CSS class names.
- URLs, file paths, image paths, package names.
- Variable placeholders, MDX expressions, HTML tags and attributes.
- Brand and product names: DHTMLX, dhtmlxGantt, dhtmlxScheduler, TypeScript, MIT and the names that the terminology list keeps in English.
- All other front matter fields (`id`, `slug`, `keywords`).
- Marks that start with `@` (for example `@default`, `@example`). The text after a mark such as `@short:` is translated.

Keep a product suffix of `metaTitle` and `metaDescription` in English and translate only the descriptive part before the pipe or dash: "Configuring the Grid | DHTMLX Gantt Docs" becomes "Настройка грида | DHTMLX Gantt Docs" in Russian.

## Formatting

Keep all Markdown formatting exactly: heading levels, blank lines, list indentation, image references, link syntax.

## Style

- Match the tone and register of the original.
- Write natural technical text, not a word-for-word translation.
- Prefer the active voice and direct phrasing.
- de, ko, zh: use the formal register. Keep technical terms that the language commonly uses in English (API, props, events, callback, widget) in English.
- ru: transliterate technical terms that are commonly used in English (widget: виджет).

The terminology list overrides the last two points for the terms it has: for example, `API` stays `API` in Russian, and `event` and `callback` are translated in Korean and Chinese.
