---
name: component
description: Create a React component with test file following project conventions
---

Create a new React component at `src/components/$0.tsx` with a test file beside it.

Read `src/components/site-header.tsx` and `src/components/site-header.test.tsx` to match the project's patterns.

## Steps

1. Create `src/components/$0.tsx` with a named export function matching the component name in PascalCase
2. Use shadcn/ui primitives from `@/components/ui` when appropriate
3. Create `src/components/$0.test.tsx` that renders the component with `renderToStaticMarkup` and asserts basic content
4. Do not add barrel file exports; this project imports components by path

Follow the conventions in `AGENTS.md`.
