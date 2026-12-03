/**
 * Cache of web-address check results shared between scans.
 *
 * TODO: export:
 *
 *   getCached(urls: string[]): Promise<Map<string, CheckResult>>
 *     One query: SELECT ... WHERE url = ANY($1) AND checked_at > now() - make_interval(hours => $2).
 *     Return only fresh rows.
 *
 *   putCached(results: Map<string, CheckResult>): Promise<void>
 *     Upsert in batches. Do NOT cache "unsure" results (timeouts, 5xx) because they are often temporary.
 *     Cache "blocked" for a shorter time than "ok" and "dead", or skip it, since bot blocking can change.
 *
 * CheckResult is { status, httpCode, reason } from the link checker.
 */

export {};
