# T46 · Protect `main` without breaking the release push

| Field | Value |
|---|---|
| Tags | release, github |
| Source | Security baseline task, 2026-07-24. The rest of it is done |

## What & why

Anyone with write access can push, force-push or delete `main`. `.github/CONTRIBUTING.md` already tells contributors that `main` is protected. The release workflow pushes its version commit straight to `main`, and GitHub refuses an Actions bypass on a user-owned repo (D8).

## Spec

The ruleset requires pull requests, the `validate-and-build` check (not strict), resolved conversations and linear history. It blocks force-push and deletion. It requires zero approvals while there is one maintainer.

Excluded: signed commits, merge queues, CODEOWNERS and several approvals.

## Decision

| Option | Cost |
|---|---|
| A. Move the repo to an organization | The Actions bypass then works. Repo URLs change owner, and links in published listings depend on redirects |
| B. Release through a pull request | Merging a version pull request triggers the tag and build. The release workflow needs a rewrite |
| C. Push releases with a fine-grained token that has an admin bypass | Smallest change. Adds a long-lived token that can write to `main` |

No option has been recommended or chosen.

## Acceptance criteria

- Ordinary pushes, force-pushes and deletion of `main` fail.
- A pull request needs the `validate-and-build` check and resolved conversations.
- A release still pushes its version commit and tag.
- D8 and `docs/release-runbook.md` describe the new state.

## Notes

When a second maintainer joins, require one approval and stop self-review of marketplace deliveries.
