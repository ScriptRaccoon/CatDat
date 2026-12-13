---
title: Projective and injective objects
description: Results on projective and injective objects, for example their behavior under adjoint functors, and their classification in product categories, thin categories, and functor categories.
---

# Projective and injective objects

An object $P$ of a category $\C$ is _projective_ if $\Hom(P,-) : \C \to \Set^+$ preserves epimorphisms, i.e. if for every epimorphism $e : X \twoheadrightarrow Y$ and every morphism $f : P \to Y$ there is a lift $\tilde{f} : P \to X$ with $e \circ \tilde{f} = f$:

$$
\begin{CD}
@. X \\
@. {\raisebox{0.25em}{$\smash{\raisebox{0.4em}{${\scriptsize \tilde{f} \;}$}} {\large \nearrow}$} \;\;} @VV{e}V \\
P @>>{f}> Y
\end{CD}
$$

Dually, an object $Q$ of $\C$ is _injective_ if $\Hom(-,Q) : \C^{\op} \to \Set^+$ preserves epimorphisms, i.e. if for every monomorphism $i : A \hookrightarrow B$ and every morphism $g : A \to Q$ there is an extension $\tilde{g} : B \to Q$ with $\tilde{g} \circ i = g$:

$$
\begin{CD}
A @>{g}>> Q \\
@V{i}VV {\;\; \raisebox{-0.25em}{${\large \nearrow} \smash{\raisebox{-0.4em}{${\scriptsize \; \tilde{g}}$}}$}} @. \\
B
\end{CD}
$$

The following facts are easy to check, and we will use them without further mention.

::: Lemma 0
Let $\C$ be a category.

1. Every coproduct of projective objects is projective. In particular, every initial object is projective.
2. Every retract of a projective object is projective.
3. Every object of $\C$ is projective if and only if every epimorphism of $\C$ splits.

Dually, every product of injective objects is injective, every terminal object is injective, every retract of an injective object is injective, and every object of $\C$ is injective if and only if every monomorphism of $\C$ splits.
:::

The following lemma is about transporting projective and injective objects along functors.

::: Lemma 1
Let $F : \C \to \D$ be a functor.

1. If $F$ has a right adjoint that preserves epimorphisms, then $F$ preserves projective objects.
2. If $F$ has a left adjoint that preserves monomorphisms, then $F$ preserves injective objects.
3. If $F$ is fully faithful and preserves epimorphisms, then $F$ reflects projective objects.
4. If $F$ is fully faithful and preserves monomorphisms, then $F$ reflects injective objects.

:::

::: Proof
We only prove (1) and (3), since (2) and (4) are dual.

(1) Let $G : \D \to \C$ be the right adjoint of $F$. For every projective object $P$ of $\C$, the functor $\Hom(F(P),-) \cong \Hom(P,G(-)) = \Hom(P,-) \circ G$ preserves epimorphisms, since $G$ and $\Hom(P,-)$ do.

(3) Let $A$ be an object of $\C$ such that $F(A)$ is projective. Since $F$ is fully faithful, we have $\Hom(A,-) \cong \Hom(F(A),F(-)) = \Hom(F(A),-) \circ F$. This functor preserves epimorphisms, since $F$ and $\Hom(F(A),-)$ do.
:::

::: Lemma 2
Let $(\C_i)_{i \in I}$ be a family of categories.

1. An object $P = (P_i)_{i \in I}$ of $\prod_{i \in I} \C_i$ is projective if and only if each $P_i$ is projective in $\C_i$.
2. An object $Q = (Q_i)_{i \in I}$ of $\prod_{i \in I} \C_i$ is injective if and only if each $Q_i$ is injective in $\C_i$.
3. If each $\C_i$ has [enough projectives](/category-property/enough_projectives), then $\prod_{i \in I} \C_i$ has enough projectives.
4. If each $\C_i$ has [enough injectives](/category-property/enough_injectives), then $\prod_{i \in I} \C_i$ has enough injectives.

:::

