---
name: pull-request-description
description: Summarize the commits of the current branch as a pull request title and description, focusing on what changed rather than how it was implemented. Use when asked to write or draft a PR description.
argument-hint: '[optional base branch or additional context] (base defaults to main)'
disable-model-invocation: true
allowed-tools: Bash(git log:*), Bash(git diff:*), Bash(git merge-base:*), Bash(git branch:*), Bash(git rev-parse:*), Bash(gh pr list:*), Bash(gh issue view:*), Bash(pnpm db:combinations:*), Read, Grep, Glob
---

# Pull request description

Write a title and description for a pull request of the current branch.

Arguments: `$ARGUMENTS`

## Input

- The base branch is `main`, unless the arguments name another one. Other argument text is additional context, such as an issue the PR belongs to.
- Collect the commits with `git log --reverse <base>..HEAD` (full messages) and the overall changes with `git diff --stat <base>...HEAD` and `git diff <base>...HEAD`. If there are no commits, say so and stop.
- The commit messages are only a starting point. Read the diff to understand what each change does for the reader, and summarize the branch as a whole: drop changes that were reverted or reworked in later commits, and merge commits that belong to the same change.
- If a commit message or the arguments mention an issue or PR (`#123`), you may look it up with `gh issue view` to get its context.
- If the branch adds structures, run `pnpm db:combinations <id> [<id> ...]` with their IDs (on a database built from the branch) to find the combinations p ∧ ¬q that only they witness. List these combinations in the description, e.g. in a section "New combinations".

## Focus

The description says **what** has changed, not **how**. The "Files changed" tab already shows the implementation, so skip internals:

- Describe changes as a user, contributor, or maintainer of CatDat experiences them: new or changed pages and UI, new data and mathematical results, new or changed scripts and commands, changed conventions or YAML format, changed tests and checks, fixed bugs.
- Leave out renamed variables, refactored functions, moved or extracted components, internal helpers, type changes, and similar details, unless the refactoring is the point of the PR. In that case, state its purpose and effect in a sentence or two.
- Name files, commands, folders, or settings only when the reader needs them, e.g. a new `pnpm` script, a new folder contributors must use, or a new YAML field.
- For data changes, list what was added (structures, properties, implications) and the notable new results, e.g. which properties are now decided for which structures, or which redundant assignments were removed. Write structures as described in "Notation of structures" below.
- Never prove or sketch mathematical results in the description, and do not say how they are derived (no "by the dual of Corollary 3", "since it is finitely coaccessible and thin", "via cardinalities"). Proofs are part of the changes. State results only: "every direct category has cosifted limits", "**FI** is a dual generalized variety, but not a generalized variety".
- Do not mention documentation updates (`CLAUDE.md`, `CONTRIBUTING.md`, `DATABASE.md`, ...) that merely describe the PR's own changes, since new features are always documented. Mention documentation only when it is the point of the PR or states a new rule or convention.
- For UI changes, add a placeholder `<!-- screenshots -->` where screenshots would help, since the user adds them manually.

## Notation of structures

Use one form for all structures in the whole description, including tables and lists: the notation shown on the page, never the ID. Do not mix `` `Set_arrow` `` with `**Sh**(X)`.

- Names of categories are bold, variables and other symbols are plain text, and sub- and superscripts use HTML: `**Set**<sup>&rarr;</sup>`, `**Ab**<sub>fg</sub>`, `**Vect**<sub>K</sub>`, `**Sh**(X,**Ab**)`, `R-**Mod**`, `BG`, `(**Ab**, ⊗, Z)`.
- If a structure has a `condition`, add it in words: "BG for finite G", "R-**Mod** for a division ring R".
- Write an ID in code formatting only when the ID itself is the subject, e.g. when it was renamed.
- Before printing the description, check every structure in it against these rules.

## Style

Match the style of previous PRs in this repository (`gh pr list --state merged --limit 10 --json title,body` shows examples):

- **Title:** short, in sentence case, describing the change, without a trailing period and without prefixes such as `feat:`.
- **Description:** start with one or two sentences, usually beginning with "This PR ...", that state the overall change and, if applicable, the issue it resolves or the PR it continues. Write `fixes #135` only for a bug or an urgent issue; for a feature request, write e.g. "This PR resolves #392 and adds ...". For a continued PR, write `continues #424`.
- For a small PR, those sentences are the whole description. For a larger one, add sections with `##` headings (the highest level; `###` only for subsections) in sentence case, and bullet lists, optionally with bold labels in sentence case (`- **New script:** ...`).
- Be concise. Do not pad the description with motivation the reader already knows, test instructions, or checklists. Do not mention that the description was generated.

## Output

Print the title in its own fenced `text` code block, so that it can be copied separately, and then the description in a fenced `markdown` code block, ready to paste into GitHub. Never put the title into the description. Do not create the PR, push, or edit any files.
