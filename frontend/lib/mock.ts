import type { LinkRecord, Report, Resolution, ScanEvent, ScanSummary } from "./types";

/** Visit /scan/demo to run this simulated scan without a backend. */
export const DEMO_ID = "demo";

const DEMO_REPO = "demo/awesome-resources";
const DEMO_FILES = 38;
const DEMO_TOTAL_LINKS = 412;

const NO_FIX: Resolution = { type: "none", url: null, verified: false, confidence: null, note: null };

const saved = (url: string): Resolution => ({
  type: "wayback",
  url,
  verified: true,
  confidence: null,
  note: "Closest snapshot taken before the page disappeared.",
});

const suggested = (url: string, confidence: number, note: string): Resolution => ({
  type: "ai",
  url,
  verified: true,
  confidence,
  note,
});

function link(
  n: number,
  file: string,
  line: number,
  text: string,
  url: string,
  kind: LinkRecord["kind"],
  status: LinkRecord["status"],
  httpCode: number | null,
  reason: string,
  resolution: Resolution,
): LinkRecord {
  return { id: `demo-${n}`, file, line, text, url, kind, status, httpCode, reason, resolution };
}

export const DEMO_PROBLEMS: readonly LinkRecord[] = [
  link(1, "README.md", 42, "Intro to widgets", "https://blog.example.com/2019/intro-to-widgets", "external", "dead", 404,
    "Page not found", saved("https://web.archive.org/web/2020/https://blog.example.com/2019/intro-to-widgets")),
  link(2, "README.md", 57, "setup guide", "http://old-docs.acme.dev/v1/setup", "external", "dead", null,
    "The domain no longer resolves", suggested("https://docs.acme.dev/v2/setup", 0.86, "The v2 docs cover the same setup steps.")),
  link(3, "README.md", 12, "installation", "#installation-steps", "anchor", "dead", null,
    "No heading with this anchor in README.md", suggested("#installation", 0.91, "Closest heading in the same file.")),
  link(4, "README.md", 88, "authentication", "./docs/api/authentication.md", "relative", "dead", null,
    "File not found in the repository", suggested("./docs/api/auth.md", 0.94, "Closest file name in the repository.")),
  link(5, "README.md", 101, "launch post", "https://acme.dev/blog/launch-2021", "external", "dead", 404,
    "Page not found", suggested("https://acme.dev/blog/launch", 0.62, "Same site, matching title. Check the content before using it.")),
  link(6, "docs/getting-started.md", 18, "example gist", "https://gist.github.com/someone/3f2a1b", "external", "dead", 410,
    "Page was removed", saved("https://web.archive.org/web/2021/https://gist.github.com/someone/3f2a1b")),
  link(7, "docs/getting-started.md", 73, "announcement", "https://twitter.com/acme/status/1234567890", "external", "dead", 404,
    "Post not found", NO_FIX),
  link(8, "docs/api/auth.md", 5, "legacy SDK", "https://github.com/acme/legacy-sdk", "external", "dead", 404,
    "Repository not found", saved("https://web.archive.org/web/2022/https://github.com/acme/legacy-sdk")),
  link(9, "docs/guides/deploy.md", 9, "why we built this", "https://medium.com/@acme/why-we-built-this", "external", "blocked", 403,
    "The site blocked the automated check", NO_FIX),
  link(10, "docs/guides/deploy.md", 31, "whitepaper", "https://slow.example.org/whitepaper.pdf", "external", "unsure", null,
    "No answer after 10 seconds", NO_FIX),
  link(11, "docs/guides/deploy.md", 64, "status page", "https://status.acme.dev", "external", "unsure", 503,
    "Server error, possibly temporary", NO_FIX),
  link(12, "CONTRIBUTING.md", 22, "demo pen", "https://codepen.io/acme/pen/abcdef", "external", "dead", 404,
    "Page not found", saved("https://web.archive.org/web/2021/https://codepen.io/acme/pen/abcdef")),
  link(13, "CONTRIBUTING.md", 40, "company page", "https://www.linkedin.com/company/acme", "external", "blocked", 429,
    "The site is rate limiting automated checks", NO_FIX),
  link(14, "CONTRIBUTING.md", 55, "style guide", "https://expired.example.net/style", "external", "dead", null,
    "The security certificate expired", NO_FIX),
];

function withoutFix(item: LinkRecord): LinkRecord {
  return { ...item, resolution: NO_FIX };
}

