import CopyButton from "./CopyButton";
import { isRisen, markerText, safeHref } from "@/lib/format";
import type { LinkRecord, LinkStatus } from "@/lib/types";
import styles from "./Tombstone.module.css";

const STATUS_WORD: Record<LinkStatus, string> = {
  ok: "Alive",
  dead: "Dead",
  blocked: "Blocked",
  unsure: "Unsure",
};

function Confidence({ value }: { value: number }) {
  const percent = Math.round(Math.min(1, Math.max(0, value)) * 100);
  return (
    <div className={styles.confidence}>
      <div className={styles.meter} role="meter" aria-label="Confidence" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
        <span style={{ width: `${percent}%` }} />
      </div>
      <span>{percent}% confident</span>
    </div>
  );
}

/** One problem link. Rendered as a ledger row with an arch-shaped marker, like a headstone. */
export default function Tombstone({ link }: { link: LinkRecord }) {
  const risen = isRisen(link);
  const { resolution } = link;
  const originalHref = link.kind === "external" ? safeHref(link.url) : undefined;
  const fixHref = resolution.url ? safeHref(resolution.url) : undefined;
  const codeWord = link.httpCode !== null ? `, HTTP ${link.httpCode}` : "";

  return (
    <li className={styles.row} data-status={link.status} data-risen={risen ? "yes" : "no"}>
      <div className={styles.marker} role="img" aria-label={`${STATUS_WORD[link.status]}${codeWord}`}>
        {markerText(link)}
      </div>

      <div className={styles.body}>
        <p className={styles.url}>
          <code>{link.url}</code>
        </p>
        <p className={styles.meta}>
          {link.reason}.{link.text ? <> Link text: &ldquo;{link.text}&rdquo;.</> : null}
        </p>
        <p className={styles.loc}>
          <code>
            {link.file}:{link.line}
          </code>
        </p>

        {risen ? (
          <section className={styles.fix} aria-label="How to fix this link">
            <div className={styles.fixHead}>
              <h4 className={styles.fixLabel}>
                {resolution.type === "wayback" ? "Saved copy found" : "Suggested replacement"}
              </h4>
              <div className={styles.actions}>
                {fixHref ? (
                  <a className="btn btn--ghost btn--sm" href={fixHref} target="_blank" rel="noopener noreferrer">
                    Open
                  </a>
                ) : null}
                <CopyButton text={resolution.url ?? ""} label="Copy link" />
              </div>
            </div>
            <p className={styles.fixUrl}>
              <code>{resolution.url}</code>
            </p>
            {resolution.type === "ai" && resolution.confidence !== null ? <Confidence value={resolution.confidence} /> : null}
            {resolution.note || resolution.verified ? (
              <p className={styles.fixNote}>
                {resolution.note}
                {resolution.note && resolution.verified ? " " : null}
                {resolution.verified ? "Lazarus requested this page and it loaded." : null}
              </p>
            ) : null}
          </section>
        ) : link.status === "dead" ? (
          <p className={styles.empty}>No saved copy and no confident replacement. Update or remove this link by hand.</p>
        ) : (
          <div className={styles.check}>
            <p className={styles.empty}>This link may still work. Open it to check by hand.</p>
            {originalHref ? (
              <a className="btn btn--ghost btn--sm" href={originalHref} target="_blank" rel="noopener noreferrer">
                Open original
              </a>
            ) : null}
          </div>
        )}
      </div>
    </li>
  );
}
