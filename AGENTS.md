<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Cloud in Motion conventions

- Target Node 24 and use npm with the committed lockfile. Keep App Router pages static where possible.
- Read the corresponding records in src/config before changing project copy. Keep staging, illustrative flows and individual contributions clearly identified.
- Keep WebGL imports behind the dynamic viewer. Update the corresponding WebP still and accessible description whenever a model changes.
- Preserve keyboard operation, visible focus and reduced-motion behavior. Check the smallest mobile viewport and both themes after visual changes.
- Run npm run lint, npm run typecheck, npm run test, npm run build and npm run test:e2e. Browser tests require a production build and port 3140.
- Do not publish, push or change external accounts without owner approval. Never commit local environment files.
