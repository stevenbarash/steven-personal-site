<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Required Markdown maintenance

A page, route, or content change is incomplete until the [Markdown maintenance checklist](ARCHITECTURE.md#markdown-maintenance-checklist) passes. Keep HTML and Markdown in sync, including new sections and links. Preserve direct `.md` URLs, alternate links in both HTML and HTTP headers, HTML by default, and `Vary: Accept` on negotiated responses. Do not add `llms.txt`.

Update regression coverage for changed behavior and run `pnpm test --project=chromium tests/e2e/markdown.spec.ts tests/e2e/seo-metadata.spec.ts` before handing off.
