# API Routes

Each route is a folder with `route.ts`, `types.ts`, and `route.test.ts`.

## Structure

- `route.ts`: the handler, calls `src/lib` functions, holds no logic
- `types.ts`: request/response schemas (the contract)
- `route.test.ts`: tests for the route

## Status Codes

- 200: success
- 201: created
- 400: invalid input
- 404: not found
- 500: server error

## Rules

- Handlers call `src/lib` for business logic
- Validate input with Zod schemas from `types.ts`
- Return JSON responses
- Never expose secrets or internal errors
