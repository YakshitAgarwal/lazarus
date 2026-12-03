/**
 * Small helper to run async work with limits, written by hand instead of adding a package.
 *
 * TODO: export `mapWithLimits<T, R>(items: T[], options, worker): Promise<R[]>` where options has:
 *   - concurrency: how many workers run at once (config.limits.concurrency)
 *   - keyOf?: (item: T) => string   used to limit parallel work per key (for example per website hostname)
 *   - perKeyConcurrency?: number    (config.limits.perHostConcurrency)
 *   - signal?: AbortSignal          stop starting new work when aborted
 *
 * Behaviour:
 *   - Results come back in the same order as `items`.
 *   - One worker throwing must not stop the others: the worker itself should return a result object for
 *     expected failures, and unexpected errors should be caught and turned into an "unsure" result by the caller.
 *   - Per-key limits prevent hammering one site (for example a README with 300 links to the same host).
 *     Simple approach: a Map<key, number> of active counts; a worker waits (small timer) until its key has room.
 *
 * Tests with node:test: order is preserved, never more than `concurrency` running, per-key limit is respected.
 */

export {};
