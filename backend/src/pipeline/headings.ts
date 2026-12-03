/**
 * Helper for stage 3: which #anchors exist in each markdown file.
 *
 * TODO: export:
 *
 *   slugify(heading: string): string
 *     Reproduce GitHub's heading anchors: lowercase; remove everything except letters, numbers, spaces,
 *     hyphens and underscores; trim; replace each space with "-". Remove markdown formatting (**, `, [text](url))
 *     from the heading first.
 *
 *   buildAnchorIndex(files: MarkdownFile[]): Map<string, Set<string>>
 *     For every file collect the slug of each heading line (# to ######, also Setext underlines with === or ---).
 *     When the same heading appears twice GitHub appends -1, -2, ... to the later ones; do the same.
 *     Skip headings inside fenced code blocks. Also add ids from <a name="..."> and <a id="..."> tags.
 *
 * Tests: "Getting Started!" -> "getting-started", duplicates, emoji and punctuation removal.
 */

export {};
