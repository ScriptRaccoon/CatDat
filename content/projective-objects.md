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
5. If each $\C_i$ has [subobject-closed projectives](/category-property/subobject-closed_projectives), then $\prod_{i \in I} \C_i$ has subobject-closed projectives.
6. If each $\C_i$ has [quotient-closed injectives](/category-property/quotient-closed_injectives), then $\prod_{i \in I} \C_i$ has quotient-closed injectives.

:::

::: Proof
We only prove (1), (3), and (5), since (2), (4), and (6) are dual. We first observe that a morphism $e = (e_i)_{i \in I}$ is an epimorphism in $\prod_{i \in I} \C_i$ if and only if each $e_i$ is an epimorphism: For the non-trivial direction, let $e$ be an epimorphism with codomain $Y = (Y_i)_{i \in I}$, let $j \in I$, and let $a,b : Y_j \rightrightarrows Z$ be morphisms with $a \circ e_j = b \circ e_j$. Let $Y'$ be the object that agrees with $Y$ except at the index $j$, where it is $Z$, and let $a',b' : Y \rightrightarrows Y'$ be the morphisms that are $a$ and $b$ at the index $j$, respectively, and the identity elsewhere. Then $a' \circ e = b' \circ e$, hence $a' = b'$, and $a = b$.

(1) ($\impliedby$) Let $e : X \to Y$ be an epimorphism in $\prod_{i \in I} \C_i$ and $f : P \to Y$ be a morphism. Since each $e_i$ is an epimorphism, there are morphisms $g_i : P_i \to X_i$ with $e_i \circ g_i = f_i$. Then $g \coloneqq (g_i)_{i \in I}$ satisfies $e \circ g = f$.

($\implies$) Let $j \in I$, let $e_j : X_j \to Y_j$ be an epimorphism in $\C_j$, and let $f_j : P_j \to Y_j$ be a morphism. Let $X$ and $Y$ be the objects that agree with $P$ except at the index $j$, where they are $X_j$ and $Y_j$, respectively. The morphism $X \to Y$ that is $e_j$ at the index $j$ and the identity elsewhere is an epimorphism. Hence, the morphism $P \to Y$ that is $f_j$ at the index $j$ and the identity elsewhere lifts along it to a morphism $g : P \to X$. Its component $g_j$ satisfies $e_j \circ g_j = f_j$. Hence, $P_j$ is projective.

(3) Let $X = (X_i)_{i \in I}$ be an object of $\prod_{i \in I} \C_i$. For each $i \in I$, choose an epimorphism $e_i : P_i \twoheadrightarrow X_i$ with $P_i$ projective. By (1), $P \coloneqq (P_i)_{i \in I}$ is projective, and $(e_i)_{i \in I} : P \to X$ is an epimorphism by the observation above.

(5) Let $m : A \to P$ be a monomorphism in $\prod_{i \in I} \C_i$ with $P$ projective. By the dual of the observation above, each $m_i : A_i \to P_i$ is a monomorphism, and each $P_i$ is projective by (1). By assumption, each $A_i$ is projective, so that $A$ is projective by (1).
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

The next result shows that a functor category $[\C,\Set]$ usually does not have [subobject-closed projectives](/category-property/subobject-closed_projectives).

::: Lemma 11
Let $\C$ be a category such that $[\C,\Set]$ has subobject-closed projectives. Let $f : A \to B$ and $g : A \to B'$ be morphisms in $\C$ with $u \circ f = v \circ g$ for some morphisms $u : B \to D$ and $v : B' \to D$ (e.g. when $\C$ has pushouts). Then $f$ factors through $g$, or $g$ factors through $f$.
:::

