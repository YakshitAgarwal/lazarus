"use client";

import { formatNumber } from "@/lib/format";
import styles from "./FilterBar.module.css";

export type Filter = "all" | "risen" | "stuck" | "blocked" | "unsure";

export type FilterCounts = Record<Filter, number>;

interface FilterOption {
  id: Filter;
  label: string;
  swatch: string | null;
}

const OPTIONS: readonly FilterOption[] = [
  { id: "all", label: "All problems", swatch: null },
  { id: "risen", label: "Brought back", swatch: "var(--wisp)" },
  { id: "stuck", label: "Dead, no fix", swatch: "var(--rust)" },
  { id: "blocked", label: "Blocked", swatch: "var(--frost)" },
  { id: "unsure", label: "Unsure", swatch: "var(--lilac)" },
];

interface FilterBarProps {
  filter: Filter;
  counts: FilterCounts;
  query: string;
  onFilter: (filter: Filter) => void;
  onQuery: (query: string) => void;
}

export default function FilterBar({ filter, counts, query, onFilter, onQuery }: FilterBarProps) {
  return (
    <div className={styles.bar}>
      <div className={styles.tabs} role="group" aria-label="Filter problem links">
        {OPTIONS.map((option) => (
          <button
            key={option.id}
            type="button"
            className={styles.tab}
            aria-pressed={filter === option.id}
            onClick={() => onFilter(option.id)}
          >
            {option.swatch ? <span className={styles.swatch} style={{ background: option.swatch }} aria-hidden="true" /> : null}
            {option.label}
            <span className={styles.count}>{formatNumber(counts[option.id])}</span>
          </button>
        ))}
      </div>

      <div className={styles.search}>
        <label htmlFor="search" className="sr-only">
          Search by address, file or link text
        </label>
        <input
          id="search"
          className={styles.input}
          type="search"
          placeholder="Search address, file or text"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          autoComplete="off"
          spellCheck={false}
        />
      </div>
    </div>
  );
}
