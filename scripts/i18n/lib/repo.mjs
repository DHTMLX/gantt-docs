import { existsSync, readdirSync, statSync } from "node:fs";
import { join, posix, sep } from "node:path";

// Layout of a Docusaurus docs repo: English pages in `docs/`, a locale's pages in
// `i18n/<locale>/docusaurus-plugin-content-docs/current/` with the same relative paths.
export function englishRoot(repo) {
  return join(repo, "docs");
}

export function localeRoot(repo, locale) {
  return join(repo, "i18n", locale, "docusaurus-plugin-content-docs", "current");
}

export function rootFor(repo, locale) {
  return locale === "en" ? englishRoot(repo) : localeRoot(repo, locale);
}

export function locales(repo) {
  const dir = join(repo, "i18n");
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((l) => l !== "en" && existsSync(localeRoot(repo, l))).sort();
}

export function requireRepo(repo) {
  if (!existsSync(englishRoot(repo)) || !statSync(englishRoot(repo)).isDirectory()) {
    throw new Error(`${repo} is not a docs repo: it has no docs/ folder`);
  }
}

export function requireLocale(repo, locale) {
  if (!locales(repo).includes(locale)) throw new Error(`unknown locale ${locale}; the repo has ${locales(repo).join(", ")}`);
}

// Relative page paths (posix) under a root, `.md` and `.mdx`.
export function listPages(root) {
  if (!existsSync(root)) return [];
  const out = [];
  const walk = (dir, rel) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = rel ? `${rel}/${entry.name}` : entry.name;
      if (entry.isDirectory()) walk(join(dir, entry.name), path);
      else if (/\.mdx?$/u.test(entry.name)) out.push(path);
    }
  };
  walk(root, "");
  return out.sort();
}

export function toPosix(path) {
  return path.split(sep).join("/");
}

// The page a link points to, as a relative page path, or null when it is not a docs page link.
// `.md` links resolve like Docusaurus: relative to the linking page first, then to the docs root.
// Site paths (`/guides/x/`) resolve to `guides/x.md` or `guides/x/index.md`.
export function resolveLink(fromPage, url, exists) {
  if (/^[a-z]+:/iu.test(url) || url.startsWith("#")) return null;
  const path = url.replace(/[?#].*$/u, "");
  if (path === "") return null;
  if (/\.mdx?$/u.test(path)) {
    if (path.startsWith("/")) return posix.normalize(path.slice(1));
    const relative = posix.normalize(posix.join(posix.dirname(fromPage), path));
    if (exists(relative)) return relative;
    return posix.normalize(path);
  }
  if (path.startsWith("/")) {
    const bare = path.replace(/^\/+|\/+$/gu, "");
    for (const candidate of [`${bare}.md`, `${bare}.mdx`, `${bare}/index.md`, `${bare}/index.mdx`]) {
      if (exists(candidate)) return candidate;
    }
  }
  return null;
}
