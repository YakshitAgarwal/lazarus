/**
 * Database access for scans and their problem links.
 *
 * TODO: export these functions (all async, all parameterized SQL, all with typed return values):
 *
 *   createScan(repoUrl: string, repoFullName: string): Promise<string>
 *     Insert a row with status 'queued' and return the new uuid.
 *
 *   markRunning(scanId: string): Promise<void>
 *
 *   saveLinks(scanId: string, links: LinkRecord[]): Promise<void>
 *     Upsert problem links (ON CONFLICT (scan_id, id) DO UPDATE) so stage 4 and 5 can add fixes later.
 *     Insert in batches of 200 rows to keep statements small.
 *
 *   finishScan(scanId: string, counts: {
 *     filesScanned, totalLinks, ok, dead, blocked, unsure, resurrected }): Promise<void>
 *     Set status 'done', the counts and finished_at = now().
 *
 *   failScan(scanId: string, message: string): Promise<void>
 *     Set status 'failed', error and finished_at. Store a short human-readable message, never a stack trace.
 *
 *   getReport(scanId: string): Promise<Report | null>
 *     Join scans and links, map snake_case columns to the camelCase Report shape from types.ts
 *     (resolution_* columns become the nested `resolution` object), and return null if the id is unknown.
 *
 *   scanExists(scanId: string): Promise<boolean>
 *
 * Map rows to LinkRecord in one place so the API always returns exactly the shape the frontend expects.
 */

export {};
