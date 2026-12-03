import { isRecord } from "./guards";
import { DEMO_ID, getMockReport } from "./mock";
import type { Report } from "./types";

export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000").replace(/\/+$/, "");

export class ApiError extends Error {
  readonly status: number | null;

  constructor(message: string, status: number | null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const body: unknown = await response.json();
    if (isRecord(body) && typeof body.error === "string") return body.error;
  } catch {
    // The body was not JSON. Fall through to the generic message.
  }
  return `The server answered with HTTP ${response.status}.`;
}

/** POST /api/scans. Body: { repoUrl }. Response: { id }. */
export async function startScan(repoUrl: string): Promise<{ id: string }> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/scans`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ repoUrl }),
    });
  } catch {
    throw new ApiError("Could not reach the Lazarus server. Start the backend, or choose Watch a demo.", null);
  }
  if (!response.ok) throw new ApiError(await readErrorMessage(response), response.status);

  const body: unknown = await response.json().catch(() => null);
  if (!isRecord(body) || typeof body.id !== "string") {
    throw new ApiError("The server sent a response Lazarus could not read.", response.status);
  }
  return { id: body.id };
}

/** GET /api/scans/:id. Response: Report. */
export async function fetchReport(id: string, signal?: AbortSignal): Promise<Report> {
  if (id === DEMO_ID) return getMockReport();

  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/scans/${encodeURIComponent(id)}`, { signal });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new ApiError("Could not reach the Lazarus server.", null);
  }
  if (response.status === 404) throw new ApiError("This scan does not exist, or it has expired.", 404);
  if (!response.ok) throw new ApiError(await readErrorMessage(response), response.status);

  const body: unknown = await response.json().catch(() => null);
  if (!isRecord(body) || !isRecord(body.scan) || !Array.isArray(body.problems)) {
    throw new ApiError("The server sent a report Lazarus could not read.", response.status);
  }
  return body as unknown as Report;
}

/** GET /api/scans/:id/events (server-sent events). */
export function scanStreamUrl(id: string): string {
  return `${API_URL}/api/scans/${encodeURIComponent(id)}/events`;
}
