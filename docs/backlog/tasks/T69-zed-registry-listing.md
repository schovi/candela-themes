# T69 · List Candela in the Zed extension registry

| Field | Value |
|---|---|
| Tags | packaging |
| Source | Release runbook, the last store that is not listed |

## What & why

Zed users can install Candela from inside Zed. The first listing needs a merged pull request. [zed-industries/extensions#6926](https://github.com/zed-industries/extensions/pull/6926) has been open since 2026-07-22.

## Spec

- Follow the review. A reviewer asked how Candela differs from existing themes, and that question has an answer in the thread.
- The pull request pins version 0.2.0. Move the submodule and `version` to the current release, as described in `docs/release-runbook.md`, "Zed pull request".

## Acceptance criteria

- Zed's extension list shows `candela-themes`.
- `README.md` and `docs/release-runbook.md` say that Zed is listed.