::: Proof
We only prove (1) and (3), since (2) and (4) are dual. We first observe that a morphism $e = (e_i)_{i \in I}$ is an epimorphism in $\prod_{i \in I} \C_i$ if and only if each $e_i$ is an epimorphism: For the non-trivial direction, let $e$ be an epimorphism with codomain $Y = (Y_i)_{i \in I}$, let $j \in I$, and let $a,b : Y_j \rightrightarrows Z$ be morphisms with $a \circ e_j = b \circ e_j$. Let $Y'$ be the object that agrees with $Y$ except at the index $j$, where it is $Z$, and let $a',b' : Y \rightrightarrows Y'$ be the morphisms that are $a$ and $b$ at the index $j$, respectively, and the identity elsewhere. Then $a' \circ e = b' \circ e$, hence $a' = b'$, and $a = b$.

(1) ($\impliedby$) Let $e : X \to Y$ be an epimorphism in $\prod_{i \in I} \C_i$ and $f : P \to Y$ be a morphism. Since each $e_i$ is an epimorphism, there are morphisms $g_i : P_i \to X_i$ with $e_i \circ g_i = f_i$. Then $g \coloneqq (g_i)_{i \in I}$ satisfies $e \circ g = f$.

($\implies$) Let $j \in I$, let $e_j : X_j \to Y_j$ be an epimorphism in $\C_j$, and let $f_j : P_j \to Y_j$ be a morphism. Let $X$ and $Y$ be the objects that agree with $P$ except at the index $j$, where they are $X_j$ and $Y_j$, respectively. The morphism $X \to Y$ that is $e_j$ at the index $j$ and the identity elsewhere is an epimorphism. Hence, the morphism $P \to Y$ that is $f_j$ at the index $j$ and the identity elsewhere lifts along it to a morphism $g : P \to X$. Its component $g_j$ satisfies $e_j \circ g_j = f_j$. Hence, $P_j$ is projective.

(3) Let $X = (X_i)_{i \in I}$ be an object of $\prod_{i \in I} \C_i$. For each $i \in I$, choose an epimorphism $e_i : P_i \twoheadrightarrow X_i$ with $P_i$ projective. By (1), $P \coloneqq (P_i)_{i \in I}$ is projective, and $(e_i)_{i \in I} : P \to X$ is an epimorphism by the observation above.
:::

::: Lemma 3
Let $\C$ be a [thin](/category-property/thin) category and $P$ an object of $\C$.

1. $P$ is projective if and only if $P$ is initial in its connected component.
2. $P$ is injective if and only if $P$ is terminal in its connected component.

In particular, if $\C$ is connected, the projective objects coincide with the initial objects, and the injective objects coincide with the terminal objects.

:::

::: Proof
We only prove (1), since (2) is dual. In $\C$, every morphism is an epimorphism, and parallel morphisms are equal.

($\impliedby$) Let $e : X \to Y$ and $f : P \to Y$ be morphisms. Since $X$ lies in the connected component of $P$, there is a morphism $g : P \to X$, and $e \circ g = f$ is automatic.

($\implies$) Consider the collection of objects $X$ that admit a morphism $P \to X$. It contains $P$. If it contains an object $Y$, it contains every object $Z$ with a morphism $Y \to Z$ by composition, and every object $X$ with a morphism $e : X \to Y$, since $P$ is projective and $e$ is an epimorphism. Hence, it is the connected component of $P$, so that $P$ is initial in it.
:::

::: Lemma 4
Let $\C$ be a category.

1. If $\C$ has a [strict initial object](/category-property/strict_initial_object), then every injective object of $\C$ is weakly terminal.
2. If $\C$ has a [strict terminal object](/category-property/strict_terminal_object), then every projective object of $\C$ is weakly initial.

:::

::: Proof
We only prove (1), since (2) is dual. Let $0$ be a strict initial object. For every object $X$, the morphism $0 \to X$ is a monomorphism: If $a,b : T \rightrightarrows 0$ are morphisms, then $T$ is initial, since $0$ is strict, so that $a = b$. Now let $Q$ be an injective object and $X$ an object. Since $0 \to X$ is a monomorphism, the morphism $0 \to Q$ extends along it to a morphism $X \to Q$. Hence, $Q$ is weakly terminal.
:::

::: Lemma 5
Let $\C$ be a small category. A functor $P : \C \to \Set$ is projective in $[\C,\Set]$ if and only if it is a coproduct of retracts of representable functors. If idempotents split in $\C$, these retracts are representable.
:::

