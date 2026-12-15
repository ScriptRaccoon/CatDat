---
name: release-notes
description: Write the title and the release notes for a version of CatDat, with its pull requests grouped by topic in the format of the previous releases. Use when asked to write or format release notes.
argument-hint: '[version tag, e.g. v1.28.0] (defaults to the latest version tag)'
disable-model-invocation: true
allowed-tools: Bash(git fetch origin *), Bash(git tag --list *), Bash(gh api repos/{owner}/{repo}/releases/generate-notes *), Bash(gh release list *), Bash(gh release view *), Bash(gh pr list *), Bash(gh pr view *)
---

# Release notes

Write the title and the release notes for a version, and give them in the chat. This skill is read-only: do not create or edit releases, tags, or files. The user creates the release.

Arguments: `$ARGUMENTS`

## Input

1. Run `git fetch origin 'refs/tags/v*:refs/tags/v*'` and list the version tags with `git tag --list 'v*' --sort=-v:refname`. The new tag is the one in the arguments, or else the latest one. The previous tag is the version tag before it.
2. Get the list of pull requests from GitHub. This only returns a text and creates nothing:

    ```
    gh api repos/{owner}/{repo}/releases/generate-notes -f tag_name=<new tag> -f previous_tag_name=<previous tag> -q .body
    ```

3. Get the labels with `gh pr list --state merged -L 100 --json number,title,labels`. Increase the limit if a pull request of the release is missing.
4. Read the description of a pull request with `gh pr view <number> --json title,body` when its title and label do not settle where it belongs, in particular when it has several labels or none. The commits and the diff are not needed.
5. Look at the latest releases with `gh release list -L 5` and `gh release view <tag>`. If their format has changed compared to this file, follow the releases.

## Sections

The label of a pull request determines its section:

| Label           | Section                |
| --------------- | ---------------------- |
| `feature`       | `## Features 🧪`       |
| `data`          | `## Database 🔋`       |
| `bug`           | `## Bugs 🐛`           |
| `refactor`      | `## Refactor 🧹`       |
| `infra`         | `## Infrastructure 💻` |
| `documentation` | `## Documentation 📚`  |

- Every pull request appears exactly once. If it has several of these labels, pick the one that fits its title and description best, i.e. its main purpose. For example, a renaming with the labels `feature` and `refactor` belongs to "Refactor", and a workaround for a failing deployment with the labels `bug` and `infra` belongs to "Infrastructure". If it has none of them, decide by the title and description.
- Ignore other labels, such as `high prio`.
- Use only the sections that the release needs. The order above is the default, but the section with the most important changes may come first.

## Grouping by topic

Split a section into subsections (`###`) when it has enough pull requests to form meaningful groups. This is mostly the case for "Database". The subsections depend on the release. Examples from previous releases:

- Database: "New structures", "New properties", "New results", "New proofs", "Proofs", "Duals", "Other".
- Features: "Features with database updates", for features that also change the data substantially (usually labeled `feature` and `data`). The other features are listed before it, without a subsection.

Choose other subsections when they describe the release better, e.g. a common topic of several pull requests. Do not split a short section, and avoid subsections with a single entry, except for a leftover "Other". Within a group, put related pull requests next to each other, and otherwise keep the order of the generated list.

## Format

- Copy each entry unchanged from the generated list: title, author, and link. If a title has a typo, mention it after the release notes instead of correcting it.
- Replace the heading "What's Changed" by the sections.
- If the generated list has a section "New Contributors", keep its entries under `## New Contributors 👋`, after the other sections.
- End with the comparison link under `## Full Changelog ⚙️`.

```text
## Features 🧪
* <title> by @<author> in <link>

### Features with database updates
* <title> by @<author> in <link>

## Database 🔋

### New structures
* <title> by @<author> in <link>

### New properties
* <title> by @<author> in <link>

## Refactor 🧹
* <title> by @<author> in <link>

## New Contributors 👋
* @<author> made their first contribution in <link>

## Full Changelog ⚙️
https://github.com/ScriptRaccoon/CatDat/compare/<previous tag>...<new tag>
```

## Title

The title has the form `<new tag> - <highlights>`. The highlights are the two or three most important topics of the release for a user of CatDat, in sentence case and without a final period. Name the topics concretely instead of "various improvements", and leave out bug fixes, refactorings, and infrastructure unless they are the main content. Read the descriptions of the candidates if their titles do not show how important they are. Examples:

- v1.27.0 - Proofs that link back, normed spaces, and spans
- v1.25.0 - Fill in missing proofs and add dual properties
- v1.19.0 - Free cocompletions and constituents of regular categories

## Output

1. The title, in a code block.
2. The release notes, in a `markdown` code block, ready to be pasted into GitHub.
3. Only if necessary, a short list of judgment calls: pull requests whose section was not obvious, and typos in titles.

Before replying, check that the release notes contain every pull request of the generated list exactly once.
