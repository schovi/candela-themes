# Backlog

All open work, one file per task. Finished tasks are listed in [DONE.md](DONE.md); their files are deleted.

| File | What |
|---|---|
| `README.md` | Open tasks in priority order. Status and order live only here |
| `tasks/T<N>-*.md` | One file per open task. Format: [TEMPLATE.md](TEMPLATE.md) |
| `DONE.md` | Finished tasks with date and result |
| `IDEAS.md` | One-line ideas, and rejected ideas |

## Lifecycle

- **Idea**: one line in `IDEAS.md`. It becomes a task when the user asks for it.
- **Needs a decision**: the task lists options and a recommendation. Do not choose for the user. Write the answer and its date into the task, then move the row to Ready now.
- **Ready now**: implement it. The same commit records any lasting choice in `docs/decisions.md`, updates the doc that owns the topic, deletes the task file, removes its row here, and adds a row to `DONE.md`.
- **Blocked**: waits on an outside fact, named in Needs.

## How to pick a task

1. Take the first Ready now row whose Needs are met.
2. Read the task file, then the docs that `AGENTS.md` names for the paths it touches.
3. Implement it, run the checks in `AGENTS.md`, and commit.

IDs are stable and never reused. The next free ID is T72.

## Ready now

| ID | Task | Tags | Needs |
|---|---|---|---|
| [T68](tasks/T68-vscode-publish-auth.md) | Move VS Code publishing off the Azure DevOps token | release | User access to Azure and the `marketplace` environment |
| [T71](tasks/T71-app-test-esbuild.md) | Declare `esbuild` for the app tests | app | |
| [T67](tasks/T67-obsidian-community-theme.md) | Publish Candela in the Obsidian theme directory | packaging | User approval for the public repo and pull request |

## Needs a decision

| ID | Task | Tags | Needs |
|---|---|---|---|
| [T70](tasks/T70-t3-ember-names.md) | Final names for the T3 Ember pair | palettes | Two theme names, before branch `t3-ember-pair-and-app-pane` merges |
| [T46](tasks/T46-protect-main.md) | Protect `main` without breaking the release push | release, github | One of three options |

## Blocked

| ID | Task | Tags | Needs |
|---|---|---|---|
| [T69](tasks/T69-zed-registry-listing.md) | List Candela in the Zed extension registry | packaging | Review of [zed-industries/extensions#6926](https://github.com/zed-industries/extensions/pull/6926) |
