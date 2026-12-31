# WorkBot

An enterprise workflow platform, built through Plank's AI FDE Course. One Next.js app: App Router, TypeScript, Tailwind CSS v4 and shadcn/ui (Radix).

## Commands

- `pnpm dev`: development server on http://localhost:3000
- `pnpm check`: ESLint, Prettier, type check and production build. CI runs the same command; it must pass before every pull request.
- `pnpm format`: format everything with Prettier
- `pnpm dlx shadcn@latest add <name>`: add a UI component, then run `pnpm format`

## Conventions

- Routes live in `src/app`: `page.tsx` for pages, `api/<name>/route.ts` for endpoints.
- Generated shadcn components live in `src/components/ui`, our own in `src/components`, and shared code in `src/lib`.
- Import with the `@/` alias.
- Use Server Components by default. Add `"use client"` only for state, effects or browser APIs, on the smallest component that needs it.
- Only `src/lib/config.ts` reads `process.env`; everything else imports from it.
- Cache Components is on. Wrap components that read request-time or uncached data in `Suspense`.
- Never commit secrets. `.env*` files are ignored, except `.env.example`.

## Workflow

- One small feature per branch and pull request, merged with a merge commit.
- Keep commits small and their messages honest.

## Skills and Agents

- `/component <Name>`: scaffold a React component with test file
- `/api-route <name> [methods]`: scaffold an API route with Zod validation and tests
- `/pre-deploy`: run type check, tests, console.log search, and environment variable checks
- `/pr-review [n]`: run three parallel reviewers (bug-hunter, performance-reviewer, security-reviewer) on a pull request
- PostToolUse hook runs Prettier on every Edit or Write

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
