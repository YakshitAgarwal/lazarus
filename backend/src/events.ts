/**
 * In-memory event hub that feeds the server-sent events (SSE) stream.
 *
 * TODO:
 *  - Keep a Map<scanId, { events: ScanEvent[]; clients: Set<Response>; finished: boolean }>.
 *  - publish(scanId, event): append to `events`, then write to every connected client as
 *      `data: ${JSON.stringify(event)}\n\n`
 *    (use the default "message" event; the frontend listens with `source.onmessage`).
 *    When the event type is "done" or "error", mark the scan finished and end every client response.
 *  - subscribe(scanId, res): set headers
 *      Content-Type: text/event-stream
 *      Cache-Control: no-cache, no-transform
 *      Connection: keep-alive
 *      X-Accel-Buffering: no       (stops proxies from buffering the stream)
 *    then call res.flushHeaders() and REPLAY every stored event in order. The frontend resets its state each
 *    time a stream opens, so a page reload or a reconnect must see the full history.
 *    If the scan is already finished, end the response right after the replay.
 *    Remove the client on the "close" event.
 *  - Send a comment line (": ping\n\n") every 20 seconds so hosting proxies do not close an idle stream.
 *  - Delete a finished scan's buffer after about 15 minutes. The saved report lives in the database,
 *    so GET /api/scans/:id keeps working afterwards.
 *  - Export a small interface so the pipeline only needs `emit(event: ScanEvent): void`.
 */

export {};
