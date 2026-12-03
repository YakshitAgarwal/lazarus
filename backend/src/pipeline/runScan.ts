/**
 * The pipeline orchestrator. Runs the six stages in order for one scan and reports progress.
 * The stage ids and wording must match frontend/lib/stages.ts.
 *
 * TODO: export `runScan(scanId: string, repo: RepoRef, emit: (event: ScanEvent) => void): Promise<void>`
 *
 * Steps:
 *  1. markRunning(scanId). emit({ type: "meta", repoFullName }).
 *  2. Stage "fetch":     emit stage running -> call fetchMarkdownFiles() -> emit stage done with detail
 *                        "38 markdown files read" -> emit a progress event.
 *  3. Stage "extract":   extractLinks(files) -> emit stage done with detail "412 links found" and progress.
 *  4. Stage "check":     checkLinks(rawLinks, files, onProgress). The callback fires as links finish; emit a
 *                        "progress" event (throttle to one per 200 ms) and, for every link whose status is not "ok",
 *                        a "finding" event with resolution { type: "none", ... } so the live feed fills up.
 *  5. Stage "archive":   lookUpArchives(deadLinks) -> emit a "finding" again for each link that now has a
 *                        saved copy (same id, so the UI replaces the old row).
 *  6. Stage "suggest":   suggestReplacements(stillDeadLinks, files). If config.llmApiKey is null, emit the stage
 *                        as "done" with detail "Skipped: no API key" and move on.
 *  7. Stage "report":    buildReport(...) -> saveLinks + finishScan -> emit stage done.
 *  8. emit({ type: "done", scanId }).
 *
 * Error handling:
 *  - Wrap each stage in try/catch. On failure emit the stage as "error" with a short detail, call failScan,
 *    emit { type: "error", message } and return. Do not rethrow.
 *  - A failure in stage 4 (archive) or 5 (suggest) should NOT fail the scan; mark that stage "error" with a
 *    detail like "Wayback Machine did not answer" and continue, since the report is still useful.
 *  - Give the whole scan a time limit (for example 5 minutes) with an AbortController passed to every stage.
 *
 * Keep this file thin: it only sequences stages, counts results and emits events. The work lives in the
 * stage files next to it.
 */

export {};
