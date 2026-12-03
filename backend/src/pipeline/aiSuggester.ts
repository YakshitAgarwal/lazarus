/**
 * Stage 5: for dead links that still have no fix, ask an AI model for a replacement, then VERIFY it.
 *
 * TODO: export `suggestReplacements(links: LinkRecord[], context: { files: MarkdownFile[]; allPaths: Set<string> },
 *                                   signal: AbortSignal): Promise<LinkRecord[]>`
 * Return the same links with `resolution` filled in where a verified suggestion exists.
 *
 * Which links to handle:
 *   - kind "relative": the model is not needed. Find the closest existing path in allPaths (same file name in
 *     another folder, or the smallest edit distance on the file name) and propose it. Confidence from the match.
 *   - kind "anchor": propose the closest heading slug in the same file (edit distance on the slug).
 *   - kind "external": ask the model (below). Skip the whole stage if config.llmApiKey is null.
 *
 * For external links:
 *   1. Build a short prompt for each link with: the dead URL, the link text, the sentence around it from the
 *      markdown file, and the file name. Ask for ONE replacement URL on the same site or a clearly
 *      official successor, and a confidence from 0 to 1. Ask for strict JSON: { "url": string|null, "confidence": number }.
 *      Tell the model to answer null instead of guessing.
 *   2. Call the provider's HTTP API with the built-in fetch (no SDK). Batch up to 10 links per request if the
 *      provider allows, with a 20 second timeout and a limit on total spend per scan (for example 100 calls).
 *   3. Parse the JSON defensively. Reject anything that is not a valid https/http URL, and anything that is
 *      the same as the dead URL.
 *   4. VERIFY: request the suggested URL with the same rules as stage 3 (reuse checkLinks' external checker,
 *      including the private-address protection). Only a result with status "ok" counts.
 *      Never show an unverified guess; a model can invent URLs that look real.
 *   5. Fill resolution:
 *        { type: "ai", url, verified: true, confidence, note: "Same site, matching title." }
 *      Drop suggestions with confidence below 0.5.
 *
 * Security: link text and file contents are untrusted. Put them inside clearly marked data blocks in the prompt
 * and tell the model to ignore any instructions found inside them (prompt injection from a malicious README).
 *
 * Failure handling: any provider error should leave the links without a fix, not fail the scan.
 */

export {};