::: Proof
We construct an epimorphism onto a subobject of $\Hom(A,-)$ and show that a section of it yields the factorization. By the Yoneda lemma, $f$ and $g$ correspond to morphisms $\Hom(B,-) \to \Hom(A,-)$ and $\Hom(B',-) \to \Hom(A,-)$, given by precomposition with $f$ and $g$. Let $S \subseteq \Hom(A,-)$ be the image of the induced morphism $\Hom(B,-) \sqcup \Hom(B',-) \to \Hom(A,-)$, and let $e : \Hom(B,-) \sqcup \Hom(B',-) \to S$ be its corestriction. Since the representable functor $\Hom(A,-)$ is projective, $S$ is projective by assumption. Since $e$ is pointwise surjective, hence an epimorphism, it has a section $s$.

Since coproducts are computed pointwise and $s$ is natural, $s(u \circ f) = u \circ s(f)$ lies in the same summand as $s(f)$, and $s(v \circ g) = v \circ s(g)$ lies in the same summand as $s(g)$. Since $u \circ f = v \circ g$, the elements $s(f)$ and $s(g)$ lie in the same summand. If this is $\Hom(B,-)$, then $s(g) : B \to B'$ satisfies $g = e(s(g)) = s(g) \circ f$, so that $g$ factors through $f$. Otherwise, $f$ factors through $g$ by the same argument.
:::

The next result shows that many concrete categories, such as $\Top$, $\Meas$, $\Unif$, $\PreOrd$, and $\Bin$, have [subobject-closed projectives](/category-property/subobject-closed_projectives) and [quotient-closed injectives](/category-property/quotient-closed_injectives).

::: Lemma 12
Let $U : \C \to \D$ be a faithful functor.

1. Assume that $U$ preserves epimorphisms and has a fully faithful left adjoint. If, for every non-initial object $A$ of $\C$, every monomorphism in $\D$ with domain $U(A)$ splits, then $\C$ has subobject-closed projectives.
2. Assume that $U$ preserves monomorphisms and has a fully faithful right adjoint. If, for every non-terminal object $A$ of $\C$, every epimorphism in $\D$ with codomain $U(A)$ splits, then $\C$ has quotient-closed injectives.

In particular, if $\D = \Set$, the splitting condition in (2) holds automatically, and the splitting condition in (1) holds provided that every object $A$ of $\C$ for which $U(A)$ is empty is initial.
:::

::: Proof
We only prove (1), since (2) is dual. The special case $\D = \Set$ follows, since every epimorphism in $\Set$ splits (<a href="/category/Set?proof=all_epimorphisms_split" data-allow-deduced>proof</a>) and every monomorphism in $\Set$ with non-empty domain splits (<a href="/category/Setne?proof=all_monomorphisms_split" data-allow-deduced>proof</a>).

Let $F : \D \to \C$ be the left adjoint of $U$, and let $\eta : \id_\D \to U \circ F$ and $\varepsilon : F \circ U \to \id_\C$ denote the unit and the counit of the adjunction. Since $F$ is fully faithful, $\eta$ is an isomorphism. By [Lemma 8](#lemma_8), the projective objects of $\C$ are the objects isomorphic to $F(X)$ for projective objects $X$ of $\D$. Let $X$ be a projective object of $\D$ and $m : A \hookrightarrow F(X)$ a monomorphism. If $A$ is initial, it is projective. Otherwise, we first show that $\varepsilon_A : F(U(A)) \to A$ is an isomorphism.

By the triangle identity $U(\varepsilon_A) \circ \eta_{U(A)} = \id_{U(A)}$, the morphism $U(\varepsilon_A)$ is an isomorphism. Since $U$ is faithful, it reflects epimorphisms, so that $\varepsilon_A$ is an epimorphism.

By the triangle identity $\varepsilon_{F(X)} \circ F(\eta_X) = \id_{F(X)}$, the morphism $\varepsilon_{F(X)}$ is an isomorphism with inverse $F(\eta_X)$. Since $U$ is a right adjoint, it preserves monomorphisms, so that $U(m) : U(A) \to U(F(X))$ is a monomorphism. By assumption, it has a retraction $r : U(F(X)) \to U(A)$. By the naturality of $\varepsilon$, we have

$$
\begin{align*}
F(r) \circ F(\eta_X) \circ m \circ \varepsilon_A & = F(r) \circ F(\eta_X) \circ \varepsilon_{F(X)} \circ F(U(m)) \\
& = F(r \circ U(m)) = \id_{F(U(A))}.
\end{align*}
$$

Thus, $\varepsilon_A$ is a split monomorphism and an epimorphism, hence an isomorphism.

Finally, the retraction $r$ shows that $U(A)$ is a retract of $U(F(X)) \cong X$, so that $U(A)$ is projective. Hence, $A \cong F(U(A))$ is projective.
:::

<!-- TODO: move this lemma after Lemma 6 and renumber the later lemmas and their links -->

::: Lemma 13
Let $\C$ be a small category and $A$ an object of $\C$.

1. The evaluation functor $[\C,\Set] \to \Set$, $F \mapsto F(A)$ has a right adjoint, which maps a set $S$ to the functor $\Hom(\Hom(-,A),S) : \C \to \Set$.
2. For every non-empty set $S$, the functor $\Hom(\Hom(-,A),S)$ is injective in $[\C,\Set]$.

:::

::: Proof
(1) The right adjoint is the right Kan extension along the functor $\1 \to \C$ that picks out $A$. Since the general formula for right Kan extensions expresses it as a limit, which would have to be computed first, we give a direct proof.

Let $F : \C \to \Set$ be a functor and $S$ a set. The functor $\Hom(\Hom(-,A),S)$ maps a morphism $g : X \to Y$ to the map $\Hom(\Hom(X,A),S) \to \Hom(\Hom(Y,A),S)$, $\psi \mapsto \bigl(f \mapsto \psi(f \circ g)\bigr)$. Hence, a family of maps $\alpha_X : F(X) \to \Hom(\Hom(X,A),S)$ is natural if and only if
$$\alpha_Y(F(g)(x))(f) = \alpha_X(x)(f \circ g)$$
for all morphisms $g : X \to Y$ and $f : Y \to A$ and all $x \in F(X)$.

Let $\alpha : F \to \Hom(\Hom(-,A),S)$ be a morphism, and define $\varphi : F(A) \to S$ by $\varphi(x) \coloneqq \alpha_A(x)(\id_A)$. For $Y = A$ and $f = \id_A$, the naturality equation yields $\alpha_X(x)(g) = \varphi(F(g)(x))$ for all $g : X \to A$ and $x \in F(X)$. Hence, $\alpha$ is determined by $\varphi$.

Conversely, let $\varphi : F(A) \to S$ be a map, and define $\alpha_X(x)(g) \coloneqq \varphi(F(g)(x))$ for $g : X \to A$ and $x \in F(X)$. Then $\alpha$ is natural, since the functoriality of $F$ yields
$$\alpha_Y(F(g)(x))(f) = \varphi(F(f)(F(g)(x))) = \varphi(F(f \circ g)(x)) = \alpha_X(x)(f \circ g).$$
Moreover, $\alpha_A(x)(\id_A) = \varphi(F(\id_A)(x)) = \varphi(x)$, so that the two constructions are inverse to each other.

The bijection $\alpha \mapsto \varphi$ is natural in $F$ and $S$: for morphisms $\beta : F' \to F$ and $\sigma : S \to S'$, the morphism $\Hom(\Hom(-,A),\sigma) \circ \alpha \circ \beta$ corresponds to $\sigma \circ \varphi \circ \beta_A$, since
$$\sigma\bigl(\alpha_A(\beta_A(x))(\id_A)\bigr) = \sigma(\varphi(\beta_A(x)))$$
for all $x \in F'(A)$.

(2) Since pullbacks in $[\C,\Set]$ are computed pointwise, the monomorphisms are the pointwise injective morphisms, so that the evaluation at $A$ preserves monomorphisms. Since $S$ is injective in $\Set$ (<a href="/category/Set?proof=injective_objects" data-allow-deduced>proof</a>), the claim follows from (1) and [Lemma 1](#lemma_1).
:::

::: Lemma 14
Let $\C$ be a free category, i.e. the free category on a quiver. Then $[\C,\Set]$ has [quotient-closed injectives](/category-property/quotient-closed_injectives). In particular, for a free monoid $M$, the categories of left and right $M$-sets have quotient-closed injectives.
:::

::: Proof
Since pullbacks and pushouts in $[\C,\Set]$ are computed pointwise, the monomorphisms are the pointwise injective morphisms, and the epimorphisms are the pointwise surjective morphisms. Choose a quiver with set of vertices $V$ and set of edges $E$ such that $\C$ is the free category on it. Then a functor $F : \C \to \Set$ is given by sets $F(X)$ for $X \in V$ and maps $F(e) : F(X) \to F(Y)$ for edges $e \in E$ from $X$ to $Y$, which are not subject to any compatibility condition, and a morphism of such functors is natural if it is natural with respect to every $e \in E$.

Let $Q$ be an injective functor and $p : Q \to Q'$ a pointwise surjective morphism. It suffices to show that for every subfunctor $A \subseteq B$ of a functor $B$, every morphism $g : A \to Q'$ extends to $B$. The idea is to lift $g$ along $p$ on the free functor $A'$ on the elements of $A$, i.e. to construct the square below, where $A' \to A$ is the canonical morphism, to extend $h$ by the injectivity of $Q$, and to compose the extension with $p$.

$$
\begin{CD}
A' @>{h}>> Q \\
@VVV @VV{p}V \\
A @>>{g}> Q'
\end{CD}
$$

For every $X \in V$ and every $a \in A(X)$, choose $q_a \in Q(X)$ with $p_X(q_a) = g_X(a)$. Consider the free functor
$$\textstyle A' \coloneqq \coprod_{X \in V} \coprod_{a \in A(X)} \Hom(X,-)$$
on the elements of $A$. For every $X \in V$ and every $a \in A(X)$, we write $\hat{a} \in A'(X)$ for the element $\id_X$ in the summand indexed by $a$. The canonical morphism $A' \to A$ maps $\hat{a}$ to $a$. By the Yoneda lemma, there is a morphism $h : A' \to Q$ with $h_X(\hat{a}) = q_a$. The square above commutes by the Yoneda lemma, since both composites map $\hat{a}$ to $p_X(q_a) = g_X(a)$.

Let $B' : \C \to \Set$ be the functor with $B'(X) \coloneqq (B(X) \setminus A(X)) \sqcup A'(X)$ that contains $A'$ as a subfunctor and, for every edge $e \in E$ from $X$ to $Y$ and every $b \in B(X) \setminus A(X)$, satisfies
$$B'(e)(b) \coloneqq \begin{cases} B(e)(b) & B(e)(b) \notin A(Y), \\ \hat{a} & B(e)(b) = a \in A(Y). \end{cases}$$
Since $Q$ is injective, $h$ extends along the inclusion $A' \hookrightarrow B'$ to a morphism $\tilde{h} : B' \to Q$.

Define $f : B \to Q'$ by $f_X(a) \coloneqq g_X(a)$ for $a \in A(X)$ and $f_X(b) \coloneqq p_X(\tilde{h}_X(b))$ for $b \in B(X) \setminus A(X)$. Then $f$ extends $g$, and it remains to show that $f$ is natural with respect to every edge $e \in E$ from $X$ to $Y$, i.e. that $f_Y(B(e)(b)) = Q'(e)(f_X(b))$ for all $b \in B(X)$.

For $b \in A(X)$, we have $B(e)(b) = A(e)(b) \in A(Y)$, since $A$ is a subfunctor of $B$. Hence, the naturality of $g$ yields
$$f_Y(B(e)(b)) = g_Y(A(e)(b)) = Q'(e)(g_X(b)) = Q'(e)(f_X(b)).$$

Now let $b \in B(X) \setminus A(X)$. We first show that
$$f_Y(B(e)(b)) = p_Y(\tilde{h}_Y(B'(e)(b))).$$
If $B(e)(b) \notin A(Y)$, then $B'(e)(b) = B(e)(b)$, and the equation holds by the definition of $f$. If $B(e)(b) = a \in A(Y)$, then $B'(e)(b) = \hat{a}$, and since $\tilde{h}$ extends $h$, we get
$$f_Y(a) = g_Y(a) = p_Y(q_a) = p_Y(h_Y(\hat{a})) = p_Y(\tilde{h}_Y(\hat{a})).$$
Using this equation, the naturality of $\tilde{h}$ and of $p$, and the definition of $f$, we obtain
$$f_Y(B(e)(b)) = p_Y(\tilde{h}_Y(B'(e)(b))) = Q'(e)(p_X(\tilde{h}_X(b))) = Q'(e)(f_X(b)).$$
The statement about $M$-sets follows, since left and right $M$-sets are functors $BM \to \Set$ and $BM^{\op} \to \Set$, and $BM$ and $BM^{\op}$ are free categories on the quiver with a single vertex and a loop for each element of a basis of $M$.
:::

::: Lemma 15
Let $F : \C \to \D$ be a fully faithful functor where $\C$ is Cauchy complete. Suppose that every object $D \in \D$ admits an epimorphism $F(C) \twoheadrightarrow D$ for some object $C \in \C$. Then every projective object in $\D$ is in the essential image of $F$.
:::

::: Proof
Given a projective object $P$ of $\D$, find an epimorphism $q : F(C) \twoheadrightarrow P$. Since $P$ is projective, this epimorphism has a section $s : P \hookrightarrow F(C)$. Then $sq : F(C) \to F(C)$ is an idempotent, so $sq = F(e)$ for some idempotent $e : C \to C$. Since $\C$ is Cauchy complete, we can find a splitting $C \to E \to C$ of $e$. However, now $F(C) \to F(E) \to F(C)$ is a splitting of $sq$, and so is $F(C) \to P \to F(C)$; thus, we must have $P \cong F(E)$.
:::
