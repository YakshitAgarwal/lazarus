/**
 * Shared data shapes for the Lazarus UI.
 * The backend (backend/src/types.ts) must produce exactly these shapes.
 */

export const STAGE_IDS = ["fetch", "extract", "check", "archive", "suggest", "report"] as const;
export type StageId = (typeof STAGE_IDS)[number];
export type StageStatus = "pending" | "running" | "done" | "error";

export type LinkKind = "external" | "relative" | "anchor";
export type LinkStatus = "ok" | "dead" | "blocked" | "unsure";
export type ResolutionType = "wayback" | "ai" | "none";

export interface Resolution {
  type: ResolutionType;
  /** Replacement address, or null when type is "none". */
  url: string | null;
  /** True once the replacement was requested and loaded. */
  verified: boolean;
  /** 0 to 1. Only set for type "ai". */
  confidence: number | null;
  note: string | null;
}

export interface LinkRecord {
  id: string;
  file: string;
  line: number;
  /** The visible link text from the markdown. May be empty. */
  text: string;
  url: string;
  kind: LinkKind;
  status: LinkStatus;
  httpCode: number | null;
  /** Short sentence a person can read, e.g. "Page not found (404)". */
  reason: string;
  resolution: Resolution;
}

export type ScanStatus = "queued" | "running" | "done" | "failed";

export interface ScanSummary {
  id: string;
  repoUrl: string;
  repoFullName: string;
  status: ScanStatus;
  filesScanned: number;
  totalLinks: number;
  ok: number;
  /** Includes the resurrected links. */
  dead: number;
  blocked: number;
  unsure: number;
  /** Dead links that got a verified saved copy or replacement. */
  resurrected: number;
  createdAt: string;
  finishedAt: string | null;
  error: string | null;
}

export interface Report {
  scan: ScanSummary;
  /** Every link whose status is not "ok". */
  problems: LinkRecord[];
}

export interface ScanProgress {
  filesScanned: number;
  linksFound: number;
  linksChecked: number;
}

/** One message on the server-sent events stream. Sent as JSON in the default "message" event. */
export type ScanEvent =
  | { type: "meta"; repoFullName: string }
  | { type: "stage"; stage: StageId; status: StageStatus; detail?: string }
  | { type: "progress"; filesScanned: number; linksFound: number; linksChecked: number }
  | { type: "finding"; link: LinkRecord }
  | { type: "done"; scanId: string }
  | { type: "error"; message: string };
