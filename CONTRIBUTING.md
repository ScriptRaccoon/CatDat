# How to contribute

There are three ways to contribute:

- [Use the suggestion form](#option-1-use-the-suggestion-form)
- [Create an issue](#option-2-create-an-issue)
- [Create a pull request](#option-3-create-a-pull-request)

## Option 1: Use the suggestion form

On most pages of CatDat, you will find a suggestion form at the bottom. Use it to contribute new data, report an issue, or make a suggestion. Submissions are reviewed before a GitHub issue is created automatically, which we then try to resolve or implement.

This option does not require any knowledge of GitHub or coding, making it accessible to everyone. It also does not require following any guidelines for adding new data (see below).

## Option 2: Create an issue

If you want to report a bug or submit a feature request, you can [**create an issue**](https://github.com/ScriptRaccoon/CatDat/issues/new). You will need a GitHub account.

## Option 3: Create a pull request

Create a [**pull request**](https://github.com/ScriptRaccoon/CatDat/pulls). You will need a GitHub account. The rest of this document explains how this works.

If you have not contributed to an open-source project before, GitHub's guide on [contributing to a project](https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project) explains all the steps, from forking the repository to opening the pull request.

### Local setup

You need to have [Git](https://git-scm.com/), [Node.js](https://nodejs.org/) and [pnpm](https://pnpm.io/) installed.

1. Fork `ScriptRaccoon/CatDat` on GitHub.
2. Clone your fork with `git clone https://github.com/{your_username}/CatDat.git`.
3. Change into the directory with `cd CatDat`.
4. Install dependencies with `pnpm install`.
5. Create the local database with `pnpm db:setup`.
6. Update the local database with `pnpm db:update`.
7. Start the local development server with `pnpm dev`.

### Adding and changing data

All data is stored in YAML files in the folder [/database/data](/database/data). The easiest way to get started is to copy the format of an existing file, such as [N.yaml](/database/data/categories/N.yaml) for categories. See [DATABASE.md](/DATABASE.md) for an overview of the database.

After a change, run

```sh
pnpm db:update
```

This updates the local database, deduces further properties, and tests the data. If it fails, the error message tells you what to adjust, for example malformed YAML, a contradiction, or a redundant assignment.

- With `pnpm db:update --watch`, the command runs whenever you save a file. While `pnpm dev` is running, the browser then reloads automatically.
- `pnpm db:text` is a faster alternative if you only change texts of existing entries, such as descriptions or proofs.
- If the local database is corrupted, or its schema has changed, recreate it with `pnpm db:setup`.

### Guidelines for new data

- **Proofs**: every claim needs a proof or a reference: satisfied and unsatisfied properties, implications, special objects, and special morphisms.
- **Few unknowns**: decide as many properties of a new structure as possible. Likewise, try to decide a new property for the existing structures, and connect it to other properties by implications.
- **No redundancy**: CatDat deduces properties automatically. If a category is complete, do not also record that it has a terminal object.
- **No duals**: CatDat also dualizes automatically. Do not add dual implications, and do not add the dual of an existing category, but assign the dual properties to the original one.
- **No equivalent categories**: do not add categories that are equivalent to existing ones.
- **Positive properties**: do not add negated properties. For example, instead of adding "large", record that a category does not satisfy "small".
- **Duals and counterexamples for new properties**: every new property needs a dual property, which may be the property itself, and at least one structure that does not satisfy it.

The [data guidelines](/.claude/rules/data-guidelines.md) explain the details, such as optional fields, exceptions, parents and children, and requirements of properties. You can look things up there when you need them.

### Writing proofs

The most important points are that a proof is correct, complete, and easy to follow for other mathematicians. The best way to get started is to look at some existing proofs and write yours in a similar way.

We also have a detailed [style guide](/.claude/rules/writing-proofs.md) for notation, LaTeX, links to proofs, and citations. It keeps the database consistent and is mainly used by the maintainers and by AI assistants. You do not need to know it to contribute: have a look if you are unsure about something, and the remaining details can be settled during the review of your pull request.

### Keep pull requests focused

Please keep each pull request small, since large pull requests are harder to review and to merge. Good examples are a single new category with its properties, a single new property, a missing proof, or an improved explanation. As a rule of thumb, do not add more than four categories or four properties at once, where a property and its dual count as one.

Here are some example pull requests:

- [Add category of compact Hausdorff spaces](https://github.com/ScriptRaccoon/CatDat/pull/160)
- [Add new property: locally finite](https://github.com/ScriptRaccoon/CatDat/pull/180)
- [Add the category of countable groups](https://github.com/ScriptRaccoon/CatDat/pull/171)

### Responsible use of AI

AI tools may be used for both code and data in this repository, as long as a human author takes full responsibility for the result.

- AI-generated code and data (proofs, structures, properties, implications) are accepted as long as they are readable, understandable, and have been checked thoroughly by you.
- You are the author: you must understand every line of code and every argument and be able to explain them, check every claim, link, and citation, and fix anything that is unclear, incomplete, or wrong before submitting it.
- AI may also be used to improve English writing (e.g. grammar, clarity, phrasing), particularly if you are not a native speaker.

In summary, treat AI as a productivity tool, not as a substitute for understanding or authorship.

For how proofs in CatDat relate to the literature and how AI is used for them, see [Proofs in CatDat](PROOFS.md).
