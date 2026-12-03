/**
 * Reads and validates environment variables once, then exports a frozen, typed `config` object.
 *
 * TODO:
 *  - Read process.env (Node loads .env through the `--env-file` flag in the npm scripts, so no dotenv package).
 *  - Export an interface Config with:
 *      port: number                 (PORT, default 4000, must be 1 to 65535)
 *      frontendOrigin: string       (FRONTEND_ORIGIN, default "http://localhost:3000")
 *      databaseUrl: string          (DATABASE_URL, required)
 *      githubToken: string | null   (GITHUB_TOKEN, optional but strongly recommended)
 *      llmApiKey: string | null     (LLM_API_KEY, optional; when null, stage 5 is skipped)
 *      limits: {
 *        maxMarkdownFiles: 200      (stop after this many .md files)
 *        maxFileBytes: 500_000      (skip larger files)
 *        maxLinksPerScan: 5_000
 *        requestTimeoutMs: 10_000   (per web request in stage 3)
 *        concurrency: 10            (parallel web requests)
 *        perHostConcurrency: 2      (be polite to each website)
 *        urlCacheTtlHours: 24
 *      }
 *  - Throw one Error that lists every missing or invalid variable at once.
 */

export {};
