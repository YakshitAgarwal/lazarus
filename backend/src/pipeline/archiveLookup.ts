/**
 * Stage 4: look for a saved copy of each dead web page in the Internet Archive (Wayback Machine).
 *
 * TODO: export `lookUpArchives(links: LinkRecord[], signal: AbortSignal): Promise<LinkRecord[]>`
 * Return the same links with `resolution` filled in where a snapshot exists. Only process links where
 * status is "dead" and kind is "external"; leave everything else untouched.
 *
 *  - Endpoint (free, no key): GET https://archive.org/wayback/available?url={encodeURIComponent(url)}
 *    Response: { archived_snapshots: { closest: { available: true, url, timestamp, status } } }
 *  - Use the snapshot only when `available` is true and `status` is "200" (or starts with "2").
 *  - Ask for a snapshot close to the date the link was probably added if you can (optional): add &timestamp=YYYYMMDD.
 *  - Convert the "http://web.archive.org/..." result to https.
 *  - Fill resolution:
 *      { type: "wayback", url: snapshotUrl, verified: true, confidence: null,
 *        note: "Snapshot from {formatted date}." }
 *    (the Wayback Machine already confirmed the snapshot exists, so verified is true)
 *  - Be polite: at most 3 requests at the same time, 10 second timeout, and one retry on network error or 5xx.
 *    If the service answers 429 or keeps failing, stop and return what you have so the pipeline can continue;
 *    the orchestrator will mark the stage with "Wayback Machine did not answer".
 *  - Do not look up the same URL twice in one scan.
 *
 * Tests: a mocked fetch for "available", "not archived" (empty archived_snapshots) and a timeout.
 */

export {};
