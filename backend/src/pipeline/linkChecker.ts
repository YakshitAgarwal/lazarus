/**
 * Stage 3: decide whether each link works.
 *
 * TODO: export
 *   `checkLinks(links: RawLink[], context: { files: MarkdownFile[]; allPaths: Set<string> },
 *               onResult: (link: LinkRecord, checked: number) => void, signal: AbortSignal): Promise<LinkRecord[]>`
 *
 * Every result is a LinkRecord with status "ok" | "dead" | "blocked" | "unsure", an httpCode (or null) and a
 * `reason` that is one plain sentence a person can read (for example "Page not found").
 * Start each record with resolution { type: "none", url: null, verified: false, confidence: null, note: null }.
 *
 * A. Anchors (kind "anchor", for example "#installation")
 *    - Look up the slug in buildAnchorIndex for the same file. Missing -> status "dead",
 *      reason "No heading with this anchor in {file}".
 *
 * B. Relative paths (for example "./docs/api.md", "../README.md#usage", "/docs/x.md")
 *    - Split off any #fragment first. Resolve the path against the file's folder (POSIX rules, "/" means repo root).
 *    - Look it up in allPaths (also accept a folder if any path starts with "{folder}/"). Missing -> "dead",
 *      reason "File not found in the repository".
 *    - If a fragment exists and the target is markdown, also verify the fragment against the anchor index.
 *    - No network needed for A and B, so do them first and report them immediately.
 *
 * C. External web addresses (http and https)
 *    1. Remove duplicate URLs; check each unique URL once and copy the result to every link that uses it.
 *    2. Ask the cache first (db/urlCache.getCached) and skip fresh hits.
 *    3. Use mapWithLimits (concurrency from config, per-host limit from config).
 *    4. For each URL: send HEAD with an AbortSignal timeout (config.limits.requestTimeoutMs), redirect: "follow",
 *       a normal browser-like User-Agent. If HEAD returns 405, 403, 400 or 501, retry once with GET.
 *    5. Classify:
 *         2xx, 3xx that ends in 2xx          -> "ok"
 *         404, 410                           -> "dead"  (reason "Page not found" / "Page was removed")
 *         DNS failure (ENOTFOUND)            -> "dead"  (reason "The domain no longer resolves")
 *         certificate errors                 -> "dead"  (reason "The security certificate is invalid or expired")
 *         401, 403, 429, 999 (LinkedIn)      -> "blocked" (reason "The site blocked the automated check")
 *         timeout, 5xx, connection reset     -> "unsure" (reason "No answer in time" / "Server error, possibly temporary")
 *       Retry "unsure" results once after about a second before giving up.
 *    6. Soft 404: if a GET returns 200 but the final URL redirected to the site's home page, or the body title
 *       contains "not found" / "404", mark it "dead" with reason "The page says it was not found".
 *    7. Read at most the first 64 KB of a GET body; never download full pages or files.
 *    8. Safety (important, URLs come from untrusted repositories):
 *         - Only request http: and https:.
 *         - Refuse to request private or local addresses (localhost, 127.0.0.0/8, 10/8, 172.16/12, 192.168/16,
 *           169.254/16, ::1, fc00::/7). Resolve the hostname first with node:dns and check the IP.
 *           Mark such links "unsure" with reason "Skipped: points to a private address".
 *         - Limit redirects (max 5) and re-check the private-address rule on every hop.
 *    9. Store results with db/urlCache.putCached when finished.
 *
 * Call onResult(link, checkedSoFar) as each link finishes so the pipeline can stream progress.
 * Never let one failing request throw out of this function.
 *
 * Tests (node:test): anchors, relative path resolution with "../", a mocked fetch for each status class.
 */

export {};
