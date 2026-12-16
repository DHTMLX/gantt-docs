// Inline protection: everything in a prose segment that a translator must not change is replaced by a
// numbered placeholder `⟦n⟧`. A link keeps its label as text between two placeholders, so the label
// can be translated and the target cannot be touched.
const OPEN = "⟦";
const CLOSE = "⟧";
export const PLACEHOLDER = /⟦(\d+)⟧/gu;

// Order matters: code spans first (they may contain anything), then constructs that contain others.
const RULES = [
  { kind: "code", pattern: /(`+)(?:(?!\1)[\s\S])*?[^`]\1(?!`)/gu },
  { kind: "comment", pattern: /<!--[\s\S]*?-->/gu },
  { kind: "emptylink", pattern: /\[\]\([^)\s]*\)/gu },
  { kind: "image", pattern: /!\[([^\]\n]*)\]\(([^)\s]*(?:\s+"[^"]*")?)\)/gu, pair: ["![", (m) => `](${m[2]})`] },
  { kind: "link", pattern: /\[([^\]\n]*)\]\(([^)\s]*(?:\s+"[^"]*")?)\)/gu, pair: ["[", (m) => `](${m[2]})`] },
  { kind: "autolink", pattern: /<https?:\/\/[^>\s]+>/gu },
  { kind: "tag", pattern: /<\/?[A-Za-z][^<>]*>/gu },
  { kind: "id", pattern: /\{#[^}\s]+\}/gu },
  { kind: "expression", pattern: /\{[^{}\n]*\}/gu },
  { kind: "notation", pattern: /@\w+\([^)\n]*\)/gu },
  // Sentence punctuation right after a URL is not part of it.
  { kind: "url", pattern: /https?:\/\/[^\s)\]>"'`]*[^\s)\]>"'`.,;:!?]/gu }
];

// Literal `⟦` and `⟧` in a page are not placeholders. `protect` hides them while the rules run, so
// they cannot be read as placeholder delimiters, and then protects each one that is left in the text
// as a placeholder of its own; inside a protected value they stay literal.
const HIDDEN_OPEN = "";
const HIDDEN_CLOSE = "";
const reveal = (value) => value.replace(//gu, OPEN).replace(//gu, CLOSE);

export function protect(text) {
  if (/[]/u.test(text)) throw new Error("the text contains U+E000 or U+E001, which protect uses internally");
  const tokens = [];
  const add = (value, role, kind) => {
    tokens.push({ id: tokens.length + 1, value: reveal(value), role, kind });
    return `${OPEN}${tokens.length}${CLOSE}`;
  };
  let out = text.replaceAll(OPEN, HIDDEN_OPEN).replaceAll(CLOSE, HIDDEN_CLOSE);
  for (const rule of RULES) {
    out = out.replace(rule.pattern, (...args) => {
      const match = args.slice(0, -2);
      const whole = match[0];
      if (whole.includes(OPEN) && rule.kind !== "link" && rule.kind !== "image") {
        // Already protected content inside: keep the construct whole only if it is not a pair.
        return whole;
      }
      if (!rule.pair) return add(whole, "atom", rule.kind);
      const [openValue, closeFor] = rule.pair;
      const open = add(openValue, "open", rule.kind);
      const close = add(closeFor(match), "close", rule.kind);
      tokens[tokens.length - 1].partner = tokens.length - 1;
      tokens[tokens.length - 2].partner = tokens.length;
      return `${open}${match[1]}${close}`;
    });
  }
  out = out.replace(/[]/gu, (hidden) => add(hidden, "atom", "bracket"));
  return { text: out, tokens };
}

// Puts the protected values back. Throws when a placeholder is missing, repeated or unknown, or when
// a link's closing part comes before its opening part.
export function restore(text, tokens) {
  const seen = new Map();
  const order = [];
  const problems = [];
  // Any `⟦...⟧` must be exactly a token number as written by `protect` (no leading zero, no spaces).
  for (const match of text.matchAll(/⟦([^⟦⟧]*)⟧/gu)) {
    if (!/^[1-9]\d*$/u.test(match[1])) {
      problems.push(`malformed placeholder ${match[0]}`);
      continue;
    }
    const id = Number(match[1]);
    seen.set(id, [...(seen.get(id) ?? []), match.index]);
    order.push(id);
  }
  for (const [id, positions] of seen) {
    if (id > tokens.length) problems.push(`unknown placeholder ${OPEN}${id}${CLOSE}`);
    else if (positions.length > 1) problems.push(`placeholder ${OPEN}${id}${CLOSE} appears ${positions.length} times`);
  }
  for (const token of tokens) {
    if (!seen.has(token.id)) problems.push(`placeholder ${OPEN}${token.id}${CLOSE} (${token.value}) is missing`);
  }
  // Link and image pairs must nest: each closing placeholder closes the last pair still open.
  if (problems.length === 0) {
    const open = [];
    for (const id of order) {
      const token = tokens[id - 1];
      if (token.role === "open") {
        if (token.kind === "link" && open.some((t) => t.kind === "link")) {
          problems.push(`link placeholders ${OPEN}${token.id}${CLOSE}...${OPEN}${token.partner}${CLOSE} are inside another link`);
          break;
        }
        open.push(token);
      }
      else if (token.role === "close") {
        const last = open.pop();
        if (!last || last.partner !== token.id) {
          problems.push(`link placeholders ${OPEN}${token.partner}${CLOSE}...${OPEN}${token.id}${CLOSE} are in the wrong order or cross another pair`);
          break;
        }
      }
    }
  }
  if (problems.length > 0) throw new Error(problems.join("; "));
  return text.replace(PLACEHOLDER, (_, id) => tokens[Number(id) - 1].value);
}

// True when the protected text still has words to translate.
export function hasProse(protectedText) {
  return /\p{L}/u.test(protectedText.replace(PLACEHOLDER, ""));
}

// Inline facts of a text, for the checker: code spans and link or image targets.
export function inlineFacts(text) {
  const { tokens } = protect(text);
  return {
    code: tokens.filter((t) => t.kind === "code").map((t) => t.value),
    targets: tokens
      .filter((t) => (t.kind === "link" || t.kind === "image") && t.role === "close")
      .map((t) => t.value.slice(2, -1).replace(/\s+"[^"]*"$/u, ""))
      .concat(tokens.filter((t) => t.kind === "emptylink").map((t) => t.value.slice(3, -1))),
    urls: tokens.filter((t) => t.kind === "url" || t.kind === "autolink").map((t) => t.value.replace(/^<|>$/gu, ""))
  };
}
