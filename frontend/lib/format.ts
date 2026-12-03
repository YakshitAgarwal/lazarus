import type { LinkRecord } from "./types";

export type ParsedRepo =
  | { ok: true; owner: string; repo: string; url: string }
  | { ok: false; error: string };

const OWNER_PATTERN = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/;
const REPO_PATTERN = /^[A-Za-z0-9._-]{1,100}$/;
const GITHUB_PREFIX = /^(?:https?:\/\/)?(?:www\.)?github\.com\//i;

/** Accepts "owner/repo" or a github.com URL (extra path, query and ".git" are ignored). */
export function parseRepoInput(input: string): ParsedRepo {
  const trimmed = input.trim();
  if (trimmed === "") {
    return { ok: false, error: "Enter a GitHub repository, for example owner/repo." };
  }

  const path = trimmed.replace(GITHUB_PREFIX, "");
  const firstSegment = path.split("/")[0] ?? "";
  if (/^https?:/i.test(path) || firstSegment.includes(".")) {
    return { ok: false, error: "Only github.com repositories are supported." };
  }

  const clean = path.split(/[?#]/)[0] ?? "";
  const [owner = "", rawRepo = ""] = clean.split("/");
  const repo = rawRepo.replace(/\.git$/i, "");

  if (!OWNER_PATTERN.test(owner) || !REPO_PATTERN.test(repo) || repo === "." || repo === "..") {
    return { ok: false, error: "That does not look like owner/repo. Check the spelling and try again." };
  }
  return { ok: true, owner, repo, url: `https://github.com/${owner}/${repo}` };
}

/** Only http(s) addresses may become clickable links. Blocks javascript: and data: URLs from scanned files. */
export function safeHref(url: string): string | undefined {
  return /^https?:\/\//i.test(url) ? url : undefined;
}

export function isRisen(link: LinkRecord): boolean {
  return link.status === "dead" && link.resolution.type !== "none" && link.resolution.url !== null;
}

/** Short text for the arch-shaped marker beside each row. */
export function markerText(link: LinkRecord): string {
  if (link.httpCode !== null) return String(link.httpCode);
  if (link.kind === "relative") return "file";
  if (link.kind === "anchor") return "#";
  return link.status === "unsure" ? "?" : "dns";
}

export function plural(count: number, one: string, many: string): string {
  return count === 1 ? one : many;
}

export function formatNumber(value: number): string {
  return value.toLocaleString("en-US");
}

/** Markdown checklist of every dead link that has a fix. */
export function buildFixList(links: readonly LinkRecord[]): string {
  const lines = links.filter(isRisen).map((link) => {
    const how = link.resolution.type === "wayback" ? "saved copy" : "suggested";
    return `- [ ] \`${link.file}:${link.line}\` ${link.url} -> ${link.resolution.url ?? ""} (${how})`;
  });
  if (lines.length === 0) return "No dead links with a fix.\n";
  return ["# Link fixes", "", ...lines, ""].join("\n");
}
