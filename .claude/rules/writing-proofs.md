---
paths:
    - 'database/data/**'
    - 'content/**'
---

# Writing proofs

This is the style guide for proofs, descriptions, and content pages in CatDat. New contributors do not need to know all of it, see [CONTRIBUTING.md](../../CONTRIBUTING.md). AI assistants follow all of it. Knowing the rules is not enough, check the text against them.

1. **Before writing**, read [content/conventions.md](../../content/conventions.md). In short: `f_*(A)` and `f^*(B)` for direct images and preimages, `\im(f)` for the image of a map, `\card(X)` for cardinalities, `|X|` for underlying sets and spaces, `[x]` for elements of quotients.
2. **After every edit**, also of a single sentence, go through [Part 1](#part-1-check-after-every-edit) for the whole proof, not only for the changed sentence. Checking the rendering, `db:test`, and `cspell` does not replace it. AI assistants do this before replying.
3. **When you write or change** a link, a citation, a display, a content page, or a description, check the corresponding section of [Part 2](#part-2-look-up-when-needed).

Formulas are shown here as LaTeX source, since GitHub does not know the macros of CatDat.

Readers are professional mathematicians. They know groups, rings, modules, topological spaces, and basic category theory (limits, adjunctions, the Yoneda lemma, ...). More specialized notions are defined or linked. Readers of an entry on a specialized topic also know its basics, e.g. commutative algebra in a proof on schemes.

This decides which notions need no definition, not how many steps are written. Every proof must be checkable line by line by a reader who does not fill in gaps in their head. Aim for the precision of a proof assistant such as Lean: every step is written down and justified. Present it as prose with formulas, not as a formal script.

## Part 1: Check after every edit

### Letters and names

**Every letter needs a reason.** Go through all letters of the proof and ask "why this letter?". If there is no answer, the letter is random and has to be changed. Good answers are:

- It matches its object: `x, x' \in X`, `p \in P`, `U \subseteq X` and `V \subseteq Y`, a lift `\tilde{f}` of `f`.
- It continues a run that starts at a natural place: `a,b,c \in R`, `f,g,h`, `i : A \hookrightarrow B` and then `C`, `D`.
- It shows how objects are related when there are many of them: `Y' \subseteq Y`, its preimage `X' \subseteq X`, and the restriction `q' : X' \to Y'` of `q`.
- It is the usual letter for this role: scalars `\lambda, \mu`, index sets `I, J`, indices `i, j` (not `k, l`), test objects `T`, coproduct inclusions `\iota_A : A \to A + B`. If a usual letter clashes with another name (indices `i` and a monomorphism `i_1`, giving `i_i`), rename the other object (`m_1`), not the index.
- CatDat already uses it. Search `database/data/` and `content/` before naming a standard morphism or construction. For example, the unique morphism `X \to \Spec(R)` is `\pi_X`.

**Objects and sets are uppercase**: objects of a category and sets (also subsets, such as `S \subseteq \IN`) are `A, B, X, Y, T, S`, never lowercase letters such as `f : c \to d` or `S(x)` for an object `x`. Lowercase letters denote elements and morphisms. Spaces, such as topological and metric spaces, are `X, Y` first; do not use `A, B, C` for a space while `X` or `Y` is free. Exceptions are the indices `i, j` of a diagram `D : \I \to \C`, and fixed names of concrete objects, such as `0` and `1` in the walking morphism or `[n]` in `\Delta`.

Examples of random letters: `t : X \to \Spec(R)`, a single element `c \in P` when neither `a` nor `b` occurs, `M` for an index set. A letter is also wrong if it suggests something else, e.g. `a` for a homomorphism out of a ring `A`.

Moreover:

- **Transition morphisms** of a diagram `D : \I \to \C` are `D(i \to j)`. If one is used repeatedly, name the index morphism `v : i \to j` and write `D(v)`.
- **One object, one name**: an object that is mentioned twice gets a name, not two descriptions: "the prime ideal `\p_\infty` of maps that are eventually `0`" and later "since `\p_\infty` is not principal". Not: "the prime ideal of maps that are eventually `0`" and later "the ideal of maps with finite support".
- **No superfluous names**: objects and morphisms used only once get no name, and morphisms in a diagram that are never mentioned get no label. Often words are enough: "fixes all other elements". The mark `!` for unique morphisms (`@>{!}>>`) is not a label and stays. This rule does not apply to maps in a computation (next item).
- **Name the maps of a computation**: every map that a proof composes or compares with others gets a name with source and target where it is introduced, including inclusion maps, colimit maps, corestrictions, and maps given by an identity map. Facts about these maps are then equations that the proof can manipulate, e.g. `c_S \circ j_K = \iota_K`. Not: maps described in words, such as "Composed with `\tau_S`, the map `U \to K` given by `|\pi_X|` becomes the restriction of `|\pi_X|` to `U`", which leaves the computation to the reader.
- **No omitted parameters**: if the proof compares instances of a notation that drops a parameter, name the parameter: "the restriction of `\underline{\IF_2}` on `T` to `U` is `\underline{\IF_2}` on `U`". Use a subscript only if it stays readable (not `\underline{\IF_2}_{|\Spec(R)|}`).
- **Bound letters** in a local formula may be reused later in the proof.
- **Parallel parts reuse letters**: letters introduced inside a claim, step, or case are local to it. The next part uses the same letters for objects in the same role, not new ones. Not: `j : B \hookrightarrow X` in Claim 1 and `k : C \hookrightarrow X` in Claim 2 for the test monomorphisms.

### Terms and symbols

- **Sets**: "set" has one meaning; larger things are collections. Not: "small set", "large set", "a (small) group", "proper class". A group, ring, or space has an underlying set by definition; a "large group" is defined like a group, with a collection instead of a set. The terms defined in [content/foundations.md](../../content/foundations.md), such as "small collection" and "small category", are fine, and so is "equivalence class".
- **Properties of collections**: a property of a collection is stated for the collection, not for its elements: "the collection of subgroups is totally ordered". Not: "they are totally ordered".
- **No conditions in parentheses**: state the condition or omit it. Not: "a (finite) group", "(small) products", which leave open whether the condition is required.
- **Usual meanings**: no extra properties built into terms. "Compact" does not include "Hausdorff"; write "compact", not "quasi-compact", also where a source says "quasi-compact" (explained in [content/conventions.md](../../content/conventions.md#no_hidden_assumptions)).
- **Inclusions**: `\subseteq`, or `\subsetneq` if proper. Not: `\subset`.
- **Isomorphisms**: `A \cong B` is a statement, not a morphism. Write "an isomorphism `A \to B`" and `A \xrightarrow{\sim} B \hookrightarrow C`. Not: "an isomorphism `A \cong B`", `A \cong B \hookrightarrow C`.
- **Direction of isomorphisms**: the map that witnesses "`A` is isomorphic to `B`" is introduced with source and target, e.g. "via the map `\IN \to \Sub(\{\ast\})` that maps ...". Not: "the isomorphism maps `0` to `\bot`", which suggests a map `A \to B` and speaks of "the isomorphism" before it is shown to be one.
- **Identities**: `\id` is only for identity morphisms, indexed by the object: `\id_{(X,R)}`. A morphism `(X,R) \to (X,S)` is "given by" or "induced by" the identity map of `X`. Not: `\id_X : (X,R) \to (X,S)`.
- **Subobjects and quotients** are morphisms: "the smallest quotient `X \to Q`". Not: "the smallest quotient `Q`".
- **Pullbacks** are squares or fiber products `A \times_C B`. Use the pasting law for several squares. Not: "the pullback of `m \circ n` along `m` is `n`" as an argument, and never "the pullback of `X`" or "pulling back along `g`": always name the morphism that is pulled back and the one along which it is pulled back ("pulling back `\iota_1` and `\iota_2` along `g`"). A square is written as follows (labels are optional):

    ```latex
    $$\begin{CD} A \times_C B @>{p_B}>> B \\ @V{p_A}VV @VV{g}V \\ A @>>{f}> C \end{CD}$$
    ```

- **Spaces with the same points**: if two spaces have the same underlying set or a continuous bijection between them (a set with two topologies, a space and its k-ification), every statement on openness, closedness, compactness, or continuity names the space it refers to, and elements and subsets are moved between the spaces only along a named map, with `f_*` and `f^*`. Define a space that is not literally a set with a topology by a universal property with its comparison map: `k(S)` as a colimit with `c_S : k(S) \to S`, not "the space with the same underlying set in which ...".
- **Formulas instead of long sentences**: "`\varphi^{-1}(\underline{\IF_2}) \cong \underline{\IF_2}`", not "The inverse image under `\varphi` of the constant sheaf ... is the constant sheaf ...".
- **Preservation** refers to existing limits: "preserves connected limits". Not: "preserves all connected limits that exist in `\C`".
- **Functors**: `F(G(X))`, not `FG(X)`; `\Hom(X,-)`, not `h_X`, `h^X`, or `y_X`, which hide the variance.
- **Initial and terminal objects** of a specific category are the specific objects: the set `\{\ast\}` in `\Set`, the trivial category `\1`, the terminal object `T` of a presheaf category. Only abstract ones, monoidal units, and the zero and trivial objects of algebra may be called `0` and `1`.
- **Assumptions** are stated where they are used, e.g. "a local commutative ring `T`" (in this word order), "a finite graph". Not: global conventions such as "All rings are commutative" or "All graphs are finite".
- **Structures** are written with the data that the proof uses, from the beginning: "Let `(X,d_X)` be a metric space" if the metric is needed, "an algebra `(S,\alpha)`" if the structure map is needed. Not: data that appears out of nowhere later ("the metric of `X`", "the map that belongs to `S`").
    - Metric spaces: usually `(X,d_X)`, since most proofs need the metric. Constructed spaces are pairs as well: `(X/{\sim},\bar{d})`, `(\IQ,d) \hookrightarrow (\IR,d)`, not "the set `X` with the induced metric". A single letter with the underlying set `|X|` is fine in the occasional proof that does not need the metric. The terminal object may be written `\{\ast\}`.
    - (Pre)ordered sets: `(X,\leq)`, diagrams `i \mapsto (X_i,\leq)`, orders as relations, e.g. the discrete order `(\{0,1\},=)`. Concrete ordered sets that show their order stay as they are (`\{0 < 1\}`, `[n]`, `\{\ast\}`), but never write `x \in [n]`.
    - Locally ringed spaces and schemes: `|f|(x)`, `|f|^*(V)`, `f^\sharp_x`. `X` and `f` never stand for the underlying space or map: `X = (|X|,\O_X)`, not `(X,\O_X)`. The same holds in words: "`\Spec(A)` has a single point", not "is a one-point space". A morphism may be defined as a pair of a continuous map and a sheaf map.

### Reading order

Read the proof from top to bottom, and stop at every sentence that cannot be understood yet.

- **Declared nearby**: every symbol is declared in the same proof, directly before its first use, with source and target for morphisms. Not: in the introduction of the page, or several steps too early. Exception: notation used in several results of a content page is declared once in its introduction, after the description of the topic, e.g. "For every `R`-scheme `X`, we denote by `\pi_X : X \to \Spec(R)` the unique morphism of `R`-schemes.", and not again in the results ("let `P` be projective" before an auxiliary step that does not use `P`). Check this again after inserting a step: a claim inserted after a definition that it does not use goes before the definition.
- **Name next to definition**: each name stands directly next to what it denotes: "`\bot` given by `\{\varnothing\}`, `S_0` given by `\{\varnothing,\{0\}\}`, ...". Not: a list of names followed by a list of definitions with "respectively", in which the names appear before their definitions.
- **Only defined terms**: use the notation the proof has introduced, not undefined phrases for it: "`x \in N_*(\{b\})`" for a relation `N`, not "the image of `b` under `N` contains `x`".
- **Declared once**: do not declare again what is already fixed.
- **Existence first**: "There is a terminal coalgebra by ...; we denote it by `(T,\beta)`." Not: "We define `(T,\beta)` as the terminal coalgebra. It exists by ...".
- **Reasons first**: justify a display by the sentences before it, not by a "since ..." after it. A reason adds information; it does not restate the claim or repeat a definition.
- **Minimal reasons**: a reason names only what is needed. Mark what holds for free with "automatically": "automatically local, since `\IF_2` is a field", not "since `\IF_2` is a field and `\O_{X,x} \neq 0`".
- **No hidden reasons**: a reason is a statement, not an adjective. Not: "Hence, the compact Hausdorff space `T` is metrizable.", which repeats known facts and leaves the reader to guess why they are mentioned and which theorem uses them.
- **Idea first**: state the claim or the key idea, then the details ("We claim that ... To see this, ..."). Guide the reader: every paragraph of a proof starts with its goal ("We first determine `\Sub(X)`.", "We show that `A` has no complement."); a bare sequence of arguments is not enough. An idea tells the reader why the argument works; a summary of the coming steps is not an idea. Explain a recursion, with its start, before writing it down.
- **Classifications first**: a proof that uses classifications of special objects or morphisms starts with them, in general as the linked proofs state them, or with the direction that is used: "The projective objects of `\Top` are the discrete spaces (proof).", "Every non-empty set is injective in `\Set` (proof)." Not an instance: "The set `\{0,1\}` is injective in `\Set` (proof).", which reads as if the linked proof were about this set. They reduce the claim to concrete conditions (discrete, non-empty, surjective), so the reader knows from the start what is checked; if the reduction is not evident, say what remains: "Thus, it suffices to show that `\IZ^2` is not a free group." The rest only checks these conditions and does not translate them back: "The singleton space `\{\ast\}` is discrete, but `[0,1] \times \{\ast\} \cong [0,1]` is not." Not: "... is not discrete and hence not projective." A classification used only in the final step may stay there: "But `D(\{0,1\})` is not indiscrete and hence not injective in `\Top` (proof)."
- **Linear steps**: prove what you announce, and nothing else in between. If a statement needs an auxiliary statement, prove that one first as its own step. "We claim that `S` is dense. In fact, ... This proves the claim. Next, `S` is not locally compact, since ...". Not: "We show that `S` is not locally compact. Let `n \in \IN`. ... Hence, `S` is dense. ..."
- **Mark claims and arguments** in running text: a statement that is proved afterwards starts with "We claim that" or "We show that", and its proof with "To see this,", "In fact,". Otherwise, the reader takes the claim for a consequence of what came before and stops at it, and the next sentence reads as part of the claim.
- **No nested announcements**: inside a claim or step that announces a goal ("We first show that ..."), do not announce a further claim. If an auxiliary statement is needed, split the part into steps, each with its own goal, in the order in which they are used.
- **Imply, then conclude**: if one fact follows from another one in the same sentence, derive it: "there is some `x \in R_*(A) \setminus R_*(A \setminus \{a\})`, i.e. ... Thus, `x` is related to `a`, but to no other element of `A`". Not: several facts followed by "so that" and a conclusion whose derivation the reader has to find. Drop facts that the derivation does not need.
- **Announce later results**: "We will see that ...", "as we will prove below". Not: a bare statement that is only proved later.
- **Natural prose**: write as a mathematician would. Take the object in question and see what it can be ("Let `C` be a complement. Then `C` cannot contain ..."), instead of convoluted sentences such as "so that it is a common lower bound of each of them with". Do not repeat the wording of a nearby sentence.
- **Announce stronger statements**: if the proof moves on to a more general or stronger statement than the one needed, say so: "More generally, we show this for every finite group `G`.", "In fact, ...", "We even prove that ...".

### Completeness

- **Nothing is omitted**: for every "define", "there is a morphism", "natural", "homeomorphism", ... the verification is there: well-definedness, functoriality, naturality, continuity, that the inverse is an inverse. Include degenerate cases (the empty set, the zero ring, coinciding elements).
- **No "clearly"**, "obviously", "it is easy to see", "this is clear": write the argument. "This is trivial." is fine as the whole proof of a trivial assignment. Some old proofs still contain these phrases; do not take them as a model.
- **Calculations are written out**. The reader does not calculate in their head. Every equation in a chain has a reason. This includes equalities of maps: compute them as composites of named maps or at an element, and name the equations used beforehand ("Using `\tau_S = \iota_S \circ c_S` and `c_S \circ j_K = \iota_K`, we compute ..."). A sentence that only describes what two maps do is not a proof that they are equal.
- **Hypotheses are checked**: when a lemma or theorem is applied, each of its hypotheses is verified or referenced at that point, e.g. that the space is locally compact, totally disconnected, and Hausdorff, that the map is continuous, and that a quotient is an epimorphism before a lemma on epimorphisms is applied to it.
- **Arguments are written out**: a reason that only hints at an argument is not a reason. Not: "Every `t_n` has an open neighborhood that contains no other `t_m`, since the sequence converges to `t \neq t_n`." Write the steps: disjoint neighborhoods `U` of `t_n` and `V` of `t`, the finite set `F` of the other `t_m` outside `V`. An object constructed in a proof gets a check of every property it needs: "`U \setminus F` is open, contains `t_n`, and contains no other `t_m`, since ...". Not: "Removing them from `U` gives the desired neighborhood."
- **Background facts are just stated**: facts that one learns in the first years at university, such as elementary facts about sets, numbers, and algebra, and basic facts about morphisms, get neither a proof nor a reference. "`\Hom(\IN,\IN)` is uncountable." "`\IZ/p` is not divisible." "Thus, `f` is a split monomorphism and a split epimorphism, i.e. an isomorphism." What counts as background depends on the topic. Specialized facts are never background, however short their proof is.
- **Every other fact gets a reason**: a short proof, a link, or a citation with an item number, also for standard facts of a field ("`|\Spec(R)|` is compact") and always for named theorems ("by Stone duality") and for theorems that are used without a name ("Hence, `T` is metrizable."). Facts from another field, e.g. topology in a proof on schemes, are cited, not proved.
- **Unproven facts are marked**: in examples and remarks that only illustrate a result, a routine fact may stay without proof, but then say so: "One can show that this bijection is a homeomorphism." Not: "In this way, `|\Spec(R)|` is homeomorphic to ...", which reads as if it were proven.
- **Name the bridge between objects**: "The germ of `f^\sharp(s)` at `x` is `f^\sharp_x(s_t) = 1`. Hence, `f^\sharp(s) \neq 0`." Not only: "`f^\sharp_x(s_t) = 1`. Hence, ..."
- **Precise quantifiers**: write the statement that is used. "Choose a linear functional `\varphi` with `\varphi(x) = 1`." Not: "Every linear functional is ...", from which the reader has to extract the existence.
- **Equivalences**, in particular the classifications of special morphisms and special objects, need both directions. If one is immediate, say so and prove the other one ("For the non-trivial direction, ...").
- **Locally small** means that each `\Hom(X,Y)` is a set by the definition of the morphisms. "There is at most one morphism" only shows locally essentially small.

### Choice of argument

- **Conceptual**: before computing with elements, look for functors to well-understood structures, determine their adjoints and whether they are fully faithful, and argue with what they preserve or reflect. Do not recompute what a functor or an established property already gives (coproducts via cocontinuity, epimorphisms via balancedness). Use universal properties, not explicit constructions: "since `\pi` is a contraction", not "by the definition of the quotient norm". Work with what a construction yields, not with the notation of its intermediate steps.
- **Insightful results**: once a proof is found, check whether it is merely a sequence of small arguments that happen to reach the goal. If so, look for a more insightful result that proves more and from which the goal follows directly. For example, determine `\Sub(\IC)` as a partially ordered collection (it is isomorphic to `[0,1]`), instead of showing separately that it is totally ordered and has more than two elements.
- **Closure properties instead of witnesses**: "`f` and `g` are split epimorphisms, hence so is every word in `f,g`." Not: an explicit section for each word.
- **Transfer along functors**: if it is immediate, name every assumption: "The inclusion of discrete spaces `\Set \to \Haus` is fully faithful and preserves finite limits. Since `\Set` is not Malcev (proof), neither is `\Haus`." Otherwise, apply or add a lemma in [content/subcategories.md](../../content/subcategories.md).
- **General facts are stated in general**: never prove a special case of a general fact inside a proof. State a fact in the field where it lives, building on the definitions instead of unfolding them: a fact on complemented posets is a lemma on posets, followed by a corollary for categories, not a lemma on subobjects that spells out meets and joins via monomorphisms. A claim or statement that does not use all assumptions of its result (e.g. not the map `\tau` of a lemma) becomes a separate lemma with only the assumptions it uses, unless its proof is interwoven with the others. Look for the universal property behind it (e.g. an adjunction), and search `database/data/` and `content/` for it first. State it as an implication (the deduction applies it and its dual everywhere; afterwards remove the assignments that became redundant), as a lemma in a content page if it cannot be phrased with existing properties, or as a claim if only this proof uses it.
- **Counterexamples** are concrete, e.g. "the embedding `C_2 \hookrightarrow S_3`". If the argument works for every object with some feature, argue with an arbitrary one, and give an instance only to show that it exists.
- **Direct**: no contradiction if the negation only picks an object that a general argument handles. "Let `f(x) = f(x')`. ... Hence, `x = x'`." Not: "Assume `x \neq x'` and `f(x) = f(x')`. ... Contradiction." A contradiction is fine if the argument really uses the negation, e.g. in every step of the construction of an infinite sequence.
- **Simple facts instead of deep theorems**: prefer an elementary argument to a deep theorem from a book, but cite a known lemma instead of proving it again. Search the repo for an existing citation.
- **No more than needed**: no machinery, notation, or hypotheses beyond what the argument uses.
- **Enumerate finite cases**: if there are only a few candidates, list them and check each, instead of proving a general criterion for them: "Of the eight subsets of `P(\{0,1\})` that contain `\varnothing`, only `\{\varnothing,\{0\},\{1\}\}` is not closed under unions." Not: an "if and only if" characterization with its own proof. Do not justify what the reader sees at once from the list.
- **Reuse classifications**: build on the classification in a related structure instead of starting from scratch: the isomorphisms of `\Top_*` via those of `\Top` (proof). A short proof that a classification is immediate counts too; "This is easy." does not.
- **No repetition across files**: link to the argument. "The proof for ... works verbatim" is for real arguments. Short reductions stay written out, in particular those that merely combine links to lemmas and classifications: "The inclusion `\Set_{\c,\infty} \hookrightarrow \Set` is fully faithful and preserves epimorphisms, since these are surjective in `\Set_{\c,\infty}` (proof) and in `\Set` (proof). Since `\Set` has all epimorphisms split (proof), so does `\Set_{\c,\infty}`."
- **Known facts**: a proof may use assignments of the same structure (assigned earlier in the file or deduced), its universal constructions, its classifications of special morphisms and special objects, and results on other structures. To avoid circularity, a classification may use the property assignments of the file and their constructions, while a property proof that cites a classification may only use properties assigned before the first such proof (reorder if necessary).

### Structure of a proof

- **In YAML**, parts of a proof are labeled `<strong>Claim 1.</strong>`, `<strong>Step 1.</strong>`, `<strong>Case 1.</strong>`, or `<strong>Remark.</strong>`. Not: `<i>`, "Proposition", "Lemma".
- **Ends are marked**: "This proves Claim 1.", unless the whole proof ends there.
- **Long proofs** that need several statements of their own become a content page. If in doubt about the length, ask the user.
- **Common reasons are statements**: a fact from which several statements of a lemma follow is a statement itself.
- **Lemmas are applied explicitly**, for unsatisfied properties preferably as a reduction at the start: "By Corollary 2 on complemented subobjects, it suffices to show that `\Sub((S,0))` is totally ordered and has more than two elements." A contradiction is fine as well: "Assume that `\GrpAct` has ... Hence, by Lemma 9 on subcategories, `\Grp` has ... as well. But this is not the case (proof)." Not: "Apply the contrapositive of Lemma 9."
- **Identifications**: if elements of one object are treated as elements of another one, say so once, and then use simple formulas: "We regard `G` and `H` as subgroups of the semidirect product `G \rtimes H`, so that its elements are products `gh`." Not: formulas that silently mix both objects, or the embeddings described in words each time.
- **Abstract posets after a classification**: once a poset such as `\Sub(X)` is determined, argue in the abstract poset, with its elements, `\bot`, `\top`, meets, and joins. Do not go back to the subsets or morphisms that represent its elements. State the operation that is used: "the joins of `\bot`, `S_0`, `S_1` with `S_{01}` are `S_{01}`, `S_{0,01}`, `S_{1,01}`, respectively", not "they lie together with `S_{01}` below ...".
- **Diagrams** (`CD`) show a construction at the place where it is introduced, or replace a calculation. Not: an illustration after the fact.
- **Auxiliary results** that several proofs of a structure use are claims in the first proof that needs them, and later proofs link to it. They only go into the description if every reader has to know them in order to understand the structure, or in the rare case that very many proofs use them (the adjunctions in `GrpAct.yaml`). Proofs cite a functor with domain, codomain, and definition, never by its bare letter.

## Part 2: Look up when needed

### LaTeX and spelling

- `non-empty`, `non-unital`, `non-expansive`, etc. Not: `nonempty`.
- `\varnothing`, not `\emptyset`.
- `f : X \to Y`, not `f \colon X \to Y`.
- `\coloneqq` for definitions, not `:=`.
- `f, g : A \rightrightarrows B` for two parallel morphisms.
- Variables of polynomial rings are uppercase, as in `R[T]` and `K[X,Y]`, since lowercase letters denote elements.
- The localization of a commutative ring `A` at an element `f` is `A[f^{-1}]`, not `A_f`, which is easily confused with the localization `A_{\p}` at a prime ideal and, for an element such as `k`, looks like a member `A_k` of a family of rings.
- Use the macros from [macros.yaml](../../database/data/macros.yaml) (e.g. `\IN`, `\Grp`, `\C`) or define a new one there. Not: one-off font commands such as `\mathcal`, `\mathrm`, `\mathbf`, or `\operatorname`.

### Links to proofs

When a proof cites a property assignment or a classification of special morphisms or objects, of the same structure or of another one, it links to the proof with `?proof=`:

- **Cited argument or construction**: a plain link, e.g. `<a href="/category/Ab?proof=all_epimorphisms_split">proof</a>`. The linked proof must be assigned, not deduced.
- **Cited statement**: add `data-allow-deduced`, e.g. `$\Grp$ is mono-regular (<a href="/category/Grp?proof=mono-regular" data-allow-deduced>proof</a>)`. The linked proof may then also be deduced. This also applies to well-known facts such as "`\Set` is locally small".
- **No link** for results outside the database, such as the Yoneda lemma, and for elementary facts and trivial directions, e.g. that injective homomorphisms are monomorphisms or that faithful functors reflect monomorphisms. This also holds for the facts in Lemma 0 on projective objects, e.g. that terminal objects are injective.
- **Label**: "proof", or a more specific noun such as "counterexample", in parentheses.
- **Position**: directly after the statement that the link supports, not after phrases such as "inherited from `\Ab`". This statement is what the linked proof shows, not an instance of it. If the sentence gives its own reason, link the reason. The text is a valid argument without its links: "The projective objects are the discrete spaces (proof). ... but `X_{\indisc}` is not discrete." Not: "... but `X_{\indisc}` is not projective, since it is not discrete (proof)."
- **One link per fact and structure**: "`\Grp` is locally small (proof) and `\Set` is locally small (proof)", not "(proof for `\Grp` and proof for `\Set`)". A fact used several times is linked at its first use only.
- A proof link replaces a plain link to the structure. Plain links to structures remain for constructions and universal constructions.
- **When changing or removing a proof, or the description of a classification**, search for its `?proof=` link in `database/data/` and `content/`, and check the citing proofs. When adding a classification of projective or injective objects, connect the other proofs of the structure that mention them.

### Other links

- **YAML files** use HTML: structures `<a href="/category/Set">$\Set$</a>`, properties `<a href="/category-property/<id>">...</a>`, content pages with a single result `<a href="/content/<name>">this lemma</a>`.
- **Content pages** use Markdown links, except for `?proof=` links, which use the HTML syntax, since Markdown links cannot have `data-allow-deduced`.
- **References in parentheses** support a statement. After a mere mention, write "the scheme `(T,\underline{\IF_2})` from Lemma 5", not "the scheme `(T,\underline{\IF_2})` (Lemma 5)".
- **Results on content pages** are linked by label and topic: `<a href="/content/subcategories#lemma_10">Lemma 10 on subcategories</a>`. The anchor is the label in lowercase with `_` for spaces. Use the same topic in all links to the page. For several results: `<a ...#lemma_1>Lemma 1</a> and <a ...#lemma_2>Lemma 2</a> on eventually constant diagrams`. On the page itself, write `[Lemma 3](#lemma_3)`.
- **No links for characterizations on property pages**: use a characterization that the description of a property states, e.g. that extensive categories are those with pullback-stable and disjoint finite coproducts, without citing its implication.
- **Link a property once**: at its first mention on a content page, or in a YAML entry. Later results of the same page do not link it again.
- **Labels name the target**: the label alone must tell where the link leads, since screen readers also list links without the surrounding sentence. In "a `G`-set is a set with an action of a group", a link to the category of `G`-sets belongs on "`G`-set" or "category of `G`-sets". On "group", the reader would expect a page on groups.
- **No links to textbook notions** that the readers of the entry know, e.g. Boolean rings in a proof on schemes.
- External links need no `target="_blank"`; it is added automatically.

### Citations

- **Direct references**: cite the item that states what is used, in the same setting, without a translation (e.g. not Stone duality for ultrafilters when prime ideals of Boolean rings are used).
- **Credit constructions from the literature**, also when the proof is self-contained, with item numbers that you have checked yourself. A bare citation is only enough for deep or standard theorems such as the Special Adjoint Functor Theorem.
- **Books and papers**: the link text is the last name of the author, not the title. Several authors are joined with an en-dash (`–`), not a hyphen. The location (theorem, proposition, section, ...) comes after the link, separated by a comma. Cite a specific result whenever possible, also for the nLab.
- **[Mathematics Stack Exchange](https://math.stackexchange.com) and [MathOverflow](https://mathoverflow.net)**: the link text is `MSE/<question id>` or `MO/<question id>`, not the title, also for links to answers. The link is `https://math.stackexchange.com/questions/<question id>` for a question, without the title slug, and `https://math.stackexchange.com/a/<answer id>` for an answer, without the user ID that the "Share" button appends (`/a/511519/2841` becomes `/a/511519`). The same holds for MathOverflow.

```yaml
proof: See <a href="https://doi.org/10.1016/0022-4049(93)90035-R">Carboni–Lack–Walters</a>, Prop. 4.5.
proof: See <a href="https://pi.math.cornell.edu/~hatcher/AT/ATpage.html">Hatcher</a>, Example 1B.7.
proof: See Prop. 4.2 at the <a href="https://ncatlab.org/nlab/show/separator">nLab</a>.
proof: See <a href="https://math.stackexchange.com/questions/601463">MSE/601463</a>.
proof: This is shown in <a href="https://mathoverflow.net/a/510809">MO/510744</a>.
```

### Format

- Full sentences, using "we".
- Long YAML proofs use a `>-` block with a blank line between paragraphs. Markdown lists do not work there; use sentences or `<ol>`.
- A one-line `$$...$$` stays inside its paragraph, without blank lines around it.
- Add `\textstyle` to displays with indexed big operators (`\prod`, `\coprod`, `\sum`, `\sup`, `\lim`): `$$\textstyle h : A \to \prod_{i \in I} Q_i$$`.
- Displays must fit on mobile devices: use `align*` with one step or definition per line, and two equalities per line if the steps are short and easy.
- **Hasse diagrams** of small posets, e.g. of `\Sub(X)`, replace a list of order relations. Use an `array` with the elements in alternating columns and the edges as `\diagup`, `\diagdown`, `\vert` in the rows between them; `\mathllap{\diagup\,}\mathrlap{\,\diagdown}` puts two edges into one cell without widening the column, see the proof that `\SupLat` does not have complemented subobjects. Use short names for the elements (`\bot`, `\top`, `S_{01}`), defined before the diagram; full sets do not fit on mobile devices. KaTeX has no diagonal arrows in `CD`. Check the rendering at mobile width and adjust the spaces next to the edges.
- For three levels of parentheses, check if `\bigl( ... \bigr)` for the outer pair helps: `\Hom\bigl(F(P(A)),P(A)\bigr)`.
- Run `pnpm cspell` after editing text, and add legitimate new words to `.cspell.json`.

### Content pages

- Markdown with `title` and `description` in the front matter.
- Statements go in blocks such as `::: Lemma 1` (also `Proposition`, `Corollary`, `Claim`), closed by `:::` and followed by a `::: Proof` block. A short remark on the statement, such as an example or a special case, may stand between them. A `Corollary` follows from earlier results in a few lines; a result with a long proof of its own is a `Proposition`, even if it uses an earlier theorem.
- **Each statement contains all of its assumptions.** Not: "For the remaining results, assume that ..." between two blocks.
- Mark directions with `($\implies$)` and `($\impliedby$)`, also for a statement of the form "If A, then B. The converse holds when C.", and steps in a cycle with `(1) $\implies$ (2)`.
- For `align*`, put `$$` on its own line before `\begin{align*}` and after `\end{align*}`, with blank lines around the block, since Prettier mangles it otherwise.
- Do not state the dual of a result unless it is used often.

### Descriptions

- **Universal constructions**: an explicit and concise construction ("The coproduct `X` of a family `(X_i)_{i \in I}` is given by ..."), without proof, justification, or citation.
- **Special objects**: singular if unique up to isomorphism ("initial object", "trivial group"), plural for families ("free groups"), without "i.e. ..." explaining what they look like. The proof starts with the words of the description: "The initial object is projective."
- **Properties**: do not mention or link the dual property, since the page already links it, unless the property is defined via its dual.
