import type { StageId } from "./types";

export interface StageInfo {
  id: StageId;
  title: string;
  blurb: string;
}

/** Display order matches the backend pipeline. */
export const STAGES: readonly StageInfo[] = [
  { id: "fetch", title: "Read the repository", blurb: "Download every markdown file." },
  { id: "extract", title: "Find the links", blurb: "List each link with its file and line." },
  { id: "check", title: "Check each link", blurb: "Request web addresses, check paths and headings." },
  { id: "archive", title: "Search the Wayback Machine", blurb: "Look for a saved copy of each dead page." },
  { id: "suggest", title: "Ask for replacements", blurb: "An AI model suggests a page; Lazarus confirms it loads." },
  { id: "report", title: "Write the report", blurb: "Collect the results into one list." },
];
