/**
 * Stage 6: turn the checked links into the saved report.
 *
 * TODO: export `buildReport(input: { scanId: string; repo: RepoRef; filesScanned: number;
 *                                    links: LinkRecord[]; createdAt: Date }): Report`
 *
 *  - Count: totalLinks (all links), ok, dead, blocked, unsure.
 *  - resurrected = dead links whose resolution.type is not "none" and resolution.url is not null.
 *  - problems = every link whose status is not "ok", sorted by file name, then line number.
 *  - Fill ScanSummary exactly as defined in types.ts (repoUrl, repoFullName "owner/repo", status "done",
 *    createdAt and finishedAt as ISO strings, error null).
 *  - Pure function: no database calls and no network, so it is easy to test.
 *    The orchestrator (runScan.ts) calls scansRepo.saveLinks and scansRepo.finishScan with the result.
 *
 * Tests: counts add up (ok + dead + blocked + unsure === totalLinks), resurrected never exceeds dead,
 * and problems never contain "ok" links.
 */

export {};