::: Proof
Since pushouts in $[\C,\Set]$ are computed pointwise, the epimorphisms are the pointwise surjective morphisms. We use that every functor $\C \to \Set$ is the coproduct of its connected components, and that a morphism from a connected functor to a coproduct factors through a single summand.

($\impliedby$) By the Yoneda lemma, $\Hom(\Hom(A,-),-)$ is isomorphic to the evaluation at $A$, which preserves epimorphisms. Hence, representable functors are projective, and so are their retracts and coproducts of these.

($\implies$) Let $P$ be projective. The morphism
$$\textstyle q : \coprod_{A \in \C} \coprod_{x \in P(A)} \Hom(A,-) \to P,$$
which corresponds to $x$ on the summand indexed by $x$, is pointwise surjective, since $x$ is the image of $\id_A$ in that summand. Hence, there is a morphism $s$ in the other direction with $q \circ s = \id_P$. Let $Q$ be a connected component of $P$. Since $Q$ is connected, $s$ maps $Q$ into a single summand $\Hom(A,-)$. Since $\Hom(A,-)$ is connected, $q$ maps this summand into a single connected component, which is $Q$, since it contains $q(s(Q)) = Q$. Hence, $Q$ is a retract of $\Hom(A,-)$.

If idempotents split in $\C$, every retract of a representable functor is representable, since the Yoneda embedding is fully faithful and splittings of an idempotent are unique up to isomorphism.
:::

::: Lemma 6
Let $\C$ be a small category. A functor $Q : \C \to \Set$ is injective in $[\C,\Set]$ if and only if, for every quotient $B$ of a representable functor and every subfunctor $A \subseteq B$, every morphism $A \to Q$ extends to $B$.
:::

::: Proof
Since pullbacks in $[\C,\Set]$ are computed pointwise, the monomorphisms are the pointwise injective morphisms. In particular, the inclusion $A \hookrightarrow B$ is a monomorphism, which proves ($\implies$).

($\impliedby$) Let $i : A \hookrightarrow B$ be a monomorphism and $g : A \to Q$ a morphism. Since $i$ is pointwise injective, we may assume that $A$ is a subfunctor of $B$ and that $i$ is the inclusion. Consider the set of pairs $(A',g')$, where $A'$ is a subfunctor of $B$ containing $A$ and $g' : A' \to Q$ is a morphism extending $g$, ordered by $(A',g') \leq (A'',g'')$ if $A' \subseteq A''$ and $g''$ extends $g'$. It contains $(A,g)$, and every non-empty chain has an upper bound, given by the pointwise union of the subfunctors and the morphism that agrees with each $g'$ on $A'$. By Zorn's lemma, there is a maximal pair $(A',g')$.

We show that $A' = B$. Let $X$ be an object of $\C$ and $b \in B(X)$. Let $B' \subseteq B$ be the image of the morphism $\Hom(X,-) \to B$ corresponding to $b$, which is a quotient of $\Hom(X,-)$. By assumption, the restriction of $g'$ to $A' \cap B'$ extends to a morphism $h : B' \to Q$. Since pushouts in $[\C,\Set]$ are computed pointwise, $A' \cup B'$ is the pushout of $A' \hookleftarrow A' \cap B' \hookrightarrow B'$. Hence, $g'$ and $h$ glue to a morphism $A' \cup B' \to Q$ extending $g'$. By the maximality of $(A',g')$, we get $A' \cup B' = A'$, so that $b \in B'(X) \subseteq A'(X)$.
:::

::: Lemma 7
Let $\C$ be an [extensive](/category-property/extensive) category, and let $A$ and $B$ be objects of $\C$. If $A + B$ is projective, then $A$ is projective.
:::

::: Proof
Let $e : X \to Y$ be an epimorphism and $f : A \to Y$ a morphism. The morphism $e + \id_B : X + B \to Y + B$ is an epimorphism, since $e$ and $\id_B$ are. Since $A + B$ is projective, the morphism $f + \id_B : A + B \to Y + B$ lifts along it to a morphism $g : A + B \to X + B$. Since $\C$ is extensive, the commutative square

$$

\begin{CD}
X @> \iota_X >> X + B \\
@V e VV @VV e + \id_B V \\
Y @>> \iota_Y > Y + B
\end{CD}

$$

