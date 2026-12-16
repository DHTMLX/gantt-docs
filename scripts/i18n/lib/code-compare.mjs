// Code blocks are compared without comments and blank lines, because existing translations translate
// code comments. Comment syntax depends on the block's language.
const HASH_COMMENT_LANGUAGES = new Set(["py", "python", "sh", "bash", "shell", "zsh", "console", "yaml", "yml", "rb", "ruby", "ini", "toml", "properties", "dockerfile", "npmrc", "conf", "nginx", "powershell", "ps1", "r", "perl", "makefile"]);
const PLAIN_LANGUAGES = new Set(["", "text", "txt", "plain", "plaintext"]);
const SQL_LANGUAGES =new Set(["sql", "mysql", "pgsql", "postgresql"]);

export function language(info) {
  return (info.match(/^[\w+#-]*/u)?.[0] ?? "").toLowerCase();
}

export function normalizeCode(lines, info) {
  const lang = language(info);
  let text = lines.join("\n").replace(/<!--[\s\S]*?-->/gu, "").replace(/\/\*[\s\S]*?\*\//gu, "");
  text = text.replace(/(^|[^:"'\w\\])\/\/.*$/gmu, "$1");
  if (HASH_COMMENT_LANGUAGES.has(lang)) text = text.replace(/(^|\s)#(?![!{]).*$/gmu, "$1");
  // A block without a language (a directory tree, a sample listing) can carry `# note` comments
  // after its content; a `#` at the start of a line stays text there.
  else if (PLAIN_LANGUAGES.has(lang)) text = text.replace(/([ \t])#(?![!{]).*$/gmu, "$1");
  if (SQL_LANGUAGES.has(lang)) text = text.replace(/(^|\s)--.*$/gmu, "$1");
  return text.split("\n").map((l) => l.trim()).filter((l) => l !== "");
}

// First difference between two normalized line lists, or null. Whitespace inside a line is ignored.
// `literals: true` also ignores the contents of string literals.
export function firstDifference(a, b, { literals = false } = {}) {
  const key = (line) => {
    const bare = literals ? line.replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`/gu, "''") : line;
    return bare.replace(/\s+/gu, "");
  };
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i += 1) {
    if (a[i] === undefined || b[i] === undefined || key(a[i]) !== key(b[i])) {
      return { line: i, english: a[i] ?? "(end of block)", translated: b[i] ?? "(end of block)" };
    }
  }
  return null;
}
