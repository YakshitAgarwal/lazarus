/**
 * Entry point of the Express server.
 *
 * TODO:
 *  1. Load settings from ./config.js (PORT, FRONTEND_ORIGIN, DATABASE_URL, tokens). Fail fast with a clear
 *     message if a required variable is missing.
 *  2. Create the Express app and add `express.json({ limit: "10kb" })`.
 *  3. Add a small CORS middleware by hand (no extra package):
 *       - Access-Control-Allow-Origin: FRONTEND_ORIGIN
 *       - Access-Control-Allow-Methods: GET, POST, OPTIONS
 *       - Access-Control-Allow-Headers: Content-Type
 *       - Answer OPTIONS requests with 204.
 *     The SSE route needs the same origin header or EventSource in the browser will be blocked.
 *  4. Add GET /health that returns { ok: true } (used by the host's health check).
 *  5. Mount the scan routes from ./routes/scans.js under /api/scans.
 *  6. Add a final error-handling middleware: log the error, answer { error: "Something went wrong." } with
 *     status 500. Never send stack traces to the client.
 *  7. Open the database pool (./db/pool.js), run ./db/schema.sql once at startup if the tables are missing,
 *     then call app.listen(PORT).
 *  8. Handle SIGTERM/SIGINT: stop accepting requests, close open SSE streams, end the pool, then exit.
 *
 * Imports must end in ".js" because the project uses NodeNext modules.
 */

export {};
