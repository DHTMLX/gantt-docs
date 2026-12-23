import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { parsePage, renderPage, sources } from "./lib/blocks.mjs";
import { protect, restore } from "./lib/inline.mjs";
import { extractSegments, formatSegments, parseSegments, assemble } from "./lib/segments.mjs";
import { checkPage } from "./lib/check.mjs";
import { decodePage } from "./lib/text.mjs";
import { slug, uniqueSlugs } from "./lib/slug.mjs";
import { brokenAnchors, fixAnchors } from "./lib/anchors.mjs";
import { pageStatuses, readRecord, syncMark } from "./lib/sync.mjs";
import { deltaFor, applyDelta } from "./lib/delta.mjs";
import { pairsFor, formatPairs } from "./lib/pairs.mjs";
import { prepare, build, finish } from "./lib/work.mjs";
import { AGENTS, checkAgents } from "./lib/agents.mjs";

const PAGE = [
  "---",
  "title: Working with tasks",
  "sidebar_label: \"Tasks: basics\"",
  "--- ",
  "",
  "# Working with tasks",
  "",
  "@short: Adds a [task](api/method/addtask.md) to the chart",
  "",
  "Call `gantt.addTask()` to add a task, see [the guide](guides/tasks.md#adding) and https://example.com/a.",
  "Second line of the same paragraph.  ",
  "   ",
  "## Adding {#adding}",
  "",
  "- first item with <b>markup</b> and {expression}",
  "  continued on the next line",
  "-",
  "  text on the next line",
  "1) numbered item",
  "",
  ":::note",
  "A note with an ![image](/img/a.png) inside.",
  ":::",
  "",
  "| Name | Description |",
  "|------|-------------|",
  "| `id` | the task id, a \\| b |",
  "",
  "~~~js {2}",
  "// a comment",
  "gantt.addTask({ text: \"Task\" });",
  "~~~",
  "",
  "<div class=\"x\">",
  "",
  "> A quote with **bold** text",
  "",
  "<!-- a comment -->",
  "",
  "### Heading with trailing space ",
  "Last paragraph without a final newline"
].join("\n");

const decoded = (text, { eol = "\n", bom = false } = {}) => decodePage(`${bom ? "﻿" : ""}${text.replace(/\n/gu, eol)}`);

test("a page renders back byte for byte", () => {
  for (const text of [PAGE, `${PAGE}\n`, `${PAGE}\n\n`, "", "plain\n"]) {
    const page = parsePage(text);
    assert.equal(renderPage(page, sources(page)), text);
  }
});

test("extract and assemble with unchanged text give the page back", () => {
  const entries = extractSegments(PAGE);
  const file = formatSegments(entries, "header");
  const parsed = parseSegments(file);
  assert.equal(parsed.size, entries.length);
  // A heading of level 2 or more without an id gets its English id.
  assert.equal(assemble(PAGE, parsed), PAGE.replace("### Heading with trailing space ", "### Heading with trailing space {#heading-with-trailing-space} "));
  const kinds = new Set(entries.map((e) => e.kind));
  for (const kind of ["title", "sidebar_label", "heading", "short", "paragraph", "item", "cell", "quote"]) {
    assert.ok([...kinds].some((k) => k === kind || k.startsWith(kind)), `no ${kind} segment in ${[...kinds].join(", ")}`);
  }
});

test("assemble keeps markup, adds English ids to headings and reports every problem", () => {
  const text = "# Title\n\n## Adding tasks\n\nSee [the guide](guides/x.md) and `code`.\n";
  const entries = extractSegments(text);
  const translated = new Map(entries.map((e) => [e.index, { kind: e.kind, text: e.text.replace("Adding tasks", "Aufgaben hinzufügen").replace("See", "Siehe").replace("the guide", "die Anleitung").replace("Title", "Titel") }]));
  const out = assemble(text, translated);
  assert.equal(out, "# Titel\n\n## Aufgaben hinzufügen {#adding-tasks}\n\nSiehe [die Anleitung](guides/x.md) and `code`.\n");

  const link = entries.find((e) => e.text.includes("⟦"));
  const broken = new Map(translated);
  broken.set(link.index, { kind: link.kind, text: link.text.replace("⟦3⟧", "") });
  broken.delete(entries[0].index);
  broken.set(99, { kind: "paragraph", text: "extra" });
  assert.throws(() => assemble(text, broken), (error) => {
    assert.match(error.message, /segment 0 \(heading\) is missing/u);
    assert.match(error.message, /placeholder ⟦3⟧ \(\]\(guides\/x\.md\)\) is missing/u);
    assert.match(error.message, /segment 99 does not exist/u);
    return true;
  });
});

test("placeholders protect markup and restore rejects damaged placeholders", () => {
  const { text, tokens } = protect("Use `x()` with [a link](a.md), <b>tags</b>, {#id} and https://example.com/x.");
  assert.equal(text, "Use ⟦1⟧ with ⟦2⟧a link⟦3⟧, ⟦4⟧tags⟦5⟧, ⟦6⟧ and ⟦7⟧.");
  assert.equal(restore("Nutze ⟦1⟧ mit ⟦2⟧einem Link⟦3⟧, ⟦4⟧Tags⟦5⟧, ⟦6⟧ und ⟦7⟧.", tokens), "Nutze `x()` mit [einem Link](a.md), <b>Tags</b>, {#id} und https://example.com/x.");
  assert.throws(() => restore("⟦1⟧ ⟦2⟧a⟦3⟧ ⟦4⟧⟦5⟧ ⟦6⟧", tokens), /⟦7⟧ .* is missing/u);
  assert.throws(() => restore("⟦1⟧ ⟦1⟧ ⟦2⟧a⟦3⟧ ⟦4⟧⟦5⟧ ⟦6⟧ ⟦7⟧", tokens), /⟦1⟧ appears 2 times/u);
  assert.throws(() => restore("⟦1⟧ ⟦2⟧a⟦3⟧ ⟦4⟧⟦5⟧ ⟦6⟧ ⟦7⟧ ⟦8⟧", tokens), /unknown placeholder ⟦8⟧/u);
  assert.throws(() => restore("⟦1⟧ ⟦3⟧a⟦2⟧ ⟦4⟧⟦5⟧ ⟦6⟧ ⟦7⟧", tokens), /wrong order/u);
});

test("slugs follow Docusaurus rules", () => {
  assert.equal(slug("onFilter ()"), "onfilter-");
  assert.equal(slug("Working with `tasks`"), "working-with-tasks");
  assert.equal(slug("&#60;script&#62; tag &amp; more"), "script-tag--more");
  assert.equal(slug("Schritt 1: Größe"), "schritt-1-größe");
  assert.equal(slug("<b>Bold</b> heading"), "bold-heading");
  assert.deepEqual(uniqueSlugs(["Example", "Example", "Other"]), ["example", "example-1", "other"]);
});

// One fixture per defect class: the English page and a change that breaks the translation.
const ENGLISH = [
  "---",
  "title: Page",
  "sidebar_label: Page",
  "---",
  "",
  "# Page",
  "",
  "Read [the guide](guides/a.md) and call `gantt.init()`.",
  "",
  ":::note",
  "A note.",
  ":::",
  "",
  "| A | B |",
  "|---|---|",
  "| one | two |",
  "",
  "~~~js",
  "gantt.init(\"x\");",
  "~~~",
  ""
].join("\n");

