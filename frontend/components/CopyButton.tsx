"use client";

import { useEffect, useRef, useState } from "react";

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}

type CopyState = "idle" | "copied" | "failed";

export default function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  className = "btn btn--ghost btn--sm",
}: CopyButtonProps) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copy(): Promise<void> {
    let next: CopyState = "copied";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      next = "failed";
    }
    setState(next);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 1800);
  }

  return (
    <button type="button" className={className} onClick={() => void copy()}>
      <span aria-live="polite">
        {state === "copied" ? copiedLabel : state === "failed" ? "Copy failed" : label}
      </span>
    </button>
  );
}
