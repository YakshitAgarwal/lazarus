/**
 * Stage 2: find every link in the markdown files.
 *
 * TODO: export `extractLinks(files: MarkdownFile[]): RawLink[]`
 *
 * Write the parser by hand (no markdown library). Walk each file line by line and keep the 1-based line number.
 *  - Track fenced code blocks (``` and ~~~) and skip everything inside them. Also skip inline `code` spans.
 *  - Find inline links:       [text](url "optional title")  and images ![alt](url)
 *  - Find reference links:    [text][ref] with definitions like  [ref]: https://example.com  (resolve them)
 *  - Find autolinks:          <https://example.com>  and bare https://... addresses in text
 *  - Find HTML:               <a href="...">  and <img src="...">
 *  - Handle parentheses inside URLs (Wikipedia style: https://en.wikipedia.org/wiki/Foo_(bar)) by balancing them.
 *  - Strip a trailing "title" part and surrounding <angle brackets>. Trim whitespace. Decode &amp;.
 *  - Ignore: mailto:, tel:, javascript:, data:, empty addresses, and template placeholders like {{ url }} or ${x}.
 *  - Decide each link's kind later (stage 3): "external" if it starts with http:// or https://, "anchor" if it
 *    starts with "#", otherwise "relative". You can return the kind here too if you prefer.
 *  - Remove exact duplicates on the same line. Keep the same URL on different lines, since each needs its own row.
 *  - Give each link a stable id: `${file}:${line}:${indexOnLine}`.
 *  - Stop at config.limits.maxLinksPerScan and note that the limit was hit.
 *
 * Write unit tests with the built-in `node:test` runner (no extra dependency): code fences, nested parentheses,
 * reference links, and HTML anchors.
 */

export {};
