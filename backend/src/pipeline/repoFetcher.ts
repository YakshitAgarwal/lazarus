/**
 * Stage 1: read the repository's markdown files from GitHub.
 *
 * TODO: export `fetchMarkdownFiles(repo: RepoRef, signal: AbortSignal): Promise<MarkdownFile[]>`
 *
 *  - Use the built-in `fetch` (Node 22). Send headers:
 *      Accept: application/vnd.github+json
 *      User-Agent: lazarus
 *      Authorization: Bearer ${config.githubToken}   (only when a token exists)
 *  - Get the default branch: GET https://api.github.com/repos/{owner}/{repo}.
 *  - Get the file tree in one call: GET /repos/{owner}/{repo}/git/trees/{branch}?recursive=1.
 *    If the response has `truncated: true`, keep going with what you have and tell the caller (return a flag or
 *    throw a warning object) so the report can say the repo was too large to scan fully.
 *  - Keep paths ending in .md or .mdx (case-insensitive). Skip paths containing node_modules/, vendor/, .git/,
 *    and files larger than config.limits.maxFileBytes. Stop at config.limits.maxMarkdownFiles.
 *  - Download each file from https://raw.githubusercontent.com/{owner}/{repo}/{branch}/{path}
 *    (raw downloads do not count against the API rate limit). Fetch 5 files at a time.
 *  - Also return the full list of repository paths (all file types) because stage 3 checks relative links
 *    against it. Either return { files, allPaths } or export a second function.
 *  - Errors to handle with clear messages:
 *      404 -> "Repository not found, or it is private."
 *      403 with x-ratelimit-remaining: 0 -> "GitHub's rate limit was reached. Add a GITHUB_TOKEN and retry."
 *      network failure or timeout -> "Could not reach GitHub."
 *  - Respect `signal` so a cancelled scan stops downloading.
 */

export {};
