---
paths:
    - 'database/data/**'
    - 'content/**'
---

# Data guidelines

This is the reference for the data of CatDat, i.e. the YAML files in [database/data/](../../database/data/). New contributors do not need to know all of it, see [CONTRIBUTING.md](../../CONTRIBUTING.md). The rules for proofs, descriptions, and content pages are in [writing-proofs.md](writing-proofs.md).

## YAML files

Use existing files as templates: [N.yaml](../../database/data/categories/N.yaml) for categories, [abelianization.yaml](../../database/data/functors/abelianization.yaml) for functors, `category-properties/*.yaml` for properties (one property per file), and `category-implications/*.yaml` for implications (a list of related implications per file). Property and structure references use the human-readable property ID, e.g. `finitely cocomplete`.

- Enable word wrap in the editor.
- Strings may contain LaTeX and HTML, e.g. links (`<a>`), italic text (`<i>`), and ordered lists (`<ol>`).
- Use single-quoted strings (`'...'`) for values containing `:`, see [Cat.yaml](../../database/data/categories/Cat.yaml). If such a value also contains a single quote (e.g. `$x'$`), use a `>-` block instead of escaping the quote as `''`, which is hard to read and to copy elsewhere.
- Use `>-` for multiline text, not `|-`. Single line breaks are ignored when rendered, which helps to format longer texts and HTML lists, see [core-thin.yaml](../../database/data/category-properties/core-thin.yaml). An empty line starts a new paragraph, see [Ab_fg.yaml](../../database/data/categories/Ab_fg.yaml).
- `pnpm cspell` checks the spelling. Add legitimate words, such as names of authors, to [.cspell.json](../../.cspell.json).
- When renaming a structure or property, rename it in [history.json](../../shared/history.json) as well. New entries are added automatically.

## Optional fields

