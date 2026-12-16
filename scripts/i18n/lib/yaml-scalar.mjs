// The one-line YAML scalars the docs front matter uses: plain, "double-quoted" or 'single-quoted'.
export function parseScalar(raw) {
  const value = raw.trim();
  if (value.startsWith('"') && value.endsWith('"') && value.length >= 2) {
    return { text: value.slice(1, -1).replace(/\\(["\\])/gu, "$1"), style: '"' };
  }
  if (value.startsWith("'") && value.endsWith("'") && value.length >= 2) {
    return { text: value.slice(1, -1).replace(/''/gu, "'"), style: "'" };
  }
  return { text: value, style: "" };
}

// Writes `text` in the requested style when that style can hold it, else double-quoted.
export function formatScalar(text, style) {
  if (style === "" && isSafePlain(text)) return text;
  if (style === "'" ) return `'${text.replace(/'/gu, "''")}'`;
  return `"${text.replace(/\\/gu, "\\\\").replace(/"/gu, '\\"')}"`;
}

function isSafePlain(text) {
  return text.length > 0
    && !/^[\s!&*?|>'"%@`#,[\]{}-]/u.test(text)
    && !/:\s|\s#|:$/u.test(text)
    && text === text.trim();
}
