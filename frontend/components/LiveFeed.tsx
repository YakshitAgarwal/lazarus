import { isRisen } from "@/lib/format";
import type { LinkRecord } from "@/lib/types";
import styles from "./LiveFeed.module.css";

const VISIBLE_ROWS = 8;

export default function LiveFeed({ findings }: { findings: readonly LinkRecord[] }) {
  if (findings.length === 0) {
    return <p className={styles.empty}>Nothing wrong yet. Problem links appear here as soon as they are found.</p>;
  }

  const recent = findings.slice(-VISIBLE_ROWS).reverse();

  return (
    <ul className={styles.list} aria-label="Problem links found so far">
      {recent.map((link) => (
        <li key={link.id} className={styles.row} data-status={link.status} data-risen={isRisen(link) ? "yes" : "no"}>
          <span className={styles.dot} aria-hidden="true" />
          <div className={styles.text}>
            <code className={styles.url}>{link.url}</code>
            <span className={styles.where}>
              {link.file}, line {link.line}
            </span>
          </div>
          <span className={styles.tag}>{isRisen(link) ? "Raised" : link.status === "dead" ? "Dead" : link.status === "blocked" ? "Blocked" : "Unsure"}</span>
        </li>
      ))}
    </ul>
  );
}
