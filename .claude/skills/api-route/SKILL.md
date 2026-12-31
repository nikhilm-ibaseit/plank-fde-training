---
name: api-route
description: Create a Next.js API route with validation and tests
---

Create a Next.js API route at `src/app/api/$0/route.ts` with Zod validation and tests.

Read `src/app/api/health/route.ts` to match the project's patterns.

## Steps

1. Create `src/app/api/$0/types.ts` with Zod schemas for request and response
2. Create `src/app/api/$0/route.ts` that exports handlers for the methods in `$ARGUMENTS` (default: GET)
3. Validate input with Zod; return 400 with validation issues on bad input
4. Handle errors with correct status codes: 400 for invalid input, 404 for missing resource, 409 for conflict
5. Create `src/app/api/$0/route.test.ts` with one test per method plus one test with invalid input

Use the `@/` import alias. Follow conventions in `AGENTS.md`.
