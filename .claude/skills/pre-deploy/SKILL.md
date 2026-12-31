---
name: pre-deploy
description: Run pre-deployment checks and report results
disable-model-invocation: true
---

Run the four pre-deployment checks and report results.

## Checks

1. Type check: `pnpm typecheck`
2. Tests: `pnpm test`
3. Console logs: search for `console.log` in `src/`
4. Environment variables: load `.env.local`, read variable names from `.env.example`, report which are missing from `process.env`

## Output

Print a pass/fail table with one row per check, then a verdict: PASS if all checks pass, FAIL otherwise.
