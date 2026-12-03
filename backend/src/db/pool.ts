/**
 * Single shared PostgreSQL connection pool.
 *
 * TODO:
 *  - `import pg from "pg"` and create one Pool from config.databaseUrl (max 10 connections,
 *    idleTimeoutMillis 30_000, connectionTimeoutMillis 5_000).
 *  - Hosted databases (Neon, Supabase) need TLS: set `ssl: { rejectUnauthorized: true }` when the URL
 *    contains "sslmode=require" or the host is not localhost.
 *  - Listen for the pool's "error" event and log it; an idle client error must not crash the process.
 *  - Export:
 *      getPool(): pg.Pool
 *      initDatabase(): Promise<void>     read ./schema.sql (node:fs/promises + import.meta.url) and run it
 *      closePool(): Promise<void>        used by the shutdown handler in index.ts
 *  - Always use parameterized queries ($1, $2) everywhere in src/db. Never build SQL from strings that contain
 *    user input; repository names and URLs come from untrusted sources.
 */

export {};
