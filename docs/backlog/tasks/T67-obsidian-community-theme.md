# T67 · Publish Candela in the Obsidian theme directory

| Field | Value |
|---|---|
| Tags | packaging |
| Source | Split from the Obsidian package task (T59), 2026-08-10 |

## What & why

Users can install Candela from Obsidian's own theme browser. The browser lists themes that have a public repo and a matching release. GitHub Releases has carried the Obsidian package since v1.2.0.

## Spec

- Create the public repo `schovi/candela-themes-obsidian`, named like the other dist repos. Put the generated `Candela/` files at its root with README and license.
- Create a GitHub Release whose tag matches the manifest version.
- Open a pull request to `obsidianmd/obsidian-releases` that adds Candela to `community-css-themes.json`. Read the current submission rules first.

Excluded: automatic updates of the new repo. Consider that after the listing is accepted.

## Acceptance criteria

- The repo holds an installable theme at its root that matches the released Candela version.
- The matching release makes the theme files available to Obsidian.
- The directory pull request passes its automated checks and is open for review.
- `docs/release-runbook.md` lists the channel, the repo and the pull request.
