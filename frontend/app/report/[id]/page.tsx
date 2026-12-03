"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import CopyButton from "@/components/CopyButton";
import FilterBar, { type Filter, type FilterCounts } from "@/components/FilterBar";
import StatBar from "@/components/StatBar";
import Tombstone from "@/components/Tombstone";
import { ApiError, fetchReport } from "@/lib/api";
import { buildFixList, formatNumber, isRisen, plural } from "@/lib/format";
import type { LinkRecord, Report } from "@/lib/types";
import styles from "./page.module.css";

type LoadState =
  | { kind: "loading" }
  | { kind: "ready"; report: Report }
  | { kind: "error"; message: string };

function matchesFilter(link: LinkRecord, filter: Filter): boolean {
  switch (filter) {
    case "all":
      return true;
    case "risen":
      return isRisen(link);
    case "stuck":
      return link.status === "dead" && !isRisen(link);
    case "blocked":
      return link.status === "blocked";
    case "unsure":
      return link.status === "unsure";
    default:
      return true;
  }
}

function matchesQuery(link: LinkRecord, query: string): boolean {
  if (query === "") return true;
  const needle = query.toLowerCase();
  return [link.url, link.file, link.text, link.reason].some((field) => field.toLowerCase().includes(needle));
}

function downloadReport(report: Report): void {
  const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
  const href = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = href;
  anchor.download = `lazarus-${report.scan.repoFullName.replace(/[^\w.-]+/g, "-")}.json`;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(href);
}

function ReportSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading the report">
      <div className="skeleton" style={{ height: "4rem", width: "min(100%, 34rem)" }} />
      <div className="skeleton" style={{ height: "1.1rem", width: "min(100%, 26rem)", marginTop: "1rem" }} />
      <div className="skeleton" style={{ height: "14px", marginTop: "1.75rem" }} />
      <div className={`panel ${styles.list}`} style={{ marginTop: "2.5rem" }}>
        {[0, 1, 2].map((row) => (
          <div key={row} className="skeleton" style={{ height: "6rem", margin: "1.25rem" }} />
        ))}
      </div>
    </div>
  );
}

function ReportView({ report }: { report: Report }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");

  const counts = useMemo<FilterCounts>(
    () => ({
      all: report.problems.length,
      risen: report.problems.filter((link) => matchesFilter(link, "risen")).length,
      stuck: report.problems.filter((link) => matchesFilter(link, "stuck")).length,
      blocked: report.problems.filter((link) => matchesFilter(link, "blocked")).length,
      unsure: report.problems.filter((link) => matchesFilter(link, "unsure")).length,
    }),
    [report.problems],
  );

  const visible = useMemo(() => {
    const needle = query.trim();
    return report.problems.filter((link) => matchesFilter(link, filter) && matchesQuery(link, needle));
  }, [report.problems, filter, query]);

  const groups = useMemo(() => {
    const byFile = new Map<string, LinkRecord[]>();
    for (const link of visible) {
      const list = byFile.get(link.file);
      if (list) list.push(link);
      else byFile.set(link.file, [link]);
    }
    return [...byFile.entries()]
      .map(([file, links]) => ({ file, links: links.slice().sort((a, b) => a.line - b.line) }))
      .sort((a, b) => b.links.length - a.links.length || a.file.localeCompare(b.file));
  }, [visible]);

  const fixList = useMemo(() => buildFixList(report.problems), [report.problems]);

  return (
    <>
      <StatBar scan={report.scan} />

      {report.problems.length === 0 ? (
        <div className={`panel ${styles.empty}`}>
          <h2>Nothing to fix</h2>
          <p>
            Every link in {formatNumber(report.scan.filesScanned)} markdown {plural(report.scan.filesScanned, "file", "files")}{" "}
            responded. Scan again after your next release to catch new link rot.
          </p>
          <Link className="btn btn--ghost btn--sm" href="/">
            Scan another repository
          </Link>
        </div>
      ) : (
        <section className={styles.ledger} aria-label="Problem links">
          <div className={styles.toolbar}>
            <FilterBar filter={filter} counts={counts} query={query} onFilter={setFilter} onQuery={setQuery} />
            <div className={styles.actions}>
              <CopyButton text={fixList} label="Copy fixes" copiedLabel="Fixes copied" />
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => downloadReport(report)}>
                Download JSON
              </button>
            </div>
          </div>

          {groups.length === 0 ? (
            <div className={`panel ${styles.empty}`}>
              <h2>No links match</h2>
              <p>Clear the search or choose another tab to see more.</p>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => {
                  setFilter("all");
                  setQuery("");
                }}
              >
                Show all problems
              </button>
            </div>
          ) : (
            groups.map((group) => (
              <div key={group.file} className={`panel ${styles.group}`}>
                <h3 className={styles.file}>
                  <code>{group.file}</code>
                  <span>
                    {formatNumber(group.links.length)} {plural(group.links.length, "problem", "problems")}
                  </span>
                </h3>
                <ul className={styles.list}>
                  {group.links.map((link) => (
                    <Tombstone key={link.id} link={link} />
                  ))}
                </ul>
              </div>
            ))
          )}
        </section>
      )}
    </>
  );
}

export default function ReportPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [state, setState] = useState<LoadState>({ kind: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    setState({ kind: "loading" });

    fetchReport(id, controller.signal)
      .then((report) => setState({ kind: "ready", report }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setState({
          kind: "error",
          message: error instanceof ApiError ? error.message : "Could not load this report. Reload the page to try again.",
        });
      });

    return () => controller.abort();
  }, [id]);

  return (
    <div className={`shell ${styles.page}`}>
      {state.kind === "loading" ? <ReportSkeleton /> : null}

      {state.kind === "error" ? (
        <div className="alert" role="alert">
          <h1 className={styles.errorTitle}>The report did not load</h1>
          <p>{state.message}</p>
          <Link className="btn btn--ghost btn--sm" href="/">
            Start a new scan
          </Link>
        </div>
      ) : null}

      {state.kind === "ready" ? <ReportView report={state.report} /> : null}
    </div>
  );
}
