"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import CountUp from "@/components/CountUp";
import LiveFeed from "@/components/LiveFeed";
import StageTracker from "@/components/StageTracker";
import { useScanStream } from "@/hooks/useScanStream";
import { STAGES } from "@/lib/stages";
import styles from "./page.module.css";

const REPORT_DELAY_MS = 1600;

export default function ScanPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const router = useRouter();
  const scan = useScanStream(id);

  useEffect(() => {
    if (scan.phase !== "done") return undefined;
    const timer = window.setTimeout(() => router.push(`/report/${encodeURIComponent(id)}`), REPORT_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [scan.phase, id, router]);

  const { filesScanned, linksFound, linksChecked } = scan.progress;
  const percent =
    scan.phase === "done" ? 100 : linksFound > 0 ? Math.min(100, Math.round((linksChecked / linksFound) * 100)) : 0;

  const runningStage = STAGES.find((stage) => scan.stages[stage.id].status === "running");
  const statusText =
    scan.phase === "done"
      ? "Scan finished. Opening the report."
      : scan.phase === "error"
        ? "The scan stopped."
        : runningStage
          ? `${runningStage.title}.`
          : "Connecting to the server.";

  const title =
    scan.phase === "done" ? "Scan finished" : scan.phase === "error" ? "The scan stopped" : "Scanning for dead links";

  return (
    <div className={`shell ${styles.page}`}>
      <header className={styles.head}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.repo}>{scan.repoFullName ? <code>{scan.repoFullName}</code> : "Connecting to the server"}</p>
        <p className="sr-only" role="status">
          {statusText}
        </p>
      </header>

      <div className={styles.grid}>
        <section className={`panel ${styles.rite}`} aria-label="Scan stages">
          <StageTracker stages={scan.stages} />
        </section>

        <section className={styles.side} aria-label="Scan results so far">
          <p className={styles.tally}>
            <CountUp value={filesScanned} /> files read. <CountUp value={linksFound} /> links found.{" "}
            <CountUp value={linksChecked} /> checked.
          </p>
          <div
            className={styles.meter}
            role="progressbar"
            aria-label="Links checked"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
          >
            <span style={{ width: `${percent}%` }} />
          </div>

          <h2 className={styles.feedTitle}>Problems found so far</h2>
          <LiveFeed findings={scan.findings} />

          {scan.phase === "done" ? (
            <Link className="btn btn--primary" href={`/report/${encodeURIComponent(id)}`}>
              Open the report
            </Link>
          ) : null}

          {scan.phase === "error" ? (
            <div className="alert" role="alert">
              <p>{scan.error ?? "The scan failed."}</p>
              <Link className="btn btn--ghost btn--sm" href="/">
                Start another scan
              </Link>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
