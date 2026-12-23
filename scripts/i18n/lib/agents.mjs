import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Claude subagent files carry the skill's fixed briefs in their body: the brief, the translation
// rules, then the terminology. Every translator (and every verifier) then starts with the same system prompt, which
// the prompt cache serves after the first one. The reference files stay the source, for Codex and for
// editing; this check keeps the agent files equal to them.
const SKILL = ".agents/skills/sync-translations/references";
export const AGENTS = [
  { name: "i18n-translator", brief: "translator-brief.md" },
  { name: "i18n-verifier", brief: "verifier-brief.md" }
];

const lf = (text) => text.replace(/\r\n/gu, "\n");

export function expectedBody(repo, brief) {
  const read = (name) => lf(readFileSync(join(repo, SKILL, name), "utf8")).trim();
  return `\n${read(brief)}\n\n${read("translation-rules.md")}\n\n${read("terminology.md")}\n`;
}

function split(text) {
  const m = /^(---\n[\s\S]*?\n---\n)([\s\S]*)$/u.exec(lf(text));
  if (!m) return null;
  return { frontMatter: m[1], body: m[2] };
}

// Returns one line per agent file: "ok", "differs" or a problem; with `write`, replaces the body of
// each agent file that differs and keeps its front matter.
export function checkAgents(repo, { write = false } = {}) {
  return AGENTS.map(({ name, brief }) => {
    const file = join(repo, ".claude", "agents", `${name}.md`);
    if (!existsSync(file)) return { name, state: "missing" };
    const parts = split(readFileSync(file, "utf8"));
    if (!parts) return { name, state: "no front matter" };
    const body = expectedBody(repo, brief);
    if (parts.body === body) return { name, state: "ok" };
    if (write) writeFileSync(file, parts.frontMatter + body, "utf8");
    return { name, state: write ? "written" : "differs" };
  });
}
