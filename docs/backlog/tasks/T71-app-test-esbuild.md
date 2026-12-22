# T71 · Declare `esbuild` for the app tests

| Field | Value |
|---|---|
| Tags | app |
| Source | Found while running the checks on 2026-12-22 |

## What & why

`cd app && npm ci && npm test` fails on a clean install with `Cannot find package 'esbuild'`. `app/scripts/run-tests.mjs` imports it, but `app/package.json` does not declare it. The lockfile has it only as an optional peer of another package.

## Acceptance criteria

- `cd app && npm ci && npm test` passes on a clean checkout.
- The note about T71 in `AGENTS.md` is gone.
