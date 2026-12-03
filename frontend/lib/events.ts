import { isRecord } from "./guards";
import { STAGE_IDS, type LinkRecord, type ScanEvent, type StageId, type StageStatus } from "./types";

const STAGE_STATUSES: readonly StageStatus[] = ["pending", "running", "done", "error"];

function isStageId(value: unknown): value is StageId {
  return typeof value === "string" && (STAGE_IDS as readonly string[]).includes(value);
}

function isStageStatus(value: unknown): value is StageStatus {
  return typeof value === "string" && (STAGE_STATUSES as readonly string[]).includes(value);
}

function isLinkRecord(value: unknown): value is LinkRecord {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.file === "string" &&
    typeof value.line === "number" &&
    typeof value.url === "string" &&
    typeof value.status === "string" &&
    isRecord(value.resolution)
  );
}

function num(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

/** Parses one SSE message. Returns null for anything that is not a valid ScanEvent. */
export function parseScanEvent(raw: string): ScanEvent | null {
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!isRecord(value) || typeof value.type !== "string") return null;

  switch (value.type) {
    case "meta":
      return typeof value.repoFullName === "string"
        ? { type: "meta", repoFullName: value.repoFullName }
        : null;
    case "stage":
      if (!isStageId(value.stage) || !isStageStatus(value.status)) return null;
      return {
        type: "stage",
        stage: value.stage,
        status: value.status,
        detail: typeof value.detail === "string" ? value.detail : undefined,
      };
    case "progress":
      return {
        type: "progress",
        filesScanned: num(value.filesScanned),
        linksFound: num(value.linksFound),
        linksChecked: num(value.linksChecked),
      };
    case "finding":
      return isLinkRecord(value.link) ? { type: "finding", link: value.link } : null;
    case "done":
      return typeof value.scanId === "string" ? { type: "done", scanId: value.scanId } : null;
    case "error":
      return { type: "error", message: typeof value.message === "string" ? value.message : "The scan failed." };
    default:
      return null;
  }
}
