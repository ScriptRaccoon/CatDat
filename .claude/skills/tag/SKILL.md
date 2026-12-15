---
name: tag
description: Create the next version tag by incrementing the minor version of the latest one, and push it to origin. Use when asked to tag a new version of CatDat.
disable-model-invocation: true
allowed-tools: Bash(git fetch origin *), Bash(git branch --show-current), Bash(git rev-parse *), Bash(git tag *), Bash(git push origin v*)
---

# Tag

Create the next version tag `v1.x.0` on the current commit of `main` and push it to origin. Invoking this skill is the permission to do both, so do not ask for confirmation.

## Checks

1. Run `git fetch origin main 'refs/tags/v*:refs/tags/v*'`.
2. Stop without creating a tag, and say why, if one of these conditions fails:
    - The current branch is `main` (`git branch --show-current`).
    - `HEAD` and `origin/main` are the same commit (`git rev-parse HEAD origin/main`).
    - The commit has no version tag yet (`git tag --points-at HEAD --list 'v*'` is empty).

Uncommitted changes do not matter, since they are not part of the tag.

## Tag

1. Find the latest version tag with `git tag --list 'v*' --sort=-v:refname`. The filter is necessary because the repository also has `deploy-*` tags, which are created by the production deployment.
2. Increment the minor version and set the patch version to 0, e.g. `v1.28.0` becomes `v1.29.0`.
3. Run `git tag <tag>` (a lightweight tag, like the previous ones), and then `git push origin <tag>`. Push only this tag, never `--tags`.
4. If the push fails, delete the local tag with `git tag -d <tag>`, so that the skill can be run again, and report the error.

## Output

Reply with the new tag only, or with the reason why no tag was created. Do not create a release.
