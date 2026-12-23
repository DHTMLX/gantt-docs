import { execFileSync } from "node:child_process";

export function git(repo, args) {
  return execFileSync("git", ["-C", repo, ...args], { encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "pipe"] });
}

// File contents at a commit, or null when the file does not exist there.
export function showFile(repo, commit, path) {
  try {
    return git(repo, ["show", `${commit}:${path}`]);
  } catch {
    return null;
  }
}

export function resolveCommit(repo, commit) {
  return git(repo, ["rev-parse", "--verify", `${commit}^{commit}`]).trim();
}

// Commits (no merges) that touched each path under `prefix`, newest first: path -> [{ sha, time }].
// Paths are relative to `prefix`. One `git log` for the whole folder.
export function historyByPath(repo, prefix, { until = "HEAD" } = {}) {
  const out = git(repo, ["log", until, "--no-merges", "--format=%x01%H %ct", "--name-only", "--", prefix]);
  const map = new Map();
  let current = null;
  for (const line of out.split("\n")) {
    if (line.startsWith("\u0001")) {
      const [sha, time] = line.slice(1).split(" ");
      current = { sha, time: Number(time) };
      continue;
    }
    if (!current || !line.startsWith(`${prefix}/`)) continue;
    const rel = line.slice(prefix.length + 1);
    if (!map.has(rel)) map.set(rel, []);
    map.get(rel).push(current);
  }
  return map;
}

// Renames under `prefix` in the history, as git detects them: old path -> newest path it was renamed
// to. Paths are relative to `prefix`.
export function renamesUnder(repo, prefix) {
  const out = git(repo, ["-c", "core.quotepath=off", "log", "--no-merges", "-M", "--diff-filter=R", "--format=", "--name-status", "--", prefix]);
  const map = new Map();
  for (const line of out.split("\n")) {
    const [status, from, to] = line.split("\t");
    if (!status.startsWith("R") || !to) continue;
    const old = from.slice(prefix.length + 1);
    if (!map.has(old)) map.set(old, to.slice(prefix.length + 1));
  }
  return map;
}

// Commits (no merges) after `commit` up to HEAD that touched `path`, newest first.
export function commitsSince(repo, commit, path) {
  const out = git(repo, ["log", "--no-merges", "--format=%H %cs %s", `${commit}..HEAD`, "--", path]).trim();
  return out === "" ? [] : out.split("\n");
}