export function getMockReport(): Report {
  const dead = DEMO_PROBLEMS.filter((item) => item.status === "dead");
  const blocked = DEMO_PROBLEMS.filter((item) => item.status === "blocked").length;
  const unsure = DEMO_PROBLEMS.filter((item) => item.status === "unsure").length;
  const scan: ScanSummary = {
    id: DEMO_ID,
    repoUrl: `https://github.com/${DEMO_REPO}`,
    repoFullName: DEMO_REPO,
    status: "done",
    filesScanned: DEMO_FILES,
    totalLinks: DEMO_TOTAL_LINKS,
    ok: DEMO_TOTAL_LINKS - DEMO_PROBLEMS.length,
    dead: dead.length,
    blocked,
    unsure,
    resurrected: dead.filter((item) => item.resolution.type !== "none").length,
    createdAt: new Date(Date.now() - 60_000).toISOString(),
    finishedAt: new Date().toISOString(),
    error: null,
  };
  return { scan, problems: DEMO_PROBLEMS.slice() };
}

/**
 * Plays a scripted scan through `emit`, shaped like the real SSE stream.
 * Returns a function that cancels every pending timer.
 */
export function startMockStream(emit: (event: ScanEvent) => void): () => void {
  const timers = new Set<ReturnType<typeof setTimeout>>();
  let stopped = false;
  let cursor = 0;

  const after = (delay: number, run: () => void): void => {
    cursor += delay;
    const timer = setTimeout(() => {
      timers.delete(timer);
      if (!stopped) run();
    }, cursor);
    timers.add(timer);
  };

  const progress = (linksChecked: number, linksFound: number): ScanEvent => ({
    type: "progress",
    filesScanned: DEMO_FILES,
    linksFound,
    linksChecked,
  });

  after(0, () => emit({ type: "meta", repoFullName: DEMO_REPO }));
  after(250, () => emit({ type: "stage", stage: "fetch", status: "running", detail: "Listing files in the repository" }));
  after(1100, () => {
    emit(progress(0, 0));
    emit({ type: "stage", stage: "fetch", status: "done", detail: `${DEMO_FILES} markdown files read` });
    emit({ type: "stage", stage: "extract", status: "running", detail: "Reading links from each file" });
  });
  after(1000, () => {
    emit(progress(0, DEMO_TOTAL_LINKS));
    emit({ type: "stage", stage: "extract", status: "done", detail: `${DEMO_TOTAL_LINKS} links found` });
    emit({ type: "stage", stage: "check", status: "running", detail: "Requesting web addresses" });
  });

  const ticks = 16;
  for (let tick = 1; tick <= ticks; tick += 1) {
    const problem = DEMO_PROBLEMS[tick - 1];
    after(300, () => {
      emit(progress(Math.round((DEMO_TOTAL_LINKS * tick) / ticks), DEMO_TOTAL_LINKS));
      if (problem) emit({ type: "finding", link: withoutFix(problem) });
    });
  }

  after(400, () => {
    emit({ type: "stage", stage: "check", status: "done", detail: `${DEMO_PROBLEMS.length} problems found` });
    emit({ type: "stage", stage: "archive", status: "running", detail: "Asking the Wayback Machine" });
  });
  const savedCopies = DEMO_PROBLEMS.filter((item) => item.resolution.type === "wayback");
  for (const item of savedCopies) after(380, () => emit({ type: "finding", link: item }));
  after(400, () => {
    emit({ type: "stage", stage: "archive", status: "done", detail: `${savedCopies.length} saved copies found` });
    emit({ type: "stage", stage: "suggest", status: "running", detail: "Checking each suggestion loads" });
  });
  const suggestions = DEMO_PROBLEMS.filter((item) => item.resolution.type === "ai");
  for (const item of suggestions) after(450, () => emit({ type: "finding", link: item }));
  after(400, () => {
    emit({ type: "stage", stage: "suggest", status: "done", detail: `${suggestions.length} replacements confirmed` });
    emit({ type: "stage", stage: "report", status: "running", detail: "Collecting results" });
  });
  after(900, () => {
    emit({ type: "stage", stage: "report", status: "done", detail: "Report ready" });
    emit({ type: "done", scanId: DEMO_ID });
  });

  return () => {
    stopped = true;
    timers.forEach((timer) => clearTimeout(timer));
    timers.clear();
  };
}
