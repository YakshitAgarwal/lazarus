"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useRef, useState, type FormEvent } from "react";
import { ApiError, startScan } from "@/lib/api";
import { parseRepoInput } from "@/lib/format";
import styles from "./RepoForm.module.css";

const EXAMPLES: readonly string[] = ["sindresorhus/awesome", "vinta/awesome-python", "rust-lang/book"];

export default function RepoForm() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const errorId = useId();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (busy) return;

    const parsed = parseRepoInput(value);
    if (!parsed.ok) {
      setError(parsed.error);
      inputRef.current?.focus();
      return;
    }

    setError(null);
    setBusy(true);
    try {
      const { id } = await startScan(parsed.url);
      router.push(`/scan/${encodeURIComponent(id)}`);
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : "Something went wrong while starting the scan. Try again.");
      setBusy(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={(event) => void handleSubmit(event)} noValidate>
      <label htmlFor="repo" className="sr-only">
        GitHub repository
      </label>
      <div className={styles.field} data-invalid={error ? "true" : "false"}>
        <svg className={styles.icon} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
          <circle cx="6" cy="5.5" r="2.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="6" cy="18.5" r="2.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="18" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6 8v8M18 11.5c0 3-4 3.5-10.5 5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <input
          ref={inputRef}
          id="repo"
          className={styles.input}
          type="text"
          inputMode="url"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="owner/repo or a github.com address"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            if (error) setError(null);
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          disabled={busy}
        />
        <button className="btn btn--primary" type="submit" disabled={busy}>
          {busy ? "Starting scan" : "Scan repository"}
        </button>
      </div>

      <p id={errorId} className={styles.error} role="alert">
        {error}
      </p>

      <div className={styles.examples}>
        <span>Try one:</span>
        {EXAMPLES.map((example) => (
          <button
            key={example}
            type="button"
            className={styles.example}
            onClick={() => {
              setValue(example);
              setError(null);
              inputRef.current?.focus();
            }}
          >
            {example}
          </button>
        ))}
        <span className={styles.or}>or</span>
        <Link href="/scan/demo" className="textlink">
          watch a demo scan
        </Link>
      </div>
    </form>
  );
}