const DEFECTS = [
  { name: "dropped link", locale: "de", change: (t) => t.replace("[the guide](guides/a.md)", "the guide"), kind: "links", message: /link targets missing/u },
  { name: "changed link target", locale: "de", change: (t) => t.replace("guides/a.md", "guides/b.md"), kind: "links", message: /link targets/u },
  { name: "dropped inline code", locale: "de", change: (t) => t.replace("`gantt.init()`", "gantt.init()"), kind: "inline-code", message: /gantt\.init\(\)/u },
  { name: "full-width parenthesis", locale: "zh", change: (t) => t.replace("(guides/a.md)", "(guides/a.md）"), kind: "links", message: /full-width/u },
  { name: "Hangul in a zh page", locale: "zh", change: (t) => t.replace("A note.", "참고"), kind: "script", message: /hangul/u },
  { name: "unescaped pipe in a table", locale: "de", change: (t) => t.replace("| one | two |", "| one | two | three |"), kind: "tables", message: /cells/u },
  { name: "four-colon admonition", locale: "de", change: (t) => t.replace(":::note", "::::note"), kind: "admonitions", message: /admonition markers/u },
  { name: "front matter key lost", locale: "de", change: (t) => t.replace("sidebar_label: Page\n", ""), kind: "front-matter", message: /sidebar_label/u },
  { name: "changed code", locale: "de", change: (t) => t.replace("gantt.init(\"x\");", "gantt.init(y);"), kind: "code", message: /code block #1/u },
  { name: "heading level", locale: "de", change: (t) => t.replace("# Page", "## Page"), kind: "headings", message: /heading levels/u }
];

test("the checker reports a bare URL that runs into the next word, and passes one followed by a space", () => {
  const english = "# Start\n\nOpen **http://localhost:5173** in a browser.\n";
  const joined = checkPage(decoded(english), decoded("# 시작\n\n브라우저에서 **http://localhost:5173**에서 엽니다.\n"), "ko");
  assert.ok(joined.some((f) => f.severity === "defect" && f.kind === "links" && /runs into the text/u.test(f.message)), JSON.stringify(joined));
  const spaced = checkPage(decoded(english), decoded("# 시작\n\n브라우저에서 **http://localhost:5173** 주소를 엽니다.\n"), "ko");
  assert.ok(!spaced.some((f) => /runs into the text/u.test(f.message)), JSON.stringify(spaced));
  const kept = "# Start\n\nSee https://ko.wikipedia.org/wiki/한국어 for details.\n";
  assert.ok(!checkPage(decoded(kept), decoded(kept.replace("See", "Siehe")), "de").some((f) => /runs into the text/u.test(f.message)));
});

test("the checker passes a faithful translation", () => {
  const translated = ENGLISH.replace("Read", "Lies").replace("A note.", "Ein Hinweis.").replace("| one | two |", "| eins | zwei |");
  assert.deepEqual(checkPage(decoded(ENGLISH), decoded(translated), "de").filter((f) => f.severity === "defect"), []);
});

for (const fixture of DEFECTS) {
  test(`the checker reports ${fixture.name}`, () => {
    const findings = checkPage(decoded(ENGLISH), decoded(fixture.change(ENGLISH)), fixture.locale);
    const hit = findings.find((f) => f.severity === "defect" && f.kind === fixture.kind && fixture.message.test(f.message));
    assert.ok(hit, `no ${fixture.kind} defect matching ${fixture.message} in ${JSON.stringify(findings)}`);
  });
}

test("the checker reports line endings and a BOM", () => {
  const crlf = decoded(ENGLISH, { eol: "\r\n" });
  assert.match(checkPage(crlf, decoded(ENGLISH), "de").find((f) => f.kind === "line-endings").message, /LF, English uses CRLF/u);
  assert.ok(checkPage(decoded(ENGLISH), decoded(ENGLISH, { bom: true }), "de").some((f) => f.kind === "encoding"));
  const mixed = decodePage("a\r\nb\n");
  assert.match(checkPage(decoded("a\nb\n"), mixed, "de").find((f) => f.kind === "line-endings").message, /mixes/u);
});

test("translated string literals in code are a warning, not a defect", () => {
  const findings = checkPage(decoded(ENGLISH), decoded(ENGLISH.replace("\"x\"", "\"y\"")), "de");
  assert.deepEqual(findings.filter((f) => f.kind.startsWith("code")).map((f) => `${f.severity} ${f.kind}`), ["warning code-strings"]);
});

function withFolder(operation) {
  const root = mkdtempSync(join(tmpdir(), "docs-i18n-"));
  try {
    return operation(root);
  } finally {
    assert.equal(dirname(root), join(tmpdir()));
    rmSync(root, { recursive: true, force: true });
  }
}

function put(root, rel, text) {
  const file = join(root, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text, "utf8");
}

const DE = "i18n/de/docusaurus-plugin-content-docs/current";

test("anchors finds a broken anchor and fixes it with the English id", () => withFolder((repo) => {
  put(repo, "docs/a.md", "# A\n\nSee [setup](b.md#initial-setup).\n");
  put(repo, "docs/b.md", "# B\n\n## Initial setup\n\nText.\n");
  put(repo, `${DE}/a.md`, "# A\n\nSiehe [Einrichtung](b.md#initial-setup).\n");
  put(repo, `${DE}/b.md`, "# B\n\n## Ersteinrichtung\n\nText.\n");
  assert.deepEqual(brokenAnchors(repo, "en"), []);
  const broken = brokenAnchors(repo, "de");
  assert.equal(broken.length, 1);
  assert.equal(broken[0].anchor, "initial-setup");
  assert.equal(broken[0].problem, "no such id");
  const result = fixAnchors(repo, "de", { apply: true });
  assert.deepEqual(result.unresolved, []);
  assert.equal(readFileSync(join(repo, `${DE}/b.md`), "utf8"), "# B\n\n## Ersteinrichtung {#initial-setup}\n\nText.\n");
  assert.deepEqual(brokenAnchors(repo, "de"), []);
}));

test("anchors accepts the id of an HTML heading whose text is translated", () => withFolder((repo) => {
  put(repo, "docs/a.md", "# A\n\nSee [promises](#promises).\n\n<h3 id=\"promises\">Promises</h3>\n\nText with <span data-id=\"x\">a span</span>.\n");
  put(repo, `${DE}/a.md`, "# A\n\nSiehe [Promises](#promises) und [x](#x).\n\n<h3 id=\"promises\">Versprechen</h3>\n\nText mit <span data-id=\"x\">einem Span</span>.\n");
  assert.deepEqual(brokenAnchors(repo, "en"), []);
  const broken = brokenAnchors(repo, "de");
  assert.deepEqual(broken.map((b) => b.anchor), ["x"]);
}));

test("anchors takes no id from a tag in a code span and takes the id of a custom element", () => withFolder((repo) => {
  const page = (see, text) => `# A\n\n${see} [ghost](#ghost), [widget](#widget), [inline](#inline). \`<h3 id="ghost">\` ${text}.\n\n<my-widget id="widget">${text}</my-widget>\n\n${text} <my-tag id="inline">${text}</my-tag>.\n`;
  put(repo, "docs/a.md", page("See", "Text"));
  put(repo, `${DE}/a.md`, page("Siehe", "Text auf Deutsch"));
  assert.deepEqual(brokenAnchors(repo, "en").map((b) => b.anchor), ["ghost"]);
  assert.deepEqual(brokenAnchors(repo, "de").map((b) => b.anchor), ["ghost"]);
}));

const env ={ ...process.env, GIT_AUTHOR_NAME: "i18n Test", GIT_AUTHOR_EMAIL: "i18n@example.invalid", GIT_COMMITTER_NAME: "i18n Test", GIT_COMMITTER_EMAIL: "i18n@example.invalid" };
const git = (repo, args) => execFileSync("git", args, { cwd: repo, env, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const commit = (repo, message) => {
  git(repo, ["add", "-A"]);
  git(repo, ["commit", "-q", "-m", message]);
  return git(repo, ["rev-parse", "HEAD"]);
};

test("sync record and delta carry an English change into a translation", () => withFolder((repo) => {
  git(repo, ["init", "-q"]);
  git(repo, ["config", "core.autocrlf", "false"]);
  const english = "# Title\n\nFirst paragraph.\n\n## Usage\n\nOld usage text.\n\n~~~js\ngantt.init();\n~~~\n";
  put(repo, "docs/page.md", english);
  put(repo, "docs/other.md", "# Other\n");
  put(repo, `${DE}/page.md`, "# Titel\n\nErster Absatz.\n\n## Verwendung {#usage}\n\nAlter Text.\n\n~~~js\ngantt.init();\n~~~\n");
  const first = commit(repo, "first");

  const quiet = console.log;
  console.log = () => {};
  const quietError = console.error;
  console.error = () => {};
  try {
    syncMark({ repo, locale: "de", pages: ["page.md"], commit: null, write: true });
  } finally {
    console.log = quiet;
    console.error = quietError;
  }
  assert.deepEqual(readRecord(repo, "de").pages, { "page.md": first });
  const statuses = () => Object.fromEntries(pageStatuses(repo, "de").map((s) => [s.page, s.status]));
  assert.deepEqual(statuses(), { "page.md": "synced", "other.md": "missing" });

  put(repo, "docs/page.md", english.replace("Old usage text.", "New usage text.").replace("gantt.init();", "gantt.init(\"box\");").concat("\n## Added\n\nA new section.\n"));
  commit(repo, "second");
  assert.equal(statuses()["page.md"], "stale");

  const delta = deltaFor(repo, "de", "page.md", first);
  assert.equal(delta.aligned, true);
  assert.deepEqual(delta.entries.map((e) => e.text), ["New usage text.", "Added", "A new section."]);
  assert.match(delta.context, /OLD TR: Alter Text\./u);
  const translations = new Map(delta.entries.map((e, i) => [e.index, { kind: e.kind, text: ["Neuer Text.", "Neu", "Ein neuer Abschnitt."][i] }]));
  assert.throws(() => applyDelta(repo, "de", "page.md", first, new Map()), /is missing/u);
  const emptied = new Map(translations);
  emptied.set(delta.entries[0].index, { kind: delta.entries[0].kind, text: "" });
  assert.throws(() => applyDelta(repo, "de", "page.md", first, emptied), /is empty/u);
  applyDelta(repo, "de", "page.md", first, translations);
  assert.equal(
    readFileSync(join(repo, `${DE}/page.md`), "utf8"),
    "# Titel\n\nErster Absatz.\n\n## Verwendung {#usage}\n\nNeuer Text.\n\n~~~js\ngantt.init(\"box\");\n~~~\n\n## Neu {#added}\n\nEin neuer Abschnitt.\n"
  );
}));

test("restore rejects crossed link pairs and placeholders spelled differently", () => {
  const { tokens } = protect("See [start](a.md) and [end](b.md).");
  assert.equal(restore("Siehe ⟦3⟧Ende⟦4⟧ und ⟦1⟧Start⟦2⟧.", tokens), "Siehe [Ende](b.md) und [Start](a.md).");
  assert.throws(() => restore("Siehe ⟦1⟧Start⟦3⟧ und Ende⟦2⟧⟦4⟧.", tokens), /cross another pair|inside another link/u);
  assert.throws(() => restore("Siehe ⟦01⟧Start⟦2⟧ und ⟦3⟧Ende⟦4⟧.", tokens), /malformed placeholder ⟦01⟧/u);
  const nested = protect("A [![logo](l.png)](https://x.example) link.");
  assert.equal(restore("Ein ⟦3⟧⟦1⟧Logo⟦2⟧⟦4⟧ Link.", nested.tokens), "Ein [![Logo](l.png)](https://x.example) Link.");
});

test("translated comments in a code block without a language are accepted", () => {
  const english = "~~~\ndemo/\n├── index.html   # Move to root\n└── main.js\n~~~\n";
  assert.deepEqual(checkPage(decoded(english), decoded(english.replace("Move to root", "Ins Stammverzeichnis")), "de"), []);
  assert.ok(checkPage(decoded(english), decoded(english.replace("main.js", "app.js")), "de").some((f) => f.kind === "code"));
});

test("the checker reports an emptied front matter value and, with a base, a changed one", () => {
  const english = "---\ntitle: Setup\nsidebar_label: Setup\n---\n\n# Setup\n";
  const before = "---\ntitle: Einrichtung\nsidebar_label: Einrichtung mit ASP.NET\n---\n\n# Einrichtung\n";
  assert.ok(checkPage(decoded(english), decoded(before.replace("title: Einrichtung", 'title: ""')), "de").some((f) => f.kind === "front-matter" && /`title` is empty/u.test(f.message)));
  const changed = before.replace("Einrichtung mit ASP.NET", "ASP.NET");
  const base = { english: decoded(english), translated: decoded(before) };
  assert.deepEqual(checkPage(decoded(english), decoded(changed), "de"), []);
  assert.match(checkPage(decoded(english), decoded(changed), "de", { base }).find((f) => f.kind === "front-matter").message, /`sidebar_label` changed .* English `sidebar_label` did not change/u);
  const newEnglish = english.replace("sidebar_label: Setup", "sidebar_label: ASP.NET setup");
  assert.deepEqual(checkPage(decoded(newEnglish), decoded(changed), "de", { base }), []);
});

test("anchors covers English fallback pages and links that point to another section", () => withFolder((repo) => {
  put(repo, "docs/a.md", "# A\n\nSee [range](b.md#range).\n");
  put(repo, "docs/b.md", "# B\n\n## Range\n\nText.\n\n## Time units\n\nText.\n");
  put(repo, "docs/c.md", "# C\n\n[broken](#nowhere)\n");
  put(repo, `${DE}/a.md`, "# A\n\nSiehe [Bereich](b.md#time-units).\n");
  put(repo, `${DE}/b.md`, "# B\n\n## Bereich {#range}\n\nText.\n\n## Zeiteinheiten {#time-units}\n\nText.\n");
  const broken = brokenAnchors(repo, "de");
  assert.deepEqual(broken.map((b) => `${b.page} ${b.anchor} ${b.problem.split(":")[0]}`).sort(), ["a.md time-units different section", "c.md nowhere no such id"]);
}));

test("adding an English id keeps links that used the heading's old slug working", () => withFolder((repo) => {
  put(repo, "docs/a.md", "# A\n\n## Setup\n\nText.\n");
  put(repo, `${DE}/a.md`, "# A\n\n## Einrichtung\n\n[English id](#setup) and [German id](#einrichtung).\n");
  assert.deepEqual(brokenAnchors(repo, "de").map((b) => b.anchor), ["setup"]);
  const result = fixAnchors(repo, "de", { apply: true });
  assert.deepEqual(result.unresolved, []);
  assert.equal(readFileSync(join(repo, `${DE}/a.md`), "utf8"), "# A\n\n## Einrichtung {#setup}\n\n[English id](#setup) and [German id](#setup).\n");
  assert.deepEqual(brokenAnchors(repo, "de"), []);
}));

test("restore rejects a link inside another link", () => {
  const { tokens } = protect("See [start](a.md) and [end](b.md).");
  assert.throws(() => restore("⟦1⟧start ⟦3⟧end⟦4⟧⟦2⟧", tokens), /inside another link/u);
});

test("a changed line that starts with # in a plain code block is a defect", () => {
  const english = "~~~text\nResult:\n# Build finished\n~~~\n";
  assert.ok(checkPage(decoded(english), decoded(english.replace("finished", "failed")), "de").some((f) => f.kind === "code"));
});

test("the checker reports a front matter key written with no value", () => {
  const english = "---\ntitle: Setup\n---\n\n# Setup\n";
  assert.ok(checkPage(decoded(english), decoded("---\ntitle:\n---\n\n# Einrichtung\n"), "de").some((f) => /`title` is empty/u.test(f.message)));
  assert.ok(!checkPage(decoded(english), decoded("---\ntitle:\n  Einrichtung\n---\n\n# Einrichtung\n"), "de").some((f) => /is empty/u.test(f.message)));
});

test("anchor repair leaves code spans alone and refuses to break English fallback links", () => withFolder((repo) => {
  put(repo, "docs/a.md", "# A\n\n## Setup\n\nText `[x](#einrichtung)`.\n");
  put(repo, `${DE}/a.md`, "# A\n\n## Einrichtung\n\n[English id](#setup), [German id](#einrichtung) and `[x](#einrichtung)`.\n");
  fixAnchors(repo, "de", { apply: true });
  assert.equal(readFileSync(join(repo, `${DE}/a.md`), "utf8"), "# A\n\n## Einrichtung {#setup}\n\n[English id](#setup), [German id](#setup) and `[x](#einrichtung)`.\n");

  put(repo, "docs/b.md", "# B\n\n## Setup\n\n<a id=\"einrichtung\"></a>\n\nText.\n");
  put(repo, `${DE}/b.md`, "# B\n\n## Einrichtung\n\n[English id](#setup)\n");
  put(repo, "docs/c.md", "# C\n\n[fallback](b.md#einrichtung)\n");
  const result = fixAnchors(repo, "de", { apply: true });
  assert.match(result.unresolved.map((u) => u.problem).join("\n"), /would break links from English pages to #einrichtung/u);
  assert.equal(readFileSync(join(repo, `${DE}/b.md`), "utf8"), "# B\n\n## Einrichtung\n\n[English id](#setup)\n");
  assert.ok(!brokenAnchors(repo, "de").some((b) => b.page === "c.md"));
}));

test("literal ⟦ and ⟧ in a page are protected, not read as placeholders", () => {
  const text = "The interval ⟦start, end⟧ in `a⟦1⟧` and [the ⟦x⟧ label](a.md).\n";
  const { text: protectedText, tokens } = protect(text.trim());
  assert.equal(restore(protectedText, tokens), text.trim());
  assert.ok(!/⟦(?!\d+⟧)/u.test(protectedText), protectedText);
  const parsed = parseSegments(formatSegments(extractSegments(text)));
  assert.equal(assemble(text, parsed), text);
});

test("anchor repair keeps literal ⟦...⟧ prose in a segment it rewrites", () => withFolder((repo) => {
  put(repo, "docs/a.md", "# A\n\n## Setup\n\n[English id](#setup) and [German id](#setup). The interval ⟦start, end⟧ remains.\n");
  put(repo, `${DE}/a.md`, "# A\n\n## Einrichtung\n\n[English id](#setup) and [German id](#einrichtung). The interval ⟦start, end⟧ remains.\n");
  const result = fixAnchors(repo, "de", { apply: true });
  assert.deepEqual(result.unresolved, []);
  assert.equal(readFileSync(join(repo, `${DE}/a.md`), "utf8"), "# A\n\n## Einrichtung {#setup}\n\n[English id](#setup) and [German id](#setup). The interval ⟦start, end⟧ remains.\n");
  assert.deepEqual(brokenAnchors(repo, "de"), []);
}));

// ---------------------------------------------------------------- the batch commands

function quietly(operation) {
  const log = console.log;
  const error = console.error;
  console.log = () => {};
  console.error = () => {};
  try {
    return operation();
  } finally {
    console.log = log;
    console.error = error;
  }
}

// A docs repo with one synced German page, `page.md`, whose English page then changes.
function syncedRepo(repo, { eol = "\n" } = {}) {
  git(repo, ["init", "-q"]);
  git(repo, ["config", "core.autocrlf", "false"]);
  const crlf = (text) => text.replace(/\n/gu, eol);
  put(repo, "docs/page.md", crlf("# Title\n\nFirst paragraph with `code()`.\n\n## Usage\n\nOld usage text.\n"));
  put(repo, "docs/new.md", "# New page\n\nCall `init()` first.\n");
  put(repo, `${DE}/page.md`, crlf("# Titel\n\nErster Absatz ohne Code.\n\n## Verwendung {#usage}\n\nAlter Text.\n"));
  commit(repo, "first");
  quietly(() => syncMark({ repo, locale: "de", pages: ["page.md"], commit: null, write: true }));
  put(repo, "docs/page.md", crlf("# Title\n\nFirst paragraph with `code()`.\n\n## Usage\n\nNew usage text, see `run()`.\n"));
  commit(repo, "second");
}

// Replaces the text of the entries of a segments file, in their order.
function translate(file, texts) {
  const entries = [...parseSegments(readFileSync(file, "utf8"))].map(([index, e], k) => ({ index, kind: e.kind, text: texts[k] ?? e.text }));
  writeFileSync(file, formatSegments(entries), "utf8");
}

test("prepare, build and finish sync a stale page and a page with no translation", () => withFolder((repo) => {
  syncedRepo(repo);
  const work = join(repo, ".i18n-work");
  const options = { repo, work: null, locales: ["de"], pages: [], staleOnly: false, whole: false, reset: false };
  assert.equal(quietly(() => prepare(options)), 0);
  const state = JSON.parse(readFileSync(join(work, "de", "state.json"), "utf8"));
  assert.deepEqual(state.pages.map((p) => [p.page, p.procedure, p.segments]), [["new.md", "whole", 2], ["page.md", "delta", 1]]);
  assert.ok(existsSync(join(work, "de", "segments", "page.md.ctx")));
  assert.match(readFileSync(join(work, "de", "work.md"), "utf8"), /\.i18n-work\/de\/segments\/new\.md\.seg \(whole page, 2\)/u);

  translate(join(work, "de", "segments", "page.md.seg"), ["Neuer Text, siehe ⟦1⟧."]);
  translate(join(work, "de", "segments", "new.md.seg"), ["Neue Seite", "Zuerst ⟦1⟧ aufrufen."]);
  assert.equal(quietly(() => build(options)), 0);
  assert.equal(readFileSync(join(repo, `${DE}/page.md`), "utf8"), "# Titel\n\nErster Absatz ohne Code.\n\n## Verwendung {#usage}\n\nNeuer Text, siehe `run()`.\n");
  assert.equal(readFileSync(join(repo, `${DE}/new.md`), "utf8"), "# Neue Seite\n\nZuerst `init()` aufrufen.\n");
  // The base defect (inline code missing in the unchanged first paragraph) is not new.
  assert.match(readFileSync(join(work, "de", "defects.md"), "utf8"), /No new problems/u);
  const pairs = readFileSync(join(work, "de", "pairs.md"), "utf8");
  assert.match(pairs, /^## 3 paragraph \(changed\)$/mu);
  assert.match(pairs, /^## 1 paragraph$/mu);
  assert.match(readFileSync(join(work, "de", "verify.md"), "utf8"), /- new\.md: 0, 1 \(whole page\); segments file \.i18n-work\/de\/segments\/new\.md\.seg\n- page\.md: 3; segments file \.i18n-work\/de\/segments\/page\.md\.seg\n/u);

  assert.equal(quietly(() => finish(options)), 0);
  assert.deepEqual(Object.fromEntries(pageStatuses(repo, "de").map((s) => [s.page, s.status])), { "new.md": "synced", "page.md": "synced" });
  // A finished work folder is replaced by the next prepare without --reset.
  assert.equal(quietly(() => prepare(options)), 0);
}));

test("build reports segment errors and new checker defects, and finish waits for a clean build", () => withFolder((repo) => {
  syncedRepo(repo);
  const options = { repo, work: null, locales: ["de"], pages: [], staleOnly: true, whole: false, reset: false };
  quietly(() => prepare(options));
  const seg = join(repo, ".i18n-work", "de", "segments", "page.md.seg");
  const defects = () => readFileSync(join(repo, ".i18n-work", "de", "defects.md"), "utf8");

  translate(seg, ["Neuer Text ohne Platzhalter."]);
  assert.equal(quietly(() => build(options)), 1);
  assert.match(defects(), /page\.md: segment 3: placeholder ⟦1⟧ \(`run\(\)`\) is missing/u);
  // A failed page keeps the translation it had before the sync.
  assert.equal(readFileSync(join(repo, `${DE}/page.md`), "utf8"), "# Titel\n\nErster Absatz ohne Code.\n\n## Verwendung {#usage}\n\nAlter Text.\n");
  assert.throws(() => finish(options), /reported new problems/u);

  translate(seg, ["새 텍스트 ⟦1⟧."]);
  assert.equal(quietly(() => build(options)), 1);
  assert.match(defects(), /page\.md: \[script\]/u);
  assert.doesNotMatch(defects(), /inline-code/u);

  translate(seg, ["Neuer Text, siehe ⟦1⟧."]);
  assert.equal(quietly(() => build(options)), 0);
  translate(seg, ["Neuer Text, siehe ⟦1⟧ bitte."]);
  assert.throws(() => finish(options), /changed since the last build/u);
  assert.equal(quietly(() => build(options)), 0);
  assert.equal(quietly(() => finish(options)), 0);
}));

test("prepare refuses uncommitted pages and an unfinished sync; build refuses changed English", () => withFolder((repo) => {
  syncedRepo(repo);
  const options = { repo, work: null, locales: ["de"], pages: [], staleOnly: true, whole: false, reset: false };
  put(repo, `${DE}/page.md`, "# Titel\n\nEigene Änderung.\n");
  assert.throws(() => prepare(options), /uncommitted changes in pages to sync[\s\S]*page\.md/u);
  git(repo, ["checkout", "--", `${DE}/page.md`]);
  quietly(() => prepare(options));
  assert.throws(() => prepare(options), /unfinished sync/u);
  assert.equal(quietly(() => prepare({ ...options, reset: true })), 0);
  put(repo, "docs/page.md", "# Title\n\nChanged again.\n");
  assert.throws(() => build(options), /English changed since prepare: page\.md/u);
}));

test("a page that does not align is patched by hand; build keeps its line endings", () => withFolder((repo) => {
  syncedRepo(repo, { eol: "\r\n" });
  // An extra paragraph: the translation no longer aligns with English block by block.
  put(repo, `${DE}/page.md`, "# Titel\r\n\r\nErster Absatz ohne Code.\r\n\r\nNoch ein Absatz.\r\n\r\n## Verwendung {#usage}\r\n\r\nAlter Text.\r\n");
  commit(repo, "extra paragraph");
  const options = { repo, work: null, locales: ["de"], pages: [], staleOnly: true, whole: false, reset: false };
  quietly(() => prepare(options));
  const state = JSON.parse(readFileSync(join(repo, ".i18n-work", "de", "state.json"), "utf8"));
  assert.equal(state.pages[0].procedure, "patch");
  assert.match(readFileSync(join(repo, ".i18n-work", "de", "work.md"), "utf8"), /English change to port: git diff \w+ HEAD -- docs\/page\.md/u);
  assert.equal(quietly(() => build(options)), 1);
  // The translator saves the patched page with LF.
  put(repo, `${DE}/page.md`, "# Titel\n\nErster Absatz ohne Code.\n\nNoch ein Absatz.\n\n## Verwendung {#usage}\n\nNeuer Text, siehe `run()`.\n");
  assert.equal(quietly(() => build(options)), 0);
  assert.match(readFileSync(join(repo, `${DE}/page.md`), "utf8"), /^# Titel\r\n/u);
}));

test("pairs numbers items with their segment numbers, also on a CRLF page", () => {
  const english = decoded("# Title\n\nIntro with `x`.\n\n```js\ncode();\n```\n\n- one\n- two\n", { eol: "\r\n" });
  const translated = decoded("# Titel\n\nEinleitung mit `x`.\n\n```js\ncode();\n```\n\n- eins\n- zwei\n", { eol: "\r\n" });
  const indexes = extractSegments(english.text).map((e) => e.index);
  const text = formatPairs("p.md", pairsFor(english, translated), { changed: new Set([indexes[1]]) });
  assert.deepEqual([...text.matchAll(/^## (\d+) /gmu)].map((m) => Number(m[1])), indexes);
  assert.match(text, new RegExp(`^## ${indexes[1]} paragraph \\(changed\\)$`, "mu"));
});

test("the Claude agent files carry the skill's briefs", () => {
  const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
  assert.deepEqual(checkAgents(repoRoot).map((r) => `${r.name}: ${r.state}`), AGENTS.map((a) => `${a.name}: ok`));
  withFolder((repo) => {
    put(repo, ".agents/skills/sync-translations/references/translator-brief.md", "Brief.\n");
    put(repo, ".agents/skills/sync-translations/references/verifier-brief.md", "Verify.\n");
    put(repo, ".agents/skills/sync-translations/references/translation-rules.md", "Rules.\n");
    put(repo, ".agents/skills/sync-translations/references/terminology.md", "Terms.\n");
    put(repo, ".claude/agents/i18n-translator.md", "---\nname: i18n-translator\n---\nOld.\n");
    put(repo, ".claude/agents/i18n-verifier.md", "---\nname: i18n-verifier\n---\n\nVerify.\n\nRules.\n\nTerms.\n");
    assert.deepEqual(checkAgents(repo).map((r) => r.state), ["differs", "ok"]);
    assert.deepEqual(checkAgents(repo, { write: true }).map((r) => r.state), ["written", "ok"]);
    assert.equal(readFileSync(join(repo, ".claude/agents/i18n-translator.md"), "utf8"), "---\nname: i18n-translator\n---\n\nBrief.\n\nRules.\n\nTerms.\n");
  });
});

test("without --repo the tool works on the docs repo that holds it, from any folder", () => withFolder((folder) => {
  const script = join(dirname(fileURLToPath(import.meta.url)), "i18n.mjs");
  const out = execFileSync(process.execPath, [script, "agents"], { cwd: folder, encoding: "utf8" });
  assert.match(out, /i18n-translator: ok/u);
}));

// ---------------------------------------------------------------- review round 1 (task 11)

const batch = (repo, more = {}) => ({ repo, work: null, locales: ["de"], pages: [], staleOnly: true, whole: false, reset: false, ...more });
const workFile = (repo, name) => readFileSync(join(repo, ".i18n-work", "de", name), "utf8");

test("finish refuses a page whose English changed after the build, and records nothing", () => withFolder((repo) => {
  syncedRepo(repo);
  const options = batch(repo);
  quietly(() => prepare(options));
  translate(join(repo, ".i18n-work", "de", "segments", "page.md.seg"), ["Neuer Text, siehe ⟦1⟧."]);
  assert.equal(quietly(() => build(options)), 0);
  const recorded = readRecord(repo, "de").pages["page.md"];
  put(repo, "docs/page.md", "# Title\n\nFirst paragraph with `code()`.\n\n## Usage\n\nNewest usage text, see `run()`.\n");
  commit(repo, "third");
  assert.throws(() => finish(options), /English changed since prepare: page\.md/u);
  assert.equal(readRecord(repo, "de").pages["page.md"], recorded);
  assert.equal(pageStatuses(repo, "de", { pages: ["page.md"] })[0].status, "stale");
}));

test("build repairs anchors only on the pages of the sync", () => withFolder((repo) => {
  syncedRepo(repo);
  const other = "# Andere\n\nSiehe [unten](#english-section).\n\n## Deutscher Abschnitt\n\nText.\n";
  put(repo, "docs/other.md", "# Other\n\nSee [below](#english-section).\n\n## English section\n\nText.\n");
  put(repo, `${DE}/other.md`, other);
  commit(repo, "other page");
  quietly(() => syncMark({ repo, locale: "de", pages: ["other.md"], commit: null, write: true }));
  commit(repo, "record");
  const options = batch(repo, { pages: ["page.md"] });
  quietly(() => prepare(options));
  translate(join(repo, ".i18n-work", "de", "segments", "page.md.seg"), ["Neuer Text, siehe ⟦1⟧."]);
  assert.equal(quietly(() => build(options)), 0);
  assert.equal(readFileSync(join(repo, `${DE}/other.md`), "utf8"), other);
}));

test("build leaves a heading id that a page of the sync needs on another page to the writer", () => withFolder((repo) => {
  syncedRepo(repo);
  const other = "# Andere\n\nText.\n\n## Deutscher Abschnitt\n\nText.\n";
  put(repo, "docs/other.md", "# Other\n\nText.\n\n## English section\n\nText.\n");
  put(repo, `${DE}/other.md`, other);
  commit(repo, "other page");
  quietly(() => syncMark({ repo, locale: "de", pages: ["other.md"], commit: null, write: true }));
  put(repo, "docs/page.md", "# Title\n\nFirst paragraph with `code()`.\n\n## Usage\n\nNew usage text, see [other](other.md#english-section).\n");
  commit(repo, "link");
  const options = batch(repo, { pages: ["page.md"] });
  quietly(() => prepare(options));
  const seg = join(repo, ".i18n-work", "de", "segments", "page.md.seg");
  writeFileSync(seg, readFileSync(seg, "utf8").replace("New usage text, see", "Neuer Text, siehe").replace("other", "andere"), "utf8");
  const out = [];
  const log = console.log;
  console.log = (...parts) => out.push(parts.join(" "));
  let code;
  try {
    code = build(options);
  } finally {
    console.log = log;
  }
  assert.equal(code, 0);
  assert.equal(readFileSync(join(repo, `${DE}/other.md`), "utf8"), other);
  assert.match(out.join("\n"), /left for the writer: 1 heading id\(s\) on pages outside this sync: other\.md#english-section/u);
}));

test("build refuses a page that was edited after prepare and keeps the edit", () => withFolder((repo) => {
  syncedRepo(repo);
  const options = batch(repo);
  quietly(() => prepare(options));
  translate(join(repo, ".i18n-work", "de", "segments", "page.md.seg"), ["Neuer Text, siehe ⟦1⟧."]);
  const edited = "# Titel\n\nErster Absatz, korrigiert.\n\n## Verwendung {#usage}\n\nAlter Text.\n";
  put(repo, `${DE}/page.md`, edited);
  assert.throws(() => build(options), /edited after prepare: page\.md/u);
  assert.equal(readFileSync(join(repo, `${DE}/page.md`), "utf8"), edited);
}));

test("a patch page saved with other line endings and no other change is not patched", () => withFolder((repo) => {
  syncedRepo(repo, { eol: "\r\n" });
  const original = "# Titel\r\n\r\nErster Absatz ohne Code.\r\n\r\nNoch ein Absatz.\r\n\r\n## Verwendung {#usage}\r\n\r\nAlter Text.\r\n";
  put(repo, `${DE}/page.md`, original);
  commit(repo, "extra paragraph");
  const options = batch(repo);
  quietly(() => prepare(options));
  put(repo, `${DE}/page.md`, original.replace(/\r\n/gu, "\n"));
  assert.equal(quietly(() => build(options)), 1);
  assert.match(workFile(repo, "defects.md"), /page\.md: the page is not patched yet/u);
}));

test("the build baseline handles a page path with a space and counts repeated items", () => withFolder((repo) => {
  git(repo, ["init", "-q"]);
  git(repo, ["config", "core.autocrlf", "false"]);
  put(repo, "docs/a b.md", "# A\n\nUse `x` here.\n");
  put(repo, `${DE}/a b.md`, "# A\n\nBenutze es hier.\n");
  // An unaligned page (extra paragraph) that names `setting` once where English names it twice.
  put(repo, "docs/page.md", "# T\n\nSet `setting` first.\n\n## Usage\n\nOld text with `setting`.\n");
  put(repo, `${DE}/page.md`, "# T\n\nZuerst einstellen.\n\nNoch ein Absatz.\n\n## Verwendung {#usage}\n\nAlter Text mit `setting`.\n");
  commit(repo, "first");
  quietly(() => syncMark({ repo, locale: "de", pages: ["a b.md", "page.md"], commit: null, write: true }));
  put(repo, "docs/page.md", "# T\n\nSet `setting` first.\n\n## Usage\n\nNew text with `setting`.\n");
  commit(repo, "second");

  const spaced = batch(repo, { pages: ["a b.md"], whole: true });
  quietly(() => prepare(spaced));
  translate(join(repo, ".i18n-work", "de", "segments", "a b.md.seg"), ["A", "Benutze ⟦1⟧ hier."]);
  assert.equal(quietly(() => build(spaced)), 0);

  const patch = batch(repo, { pages: ["page.md"], reset: true });
  quietly(() => prepare(patch));
  put(repo, `${DE}/page.md`, "# T\n\nZuerst einstellen.\n\nNoch ein Absatz.\n\n## Verwendung {#usage}\n\nNeuer Text.\n");
  assert.equal(quietly(() => build(patch)), 1);
  assert.match(workFile(repo, "defects.md"), /page\.md: \[inline-code\] inline code missing in the translation: ``setting` \(x2\)`/u);
}));

test("generated git commands work with a space in the repo and work folder paths", () => withFolder((root) => {
  const repo = join(root, "docs clone");
  mkdirSync(repo);
  syncedRepo(repo, { eol: "\r\n" });
  put(repo, `${DE}/page.md`, "# Titel\r\n\r\nErster Absatz ohne Code.\r\n\r\nNoch ein Absatz.\r\n\r\n## Verwendung {#usage}\r\n\r\nAlter Text.\r\n");
  commit(repo, "extra paragraph");
  const work = join(root, "work folder");
  const options = { ...batch(repo), work };
  quietly(() => prepare(options));
  const line = readFileSync(join(work, "de", "work.md"), "utf8").match(/English change to port: (.*)$/mu)[1];
  const run = spawnSync(line, { shell: true, encoding: "utf8" });
  assert.equal(run.status, 0, run.stderr);
  assert.match(run.stdout, /New usage text/u);
  put(repo, `${DE}/page.md`, "# Titel\r\n\r\nErster Absatz ohne Code.\r\n\r\nNoch ein Absatz.\r\n\r\n## Verwendung {#usage}\r\n\r\nNeuer Text, siehe `run()`.\r\n");
  quietly(() => build(options));
  for (const [, command] of readFileSync(join(work, "de", "verify.md"), "utf8").matchAll(/^  (?:English|Translated) change: (.*)$/gmu)) {
    const result = spawnSync(command, { shell: true, encoding: "utf8" });
    assert.ok(result.status === 0 || result.status === 1, `${command}: ${result.stderr}`);
    assert.match(result.stdout, /^diff --git/mu);
  }
}));

test("prepare within limits takes the changed pages first, then the new ones, as long as they fit", () => withFolder((repo) => {
  syncedRepo(repo);
  put(repo, "docs/second.md", "# Second\n\nOld second text.\n");
  put(repo, `${DE}/second.md`, "# Zweite\n\nAlter zweiter Text.\n");
  commit(repo, "second page");
  quietly(() => syncMark({ repo, locale: "de", pages: ["second.md"], commit: null, write: true }));
  put(repo, "docs/second.md", "# Second\n\nNew second text.\n");
  commit(repo, "second page changed");
  const out = [];
  const log = console.log;
  console.log = (line) => out.push(line);
  try {
    assert.equal(prepare(batch(repo, { staleOnly: false, maxPages: 1, maxSegments: 300 })), 0);
  } finally {
    console.log = log;
  }
  const state = JSON.parse(workFile(repo, "state.json"));
  assert.deepEqual(state.pages.map((p) => p.page), ["page.md"]);
  // new.md sorts before page.md, but a changed page goes first.
  assert.match(out.join("\n"), /not included: 2 over the limits/u);
  quietly(() => prepare(batch(repo, { staleOnly: false, reset: true, maxPages: 3, maxSegments: 300 })));
  assert.deepEqual(JSON.parse(workFile(repo, "state.json")).pages.map((p) => p.page).sort(), ["new.md", "page.md", "second.md"]);
  // Replacing a translation needs the writer: it stays out.
  quietly(() => prepare(batch(repo, { pages: ["page.md"], whole: true, reset: true, maxPages: 3, maxSegments: 300 })));
  assert.deepEqual(JSON.parse(workFile(repo, "state.json")).pages, []);
}));

test("prepare names the stage of each locale of an unfinished sync", () => withFolder((repo) => {
  syncedRepo(repo);
  const options = batch(repo);
  quietly(() => prepare(options));
  assert.throws(() => prepare(options), /unfinished sync[\s\S]*de: prepared, not built/u);
  translate(join(repo, ".i18n-work", "de", "segments", "page.md.seg"), ["Neuer Text, siehe ⟦1⟧."]);
  quietly(() => build(options));
  assert.throws(() => prepare(options), /de: built, not finished/u);
}));

test("sync mark drops the record of a translated page that was deleted or moved, and keeps an orphan's", () => withFolder((repo) => {
  syncedRepo(repo);
  put(repo, `${DE}/orphan.md`, "# Waise\n");
  const file = join(repo, DE, ".sync.json");
  const record = JSON.parse(readFileSync(file, "utf8"));
  record.pages["gone.md"] = null;
  record.pages["orphan.md"] = null;
  writeFileSync(file, JSON.stringify(record), "utf8");
  quietly(() => syncMark({ repo, locale: "de", pages: ["page.md"], commit: null, write: true }));
  assert.deepEqual(Object.keys(readRecord(repo, "de").pages), ["orphan.md", "page.md"]);
}));

// ---------------------------------------------------------------- the same results as the shared docs-i18n skill

const marker = (repo) => readFileSync(join(repo, DE, ".sync"), "utf8").trim();
const headOf = (repo) => execFileSync("git", ["-C", repo, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
const LONG = "\n\nThis text stays as it is.\n\nSo does this longer text of the page.\n";
const LONG_DE = "\n\nDieser Text bleibt, wie er ist.\n\nDieser längere Text der Seite auch.\n";

// A German translation of docs/old/a.md, synced; then English changes with `change`.
function movedRepo(repo, change, { synced = true } = {}) {
  git(repo, ["init", "-q"]);
  git(repo, ["config", "core.autocrlf", "false"]);
  put(repo, "docs/keep.md", "# Keep\n");
  put(repo, "docs/old/a.md", `# Title\n\nOld text.${LONG}`);
  put(repo, `${DE}/keep.md`, "# Behalten\n");
  put(repo, `${DE}/old/a.md`, `# Titel\n\nAlter Text.${LONG_DE}`);
  commit(repo, "first");
  quietly(() => syncMark({ repo, locale: "de", pages: synced ? ["keep.md", "old/a.md"] : ["keep.md"], commit: null, write: true }));
  commit(repo, "record");
  rmSync(join(repo, "docs/old"), { recursive: true });
  change();
  commit(repo, "change");
}

test("the translation of a renamed page moves and gets only the changed text", () => withFolder((repo) => {
  movedRepo(repo, () => put(repo, "docs/new/b.md", `# Title\n\nNew text.${LONG}`));
  // The writer may name the page by its old path.
  for (const pages of [["old/a.md"], []]) {
    quietly(() => prepare(batch(repo, { pages, reset: true })));
    const state = JSON.parse(workFile(repo, "state.json"));
    assert.deepEqual(state.pages.map((p) => [p.page, p.movedFrom, p.procedure, p.segments]), [["new/b.md", "old/a.md", "delta", 1]]);
  }
  const seg = join(repo, ".i18n-work", "de", "segments", "new/b.md.seg");
  translate(seg, [""]);
  assert.equal(quietly(() => build(batch(repo))), 1);
  // A failed build leaves the translation where it was.
  assert.match(readFileSync(join(repo, `${DE}/old/a.md`), "utf8"), /Alter Text/u);
  assert.ok(!existsSync(join(repo, `${DE}/new`)));
  writeFileSync(seg, formatSegments([{ index: 1, kind: "paragraph", text: "Neuer Text." }]), "utf8");
  assert.equal(quietly(() => build(batch(repo))), 0);
  assert.equal(quietly(() => build(batch(repo))), 0);
  assert.equal(readFileSync(join(repo, `${DE}/new/b.md`), "utf8"), `# Titel\n\nNeuer Text.${LONG_DE}`);
  assert.ok(!existsSync(join(repo, `${DE}/old`)));
  assert.equal(quietly(() => finish(batch(repo))), 0);
  assert.deepEqual(Object.keys(readRecord(repo, "de").pages), ["keep.md", "new/b.md"]);
  assert.deepEqual(pageStatuses(repo, "de").map((s) => s.status), ["synced", "synced"]);
}));

test("a page that was only renamed needs no translator; one with an unknown state is translated whole", () => {
  withFolder((repo) => {
    movedRepo(repo, () => put(repo, "docs/new/b.md", `# Title\n\nOld text.${LONG}`));
    quietly(() => prepare(batch(repo)));
    assert.equal(JSON.parse(workFile(repo, "state.json")).pages[0].procedure, "code");
    assert.equal(quietly(() => build(batch(repo))), 0);
    assert.equal(readFileSync(join(repo, `${DE}/new/b.md`), "utf8"), `# Titel\n\nAlter Text.${LONG_DE}`);
  });
  withFolder((repo) => {
    movedRepo(repo, () => put(repo, "docs/new/b.md", `# Title\n\nOld text.${LONG}`), { synced: false });
    quietly(() => prepare(batch(repo)));
    const [item] = JSON.parse(workFile(repo, "state.json")).pages;
    assert.deepEqual([item.page, item.movedFrom, item.procedure, item.segments], ["new/b.md", "old/a.md", "whole", 4]);
  });
});

test("a rename that changes only letter case keeps the translation", () => withFolder((repo) => {
  movedRepo(repo, () => {
    git(repo, ["config", "core.ignorecase", "false"]);
    put(repo, "docs/Old/A.md", `# Title\n\nNew text.${LONG}`);
  });
  quietly(() => prepare(batch(repo)));
  const [item] = JSON.parse(workFile(repo, "state.json")).pages;
  assert.deepEqual([item.page, item.movedFrom, item.procedure], ["Old/A.md", "old/a.md", "delta"]);
  translate(join(repo, ".i18n-work", "de", "segments", "Old/A.md.seg"), ["Neuer Text."]);
  assert.equal(quietly(() => build(batch(repo))), 0);
  assert.equal(quietly(() => build(batch(repo))), 0);
  assert.equal(readFileSync(join(repo, `${DE}/Old/A.md`), "utf8"), `# Titel\n\nNeuer Text.${LONG_DE}`);
  assert.equal(quietly(() => finish(batch(repo))), 0);
  assert.deepEqual(Object.keys(readRecord(repo, "de").pages), ["Old/A.md", "keep.md"]);
}));

test("the translation of a deleted page goes; a page that English never had stays", () => withFolder((repo) => {
  movedRepo(repo, () => {});
  put(repo, `${DE}/own.md`, "# Eigene Seite\n");
  commit(repo, "own page");
  quietly(() => prepare(batch(repo)));
  assert.deepEqual(JSON.parse(workFile(repo, "state.json")).pages.map((p) => [p.page, p.procedure]), [["old/a.md", "delete"]]);
  assert.ok(existsSync(join(repo, `${DE}/old/a.md`)));
  assert.equal(quietly(() => build(batch(repo))), 0);
  assert.equal(quietly(() => build(batch(repo))), 0);
  assert.equal(quietly(() => finish(batch(repo))), 0);
  assert.ok(!existsSync(join(repo, `${DE}/old`)));
  assert.ok(existsSync(join(repo, `${DE}/own.md`)));
  assert.deepEqual(Object.keys(readRecord(repo, "de").pages), ["keep.md"]);
}));

test("build keeps a renamed or deleted page that was edited after prepare", () => withFolder((repo) => {
  movedRepo(repo, () => {});
  quietly(() => prepare(batch(repo)));
  put(repo, `${DE}/old/a.md`, "# Titel\n\nEigene Änderung.\n");
  assert.throws(() => build(batch(repo)), /edited after prepare: old\/a\.md/u);
  assert.match(readFileSync(join(repo, `${DE}/old/a.md`), "utf8"), /Eigene/u);
}));

test("the .sync marker of docs-i18n is HEAD when nothing is missed, and older than every missed change", () => withFolder((repo) => {
  syncedRepo(repo);
  const changedOnly = () => execFileSync("git", ["-C", repo, "diff", "--name-only", marker(repo), "HEAD", "--", "docs"], { encoding: "utf8" }).trim().split("\n");
  const options = batch(repo);
  // page.md is synced, new.md (in the first commit, so no commit is older) has no translation.
  quietly(() => prepare(options));
  translate(join(repo, ".i18n-work", "de", "segments", "page.md.seg"), ["Neuer Text, siehe ⟦1⟧."]);
  quietly(() => build(options));
  quietly(() => finish(options));
  assert.ok(!existsSync(join(repo, DE, ".sync")));

  put(repo, `${DE}/new.md`, "# Neue Seite\n\nZuerst `init()` aufrufen.\n");
  quietly(() => syncMark({ repo, locale: "de", pages: ["new.md"], commit: null, write: true }));
  assert.equal(marker(repo), headOf(repo));
  commit(repo, "translations");

  // A commit that does not touch docs/ leaves the marker as it is.
  const kept = marker(repo);
  quietly(() => syncMark({ repo, locale: "de", pages: ["new.md"], commit: null, write: true }));
  assert.equal(marker(repo), kept);

  put(repo, "docs/new.md", "# New page\n\nCall `init()` before anything else.\n");
  commit(repo, "missed change");
  put(repo, "docs/page.md", "# Title\n\nFirst paragraph with `code()`.\n\n## Usage\n\nNewest text.\n");
  put(repo, "docs/third.md", "# Third\n");
  commit(repo, "ported change and a missed page");
  quietly(() => syncMark({ repo, locale: "de", pages: ["page.md"], commit: null, write: true }));
  assert.ok(["docs/new.md", "docs/third.md"].every((p) => changedOnly().includes(p)), changedOnly().join(", "));
}));

test("metaTitle and metaDescription are translated, other front matter is not", () => {
  const text = "---\ntitle: A page\nmetaTitle: \"Configuring the Grid | DHTMLX Gantt Docs\"\nmetaDescription: How to configure it\nslug: a-page\nkeywords: grid\n---\n\nText.\n";
  assert.deepEqual(extractSegments(text).map((e) => e.kind), ["title", "metaTitle", "metaDescription", "paragraph"]);
  const kinds = checkPage(decoded(text), decoded(text.replace("metaDescription: How to configure it", "metaDescription:").replace("A page", "Eine Seite")), "de").map((f) => f.kind);
  assert.ok(kinds.includes("front-matter"));
});
