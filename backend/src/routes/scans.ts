/**
 * HTTP routes mounted at /api/scans.
 *
 * TODO: export an Express Router with three routes.
 *
 *  POST /api/scans
 *    - Body: { repoUrl: string }. Validate it: must be a string, at most 200 characters, and match
 *      https://github.com/{owner}/{repo} (same rules as parseRepoInput in frontend/lib/format.ts).
 *    - Invalid input: respond 400 with { error: "<sentence a person can act on>" }.
 *    - Check the repository exists and is public with one GitHub API call; 404 -> respond 404 with
 *      { error: "That repository was not found, or it is private." }.
 *    - Create a scan row (status "queued") through ../db/scansRepo.js, respond 202 with { id }.
 *    - Start the pipeline WITHOUT awaiting it: `void runScan(id, repoRef, emit)` from ../pipeline/runScan.js,
 *      and catch any rejection so the process never crashes (publish an "error" event and mark the scan failed).
 *    - Rate limit: at most 5 new scans per IP per hour (a Map of timestamps is enough). Respond 429 with
 *      a clear message and a Retry-After header.
 *
 *  GET /api/scans/:id
 *    - Respond with the Report shape { scan, problems } from the database.
 *    - Unknown id -> 404 { error: "..." }. A scan that is not finished yet -> 409 { error: "The scan is still running." }.
 *
 *  GET /api/scans/:id/events
 *    - Hand the response to events.subscribe(id, res). Unknown id -> 404 with a JSON error (before any SSE headers).
 *
 * Use UUIDs (crypto.randomUUID) for scan ids and validate the :id parameter's format before touching the database.
 */

export {};