is a pullback by the claim in the proof of the [proposition on extensive categories](/content/extensive-characterization#proposition), applied to the family $(e, \id_B)$. Since
$$(e + \id_B) \circ g \circ \iota_A = (f + \id_B) \circ \iota_A = \iota_Y \circ f,$$
there is a morphism $\tilde{f} : A \to X$ with $\iota_X \circ \tilde{f} = g \circ \iota_A$ and $e \circ \tilde{f} = f$.
:::

::: Lemma 8
Let $U : \C \to \D$ be a faithful functor.

1. Assume that $U$ preserves epimorphisms and has a fully faithful left adjoint $F : \D \to \C$. Then an object of $\C$ is projective if and only if it is isomorphic to $F(A)$ for a projective object $A$ of $\D$.
2. Assume that $U$ preserves monomorphisms and has a fully faithful right adjoint $G : \D \to \C$. Then an object of $\C$ is injective if and only if it is isomorphic to $G(A)$ for an injective object $A$ of $\D$.

:::

::: Proof
We only prove (1), since (2) is dual. Let $\eta : \id_\D \to U \circ F$ and $\varepsilon : F \circ U \to \id_\C$ denote the unit and the counit of the adjunction $F \dashv U$. Since $F$ is fully faithful, $\eta$ is an isomorphism.

($\impliedby$) This follows from [Lemma 1](#lemma_1).

($\implies$) Let $P$ be a projective object of $\C$. By the triangle identity $U(\varepsilon_P) \circ \eta_{U(P)} = \id_{U(P)}$, the morphism $U(\varepsilon_P)$ is an isomorphism. Since $U$ is faithful, it reflects monomorphisms and epimorphisms, so that $\varepsilon_P : F(U(P)) \to P$ is a monomorphism and an epimorphism. Since $P$ is projective, the epimorphism $\varepsilon_P$ splits. Being a split epimorphism and a monomorphism, $\varepsilon_P$ is an isomorphism.

Finally, $F$ is fully faithful and, being a left adjoint, preserves epimorphisms. Since $F(U(P)) \cong P$ is projective, $U(P)$ is projective by [Lemma 1](#lemma_1).
:::

::: Lemma 9
Let $U : \C \to \D$ be a faithful functor.

1. If $U$ preserves epimorphisms and has a left adjoint, and $\D$ has [enough projectives](/category-property/enough_projectives), then $\C$ has enough projectives.
2. If $U$ preserves monomorphisms and has a right adjoint, and $\D$ has [enough injectives](/category-property/enough_injectives), then $\C$ has enough injectives.

:::

::: Proof
We only prove (1), since (2) is dual. Let $F : \D \to \C$ be the left adjoint of $U$ and $\eta : \id_\D \to U \circ F$ the unit of the adjunction. Let $X$ be an object of $\C$. Choose an epimorphism $e : P \twoheadrightarrow U(X)$ with $P$ projective. Then $F(P)$ is projective by [Lemma 1](#lemma_1). Let $\tilde{e} : F(P) \to X$ be the morphism corresponding to $e$ under the adjunction, so that $U(\tilde{e}) \circ \eta_P = e$. Since $e$ is an epimorphism, so is $U(\tilde{e})$. Since $U$ is faithful, it reflects epimorphisms, so that $\tilde{e}$ is an epimorphism.
:::

::: Lemma 10
Let $\C$ be an [elementary topos](/category-property/elementary_topos) with subobject classifier $\Omega$. An object of $\C$ is injective if and only if it is a retract of $[X,\Omega]$ for some object $X$ of $\C$.
:::

::: Proof
The object $P(X) = [X,\Omega]$ is injective by [Mac Lane–Moerdijk](https://ncatlab.org/nlab/show/Sheaves+in+Geometry+and+Logic), Cor. IV.10.2. Hence, its retracts are injective as well. Conversely, let $Q$ be injective. By [Mac Lane–Moerdijk](https://ncatlab.org/nlab/show/Sheaves+in+Geometry+and+Logic), Lemma IV.1.1, there is a monomorphism $Q \hookrightarrow [Q,\Omega]$, namely the morphism corresponding to the diagonal $Q \hookrightarrow Q \times Q$. Since $Q$ is injective, it splits, so that $Q$ is a retract of $[Q,\Omega]$.
:::
