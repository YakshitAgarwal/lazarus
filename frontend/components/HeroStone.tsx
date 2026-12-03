import styles from "./HeroStone.module.css";

/**
 * The home page's one animated moment: a dead link is struck out, then its saved copy rises beneath it.
 * Static example content, so it renders on the server.
 */
export default function HeroStone() {
  return (
    <figure className={styles.figure} aria-label="Example: a dead link is struck out and a saved copy takes its place.">
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.stone}>
        <p className={styles.here}>Here lies</p>
        <p className={styles.dead}>
          <code>old-docs.acme.dev/v1/setup</code>
          <span className={styles.strike} aria-hidden="true" />
        </p>
        <p className={styles.cause}>Domain no longer resolves. Found in docs/setup.md, line 14.</p>
        <div className={styles.rule} aria-hidden="true" />
        <div className={styles.risen}>
          <p className={styles.risenLabel}>Raised from the Wayback Machine</p>
          <p className={styles.copy}>
            <code>web.archive.org/web/2021/old-docs.acme.dev/v1/setup</code>
          </p>
        </div>
      </div>
      <div className={styles.ground} aria-hidden="true" />
    </figure>
  );
}
