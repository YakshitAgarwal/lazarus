import { STAGES } from "@/lib/stages";
import type { StageMap } from "@/lib/scanState";
import type { StageStatus } from "@/lib/types";
import styles from "./StageTracker.module.css";

function Marker({ status, index }: { status: StageStatus; index: number }) {
  if (status === "running") {
    return (
      <svg className={styles.flame} width="20" height="24" viewBox="0 0 20 24" fill="none" aria-hidden="true" focusable="false">
        <path
          d="M10 1c.6 4.4 6 6.6 6 12.2A6 6 0 0 1 4 13.2c0-2.3 1.2-3.7 2.4-5C7.4 7 8.6 5.4 10 1Z"
          fill="currentColor"
          fillOpacity="0.9"
        />
        <path d="M10 22a2.6 2.6 0 0 1-2.6-2.7c0-1.7 1.6-2.4 2.6-4.3 1 1.9 2.6 2.6 2.6 4.3A2.6 2.6 0 0 1 10 22Z" fill="#0a0d16" />
      </svg>
    );
  }
  if (status === "done") {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
        <path d="M4.5 10.5l3.6 3.6 7.4-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (status === "error") {
    return (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
        <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  return <span aria-hidden="true">{index + 1}</span>;
}

const STATUS_WORD: Record<StageStatus, string> = {
  pending: "waiting",
  running: "in progress",
  done: "done",
  error: "failed",
};

export default function StageTracker({ stages }: { stages: StageMap }) {
  return (
    <ol className={styles.list}>
      {STAGES.map((stage, index) => {
        const state = stages[stage.id];
        return (
          <li key={stage.id} className={styles.item} data-status={state.status}>
            <div className={styles.marker}>
              <Marker status={state.status} index={index} />
            </div>
            <div>
              <h3 className={styles.title}>
                {stage.title}
                <span className="sr-only">, {STATUS_WORD[state.status]}</span>
              </h3>
              <p className={styles.blurb}>{stage.blurb}</p>
              {state.detail && state.status !== "pending" ? <p className={styles.detail}>{state.detail}</p> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
