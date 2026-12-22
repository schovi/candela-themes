# T68 · Move VS Code publishing off the Azure DevOps token

| Field | Value |
|---|---|
| Tags | release |
| Source | Release runbook, "classic Azure DevOps PATs retire 2026-12-01" |

## What & why

The `vscode` job in `publish.yml` signs in with `VSCE_PAT`, a classic Azure DevOps token. Those retire on 2026-12-01. After that the job cannot be expected to publish.

## Spec

- Set up Entra ID workload identity federation for the `candela` publisher.
- Publish with `vsce publish --azure-credential` in place of the token. Read the current `vsce` documentation first.
- Keep the job in the `marketplace` environment. Remove the `VSCE_PAT` secret after a successful publish.

## Acceptance criteria

- A `Publish` run delivers a version to the VS Code Marketplace without `VSCE_PAT`.
- `docs/release-runbook.md` describes the new sign-in.

## Notes

On 2026-12-22 VS Code and Open VSX still listed 1.1.1, and JetBrains 1.1.0, while the latest GitHub Release was v1.3.0. The store jobs of the v1.2.0 delivery were cancelled and those of v1.3.0 failed. The cause of the failure is not known: GitHub no longer has the logs. Deliver the current tag to all three stores when this works.
