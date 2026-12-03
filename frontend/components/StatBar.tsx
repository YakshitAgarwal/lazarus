import { formatNumber, plural, safeHref } from "@/lib/format";
import type { ScanSummary } from "@/lib/types";
import styles from "./StatBar.module.css";

function formatDate(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

export default function StatBar({ scan }: { scan: ScanSummary }) {
  const stuck = Math.max(0, scan.dead - scan.resurrected);
  const problems = scan.dead + scan.blocked + scan.unsure;

  const segments = [
    { key: "risen", label: "brought back", value: scan.resurrected, className: styles.risen },
    { key: "stuck", label: "dead with no fix", value: stuck, className: styles.stuck },
    { key: "blocked", label: "blocked", value: scan.blocked, className: styles.blocked },
    { key: "unsure", label: "unsure", value: scan.unsure, className: styles.unsure },
  ].filter((segment) => segment.value > 0);

  const headline =
    scan.dead > 0
      ? `${formatNumber(scan.dead)} dead ${plural(scan.dead, "link", "links")}. ${formatNumber(scan.resurrected)} brought back.`
      : problems > 0
        ? "No dead links. A few need a manual look."
        : "Every link is alive.";

  const summary = segments.map((segment) => `${formatNumber(segment.value)} ${segment.label}`).join(", ");
  const repoHref = safeHref(scan.repoUrl);
  const finished = formatDate(scan.finishedAt);

  return (
    <div className={styles.wrap}>
      <h1 className={styles.headline}>{headline}</h1>
      <p className={styles.sub}>
        {formatNumber(scan.totalLinks)} links checked in {formatNumber(scan.filesScanned)} markdown{" "}
        {plural(scan.filesScanned, "file", "files")} of{" "}
        {repoHref ? (
          <a className="textlink" href={repoHref} target="_blank" rel="noopener noreferrer">
            <code>{scan.repoFullName}</code>
          </a>
        ) : (
          <code>{scan.repoFullName}</code>
        )}
        {finished ? `. Finished ${finished}.` : "."}
      </p>

      {segments.length > 0 ? (
        <div className={styles.bar} role="img" aria-label={`Problem links: ${summary}`}>
          {segments.map((segment) => (
            <span key={segment.key} className={segment.className} style={{ flexGrow: segment.value }} title={`${formatNumber(segment.value)} ${segment.label}`} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
