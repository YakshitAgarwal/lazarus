/**
 * Shared data shapes. These MUST match frontend/lib/types.ts, because the UI reads this JSON directly.
 *
 * TODO: copy these definitions from frontend/lib/types.ts and keep both files in sync:
 *   STAGE_IDS / StageId            "fetch" | "extract" | "check" | "archive" | "suggest" | "report"
 *   StageStatus                    "pending" | "running" | "done" | "error"
 *   LinkKind                       "external" | "relative" | "anchor"
 *   LinkStatus                     "ok" | "dead" | "blocked" | "unsure"
 *   Resolution                     { type: "wayback" | "ai" | "none", url, verified, confidence, note }
 *   LinkRecord                     one link with its status, reason and resolution
 *   ScanSummary and Report         the final report: { scan, problems }
 *   ScanEvent                      the messages sent over SSE: meta, stage, progress, finding, done, error
 *
 * Also add backend-only types here:
 *   RawLink        { file: string; line: number; text: string; url: string }   (output of stage 2, before checking)
 *   RepoRef        { owner: string; repo: string; defaultBranch: string }
 *   MarkdownFile   { path: string; content: string }
 *
 * Link ids must be stable and unique within a scan, for example `${file}:${line}:${index}`, because the UI
 * replaces a finding when a later stage sends the same id with a fix attached.
 */

export {};