- `keywords` (list of strings) on structures and properties: alternative names a user would search for, e.g. `posets` for `Pos`, `aleph1-accessible` for `ℵ₁-accessible` (no special characters needed), or `tripleable` for `monadic`. Only terms that identify the structure or property, not related concepts. All search inputs match keywords like the `name` (for properties: the ID): each query word separately and in any order, as the beginning of a word, ignoring case, accents, apostrophes, and hyphens, and tolerating small typos. Hence no keywords for spelling, singular/plural, or hyphenation variants, and none whose words all occur in the name or together in another keyword.
- `alternative_notation` on structures: another notation for literally the same structure, e.g. `\DiGraph` for `\Bin`. Structures that are only equivalent or isomorphic are mentioned in the description instead, e.g. `\CompHausAb` for `\Ab^{\op}`.
- `condition` on structures, placed after `notation`: the assumption on a parameter that distinguishes the structure from others with the same notation, typically children of a parameterized structure, e.g. `$G$ finite` for the child of `BG`. The app shows it in parentheses after the notation; the notation itself stays unchanged. Categories and symmetric monoidal categories must have pairwise distinct notations together with their conditions (enforced by the schema).
- `parent` and `has_strict_parent` on structures: see [Parents and children](#parents-and-children).
- `related` on structures: not the parent or the children, since the page links them anyway.
- `related` on properties: shown in file order. First the constituents (X and Y if the property is defined as "X and Y"), then close relatives, then the other properties mentioned in the description, then the rest. Keep families together (all variants of copowers, then all variants of coproducts); do not sort alphabetically. Keep the lists of dual properties analogous.
- `requires` on properties, placed before `related`: see [Requirements](#requirements).
- `check_redundancy: false` on property assignments and implications: see [Redundant assignments](#redundant-assignments) and [Redundant implications](#redundant-implications).
- `universal_constructions`, `special_objects`, and `special_morphisms` on categories: the possible keys are listed in [config.yaml](../../database/data/config.yaml), e.g. `terminal object`, `projective objects`, and `regular monomorphism`. The keys of universal constructions are IDs of category properties, those of special morphisms are IDs of morphism properties.

## Structures

- **Reduce unknowns**: decide as many properties as possible. The page of a structure shows its unknown properties, and the [page with missing data](https://catdat.app/missing) lists the structures that have any.
- **New combinations**: structures that satisfy a property p, but not a property q are especially valuable if no other structure in the database does this (see `/missing` and `db:combinations`). Prefer categories that appear in mathematical practice; artificial ones (exotic deloopings, ad hoc monoids) have low priority.
- **No duplicates**: do not add the dual of an existing category, but assign the dual properties to the original. Do not add categories that are equivalent or isomorphic to existing ones, except when this matters for non-invariant properties such as being skeletal. Mention non-trivial equivalences in the description of the existing category.
- **Universal constructions, special objects, and special morphisms**: for each new category, try to specify its universal constructions (terminal object, products, exponentials, subobject classifier, ...), its special objects (projective and injective objects), and its special morphisms (isomorphisms, monomorphisms, epimorphisms, regular monomorphisms, regular epimorphisms). A universal construction can only be described if the category satisfies the corresponding property (`db:test` checks this). Satisfied properties without a description are shown with a question mark and listed on `/missing`, unless other descriptions cover them (see [universal-construction-coverings.ts](../../src/lib/server/universal-construction-coverings.ts)): products cover finite products, and a terminal object and binary products together cover finite products. Describe a covered construction separately only if its description is simpler or different, e.g. finite coproducts next to coproducts in [CRing.yaml](../../database/data/categories/CRing.yaml).

## Parents and children

A structure is a child of another one, its `parent`, if it arises from the parent, up to equivalence, by specializing the parameters of the parent, e.g. `G-Set` → `Z-Set`. The description of the child names the special case. `has_strict_parent` is required together with `parent` and placed after it:

- `true` if the child literally is a special case of the parent, with the same objects and morphisms. For example, `BG_f` is the special case of `BG` where the group is finite. The child inherits all properties.
- `false` if the child is only isomorphic or equivalent to a special case. For example, `Ab` (parent: `R-Mod_non_ss`) is isomorphic to the category of modules over the integers, and `Set_arrow` (parent: `Sh(X)`) is equivalent to the category of sheaves on the Sierpiński space. The child only inherits properties that are invariant under equivalences. Assign the others (e.g. `locally small`, `skeletal`, `strict`) to the child, with a proof for its own objects and morphisms, unless they can be deduced.

In both cases, the child inherits the descriptions of universal constructions, special objects, and special morphisms. Override those that do not literally apply to the objects and morphisms of the child, with the comment `# we override the descriptions from the parent <ID>` at the top of the section.

## Property assignments

- **Proofs for every claim**: satisfied and unsatisfied properties, implications, special objects, and special morphisms all need a proof or reference. Put reusable lemmas and proofs that require lemmas into a `content/` page and link to it; long proofs alone are fine in the YAML files.
- **Order of assignments**: assignments are shown in file order, so list trivial and easy properties first and group closely related ones.

### Redundant assignments

Only assign properties that cannot be deduced from other assignments or inherited from the parent. For example, if a category is complete by a direct proof, do not also record that it has a terminal object. `db:test` reports redundant assignments. Remove them, or mark them with `check_redundancy: false` if they are deliberately kept, see [Man.yaml](../../database/data/categories/Man.yaml).

Unsatisfied properties are almost always removed. A satisfied property may be kept if

- its proof is trivial anyway, e.g. that a category is pointed,
- its proof is insightful,
- its proof constructs (co)limits or other objects that are used later,
- its proof establishes an intermediate result that is used later, or
- the automatic deduction would be overly complex.

Use this rarely. Ask whether a reader would expect the fact to be listed with a short proof: "left cancellative" for `FI` stays, since its deduction is a long detour. If an assignment is only kept because another proof cites it, move its argument into the citing proof and remove it.

## Properties

- **Reduce unknowns**: when adding a property, try to decide it for all existing structures, and include implications connecting it to existing properties, so that it is deduced for most of them. Its page shows the unknown cases. For the structures listed under `decided_structures` in `database/test-data/config.json`, deciding every property is mandatory. Also add the property to the files in `database/test-data/expected/`, at any position, since `db:update` sorts them.
- **Dual properties**: every property needs a dual property, which may be the property itself. If it is not in the database yet, add it as well.
- **Positive properties only**: never add negated properties (e.g. "large" for "not small"); record them as unsatisfied instead. Every category property must hold for the trivial category, and every functor property must hold for identity functors.
- **Counterexamples**: every new property needs at least one structure that does not satisfy it. If none exists yet, add one.

### Requirements

The definition of a property often presupposes another one: a category with pullback-stable coproducts must have coproducts in the first place. P requires Q if Q asserts the existence of data that is unique up to isomorphism (limits, colimits, other universal constructions, zero morphisms, adjoint functors, Hom-sets), and the definition of P is "Q, and R", where R refers to this data. Conjunctions of conditions are not requirements: Grothendieck abelian does not require abelian.

- List requirements under `requires`, in both dual property files (`db:test` checks that they are dual), and never under `related` (schema check). See [pullback-stable coproducts.yaml](../../database/data/category-properties/pullback-stable%20coproducts.yaml).
- They are used to deduce unsatisfied properties, but never satisfied ones: every structure with P must get Q from an assignment or another deduction (`db:test` checks this). Such an assignment of Q is not redundant.
- The proof of P links to the proof of Q instead of establishing Q in passing.
- An implication concluding P must also yield the requirements of P, if necessary as additional conclusions with `check_redundancy: false`, see `pretopos_definition` in [topos.yaml](../../database/data/category-implications/topos.yaml).

## Implications

- **Atomic implications**: do not add implications that follow from others. For example, "complete ⟹ finite products" follows from "complete ⟹ finitely complete" and "finitely complete ⟹ finite products". This also applies to single conclusions of an implication and to single directions of an equivalence. When adding an implication, check whether it simplifies existing ones.
- **Equivalences** only if no conclusion of the direction $\Rightarrow$ can be deduced already. Otherwise, add the implications in both directions separately, without the deducible conclusions.
- **No dual implications**: dualization is automatic. If "finitely complete ⟹ pullbacks" is there, "finitely cocomplete ⟹ pushouts" is not needed. Prefer the "limit" variant over the "colimit" variant, unless the literature focuses on the latter.
- **Undecidable implications**: an implication that can neither be proven nor refuted in ZFC is marked with `is_undecidable: true` (one assumption, one conclusion, no other fields, a proof of the independence); for categories, it goes into [undecidable.yaml](../../database/data/category-implications/undecidable.yaml). It is not used for deductions and is dualized automatically.

### Redundant implications

`db:test` reports an implication if one of its conclusions, or one direction of an equivalence, follows from the other implications. Usually, it should be removed. Keep it only if

- it states a definition or a standard characterization from the literature,
- it lists a requirement of one of its conclusions (see above), or
- removing it would lead to an overly complex automatic deduction.

For example, `ccc_no_strict_terminal` ("cartesian closed + strict terminal object ⟹ thin") can be deduced via natural numbers objects, one-way categories, and core-thin categories. But its direct proof takes three lines, and many deductions use it. Implications that are kept are marked with `check_redundancy: false`.
