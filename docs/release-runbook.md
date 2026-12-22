# Release runbook

How a release is built and how it reaches each channel. The `release` skill ([`SKILL.md`](../.claude/skills/release/SKILL.md)) holds the steps: decide, bump, dispatch, verify, deliver, report. Use it for every release.

## Channels

| Channel | Status | How an update ships |
|---|---|---|
| GitHub Releases | live | `Release` creates it. Canonical for Neovim, Vim, Emacs, Xcode, Obsidian, Helix, Slack and terminals |
| VS Code Marketplace | live | `Publish`, job `vscode`, after approval |
| Open VSX | live | `Publish`, job `openvsx`, after approval. Same `.vsix` |
| JetBrains Marketplace | live | `Publish`, job `jetbrains`, after approval. JetBrains then moderates every update |
| Sublime Package Control | live | `Publish`, job `dist-repos`, tags the dist repo. The crawler polls tags on its own schedule |
| Zed extension registry | not listed (T69) | `dist-repos` tags the dist repo. A pull request to Zed updates the version |

## Two workflows

1. **`Release`** ([`release.yml`](../.github/workflows/release.yml), `main` only) runs the gates, bumps `package.json`, tags locally, builds every package, then pushes the commit and tag and creates the GitHub Release. A failed build stops before the push, so it leaves no remote commit or tag.
2. **`Publish`** ([`publish.yml`](../.github/workflows/publish.yml)) delivers an existing tag. Every channel is on by default.

Why they are separate: D10 and D11 in [`decisions.md`](decisions.md).

- **Pass the tag as `-f ref=vX.Y.Z`, never as `--ref`.** `--ref` picks the version of the workflow file, which can be stale or missing at that tag. The error is `Workflow does not have 'workflow_dispatch' trigger`.
- **To retry one channel**, set the others to `false`.
- **A missing secret** logs a warning and skips the channel. The run stays green, so read the log.
- **`main` must accept the push** of the version commit. A ruleset on `main` blocks it (D8, T46).
- **Release tags are final.** A ruleset blocks changes to `v*` tags, and published releases are immutable. Fix a bad release with a new version.
- **Links** point to GitHub `releases/latest` (D6).

## Environment and secrets

The three store jobs run in the GitHub environment `marketplace`. It requires the maintainer's approval, allows self-review because there is one maintainer, and blocks admin bypass. Its deployment policy must allow `main` as well as `v*`, because `Publish` runs from `main`. The jobs still build from the `ref` input.

| Secret | Where | What it is |
|---|---|---|
| `VSCE_PAT` | `marketplace` environment | Azure DevOps token: all accessible organizations, scope Marketplace > Manage |
| `OVSX_PAT` | `marketplace` environment | Open VSX access token |
| `JETBRAINS_TOKEN` | `marketplace` environment | JetBrains Marketplace permanent token |
| `DIST_PUSH_TOKEN` | Repository secret | Fine-grained token with `contents:write` on both dist repos. `GITHUB_TOKEN` cannot push to other repos |

To replace a token:

- **VS Code:** <https://dev.azure.com> > User settings > Personal access tokens. Classic tokens retire on 2026-12-01 (T68).
- **Open VSX:** <https://open-vsx.org> > Profile > Access Tokens. The token shows once.
- **JetBrains:** <https://plugins.jetbrains.com> > profile > My Tokens.

## Stores

These ids are permanent, and a published version number can never be reused.

| Store | Id | Listing |
|---|---|---|
| VS Code | publisher `candela`, name `candela-themes` | <https://marketplace.visualstudio.com/items?itemName=candela.candela-themes> |
| Open VSX | namespace `candela` | <https://open-vsx.org/extension/candela/candela-themes> |
| JetBrains | `com.candela.themes`, number `33084` | <https://plugins.jetbrains.com/plugin/33084-candela-themes> |
| Zed | `candela-themes` | none yet |
| Sublime | `Candela Color Schemes` | <https://packagecontrol.io/packages/Candela%20Color%20Schemes> |

- **Open VSX** shows a new upload as "Deactivated" for a few seconds.
- **JetBrains** answers an upload with `201` and `"approve": false`. The version is live only after a moderator clears it. The upload finds the plugin by `xmlId` from the generated `plugin.xml`.
- **Package Control** can show the old version for a while. That is lag. Do not publish again. It needs tags, not branches.
- **Zed** has no publisher API. `candela-theme` in its registry belongs to another author.

## Dist repos

Zed and Sublime install from committed files, but `build/` is not committed. `scripts/publish-extension-repos.js` copies the generated layouts to two repos and tags them, one commit per release. Never edit those repos by hand.

- <https://github.com/schovi/candela-themes-zed>
- <https://github.com/schovi/candela-themes-sublime>

The script also runs locally with `node scripts/publish-extension-repos.js [zed|sublime]`.

## Zed pull request

Zed needs one pull request to <https://github.com/zed-industries/extensions> for the listing and one for every later release.

1. In a fork, point the submodule `extensions/candela-themes` at the new tag of `candela-themes-zed`. Use the HTTPS URL, because Zed's CI cannot use SSH.
2. Set `version` for `[candela-themes]` in `extensions.toml` to the same version.
3. Run `pnpm sort-extensions`, commit, and open the pull request. Zed's CI publishes it after the merge.
