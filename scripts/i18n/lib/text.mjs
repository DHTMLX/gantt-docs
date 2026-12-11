import { readFileSync, writeFileSync } from "node:fs";

// A page as the scripts see it: LF-only text, plus what is needed to write it back unchanged.
// `eol` is the page's line ending; `mixed` is true when the page uses both CRLF and bare LF.
export function decodePage(raw) {
  const bom = raw.charCodeAt(0) === 0xfeff;
  const body = bom ? raw.slice(1) : raw;
  const crlf = (body.match(/\r\n/gu) ?? []).length;
  const lf = (body.match(/\n/gu) ?? []).length;
  return {
    text: body.replace(/\r\n/gu, "\n"),
    eol: crlf > 0 ? "\r\n" : "\n",
    bom,
    mixed: crlf > 0 && crlf !== lf
  };
}

export function encodePage(text, eol) {
  if (eol !== "\n" && eol !== "\r\n") throw new Error(`unsupported line ending: ${JSON.stringify(eol)}`);
  return eol === "\n" ? text : text.replace(/\n/gu, eol);
}

export function readPage(file) {
  return decodePage(readFileSync(file, "utf8"));
}

// Always UTF-8 without BOM.
export function writePage(file, text, eol) {
  writeFileSync(file, encodePage(text, eol), "utf8");
}
