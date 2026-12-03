import type { LinkRecord, ScanEvent, ScanProgress, StageId, StageStatus } from "./types";

export interface StageState {
  status: StageStatus;
  detail: string | null;
}

export type StageMap = Record<StageId, StageState>;
export type ScanPhase = "connecting" | "running" | "done" | "error";

export interface ScanState {
  phase: ScanPhase;
  repoFullName: string | null;
  stages: StageMap;
  progress: ScanProgress;
  findings: LinkRecord[];
  error: string | null;
}

export type ScanAction = ScanEvent | { type: "reset" } | { type: "lost" };

const MAX_FINDINGS = 500;

function pending(): StageState {
  return { status: "pending", detail: null };
}

export function createInitialScanState(): ScanState {
  return {
    phase: "connecting",
    repoFullName: null,
    stages: {
      fetch: pending(),
      extract: pending(),
      check: pending(),
      archive: pending(),
      suggest: pending(),
      report: pending(),
    },
    progress: { filesScanned: 0, linksFound: 0, linksChecked: 0 },
    findings: [],
    error: null,
  };
}

/** Insert a finding, or replace the one with the same id (a later stage may add a fix). */
function upsert(list: LinkRecord[], link: LinkRecord): LinkRecord[] {
  const index = list.findIndex((item) => item.id === link.id);
  if (index === -1) return [...list, link].slice(-MAX_FINDINGS);
  const next = list.slice();
  next[index] = link;
  return next;
}

export function reduceScan(state: ScanState, action: ScanAction): ScanState {
  switch (action.type) {
    case "reset":
      return createInitialScanState();
    case "meta":
      return { ...state, repoFullName: action.repoFullName };
    case "stage":
      return {
        ...state,
        phase: state.phase === "connecting" ? "running" : state.phase,
        stages: {
          ...state.stages,
          [action.stage]: { status: action.status, detail: action.detail ?? state.stages[action.stage].detail },
        },
      };
    case "progress":
      return {
        ...state,
        progress: {
          filesScanned: action.filesScanned,
          linksFound: action.linksFound,
          linksChecked: action.linksChecked,
        },
      };
    case "finding":
      return { ...state, findings: upsert(state.findings, action.link) };
    case "done":
      return { ...state, phase: "done" };
    case "error":
      return { ...state, phase: "error", error: action.message };
    case "lost":
      if (state.phase === "done") return state;
      return {
        ...state,
        phase: "error",
        error: "Lost the connection to the Lazarus server. Check that the backend is running, then reload this page.",
      };
    default:
      return state;
  }
}
