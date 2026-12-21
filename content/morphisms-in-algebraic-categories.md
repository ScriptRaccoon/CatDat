---
title: Morphisms in algebraic categories
description: An elementary classification of the isomorphisms, monomorphisms, and regular epimorphisms in finitary algebraic categories, such as groups and rings.
---

# Morphisms in algebraic categories

On this page, we classify several types of morphisms in categories of algebraic structures. The results on isomorphisms, monomorphisms, and regular epimorphisms are well known and can be found in the literature, see [Adámek–Rosický–Vitale](https://doi.org/10.1017/CBO9780511760754), Prop. 14.8. We repeat them here with direct proofs for convenience and ease of access.

Let us start with the [category of groups](/category/Grp). The isomorphisms are the bijective homomorphisms, since the inverse map of a bijective homomorphism $f : G \to H$ is again a homomorphism: for $h,h' \in H$ we have $f^{-1}(h \cdot h') = f^{-1}(h) \cdot f^{-1}(h')$ because the image under $f$ of both sides is $h \cdot h'$.

The monomorphisms are the injective homomorphisms: for a homomorphism $f : G \to H$, consider the subgroup
$$G \times_H G = \{(g,g') \in G \times G : f(g) = f(g')\}$$
of $G \times G$. Its two projections to $G$ have the same composite with $f$. So if $f$ is a monomorphism, they are equal, which means that $f(g) = f(g')$ implies $g = g'$.

The regular epimorphisms are the surjective homomorphisms: every homomorphism $f : G \to H$ factors through the inclusion of the subgroup $\im(f) \subseteq H$, which is a monomorphism. If $f$ is a regular epimorphism, it is also an [extremal epimorphism](/morphism-property/extremal_epimorphism), so that this inclusion must be an isomorphism. Hence, $f$ is surjective. Conversely, if $f$ is surjective, then $f$ is the coequalizer of the two projections $G \times_H G \rightrightarrows G$ by the fundamental theorem on homomorphisms.

For an arbitrary epimorphism $f$, the inclusion of $\im(f)$ is a monomorphism and an epimorphism. Since the category of groups is balanced (<a href="/category/Grp?proof=balanced" data-allow-deduced>proof</a>), it is an isomorphism. Hence, all epimorphisms of groups are surjective.

Except for the fact that the category is balanced, these arguments do not use anything specific to groups. They also work for rings, modules, lattices, and all other types of algebraic structures that are defined by finitary operations and equations. We will now generalize them even further to algebraic structures with several underlying sets, one for each so-called sort. The examples above have only one sort, while a [group action](/category/GrpAct) has two, one for the group and one for the set.

A _many-sorted finitary algebraic theory_ $\T$ consists of a set of sorts, a set of operations $\sigma : (s_1,\dotsc,s_n) \to s$, where $n \in \IN$ and $s_1,\dotsc,s_n,s$ are sorts, and a set of equations between terms that are built from variables and these operations. A _$\T$-algebra_ $A$ consists of a set $A_s$ for every sort $s$ and a map
$$\sigma_A : A_{s_1} \times \cdots \times A_{s_n} \to A_s$$
for every operation $\sigma : (s_1,\dotsc,s_n) \to s$ of $\T$, such that the equations of $\T$ are satisfied. A _homomorphism_ $f : A \to B$ of $\T$-algebras consists of a map $f_s : A_s \to B_s$ for every sort $s$ such that
$$f_s \circ \sigma_A = \sigma_B \circ (f_{s_1} \times \cdots \times f_{s_n})$$
holds for every operation $\sigma : (s_1,\dotsc,s_n) \to s$ of $\T$. This defines the category $\Alg(\T)$ of $\T$-algebras. We call a category [finitary algebraic](/category-property/finitary_algebraic) if it is equivalent to $\Alg(\T)$ for some many-sorted finitary algebraic theory $\T$.

::: Proposition 1
Let $\T$ be a many-sorted finitary algebraic theory, and let $f : A \to B$ be a homomorphism of $\T$-algebras.

1. $f$ is an isomorphism if and only if each $f_s$ is bijective.
2. $f$ is a monomorphism if and only if each $f_s$ is injective.
3. $f$ is a regular epimorphism if and only if each $f_s$ is surjective.
4. If $\Alg(\T)$ is [balanced](/category-property/balanced), then $f$ is an epimorphism if and only if each $f_s$ is surjective.

:::

::: Proof
(1) If $f$ is an isomorphism with inverse $g : B \to A$, then $g_s$ is inverse to $f_s$ for every sort $s$, so that each $f_s$ is bijective. Conversely, assume that each $f_s$ is bijective. We need to show that the maps $f_s^{-1} : B_s \to A_s$ define a homomorphism $B \to A$. For every operation $\sigma : (s_1,\dotsc,s_n) \to s$, composing the equation $f_s \circ \sigma_A = \sigma_B \circ (f_{s_1} \times \cdots \times f_{s_n})$ with $f_s^{-1}$ on the left and with $f_{s_1}^{-1} \times \cdots \times f_{s_n}^{-1}$ on the right yields
$$\sigma_A \circ (f_{s_1}^{-1} \times \cdots \times f_{s_n}^{-1}) = f_s^{-1} \circ \sigma_B.$$

(2) If each $f_s$ is injective, then each $f_s$ is a monomorphism in $\Set$. Since homomorphisms are composed and compared separately for each sort, it follows that $f$ is a monomorphism. Conversely, let $f$ be a monomorphism. For every sort $s$, let
$$P_s \coloneqq \{(a,a') \in A_s \times A_s : f_s(a) = f_s(a')\}.$$
Since $f$ is a homomorphism, these sets define a subalgebra $P$ of the product algebra $A \times A$. The two projections $p,p' : P \rightrightarrows A$ are homomorphisms with $f \circ p = f \circ p'$. Since $f$ is a monomorphism, we get $p = p'$. Hence, if $a,a' \in A_s$ satisfy $f_s(a) = f_s(a')$, then $a = p_s(a,a') = p'_s(a,a') = a'$.

(3) Let $f$ be a regular epimorphism. For every operation $\sigma : (s_1,\dotsc,s_n) \to s$ and all $a_i \in A_{s_i}$ we have
$$\sigma_B(f_{s_1}(a_1),\dotsc,f_{s_n}(a_n)) = f_s(\sigma_A(a_1,\dotsc,a_n)) \in \im(f_s).$$
Hence, the images $\im(f_s) \subseteq B_s$ define a subalgebra $\im(f)$ of $B$, and $f$ factors through the inclusion $i : \im(f) \hookrightarrow B$. Since each $i_s$ is injective, $i$ is a monomorphism. Since every regular epimorphism is an extremal epimorphism ([overview](/content/relationships-epis-monos)), $i$ is an isomorphism. By (1), each $i_s$ is bijective. This means that $\im(f_s) = B_s$ for every sort $s$, i.e. each $f_s$ is surjective.

Conversely, assume that each $f_s$ is surjective. We show that $f$ is the coequalizer of the projections $p,p' : P \rightrightarrows A$ from the proof of (2). Let $g : A \to C$ be a homomorphism with $g \circ p = g \circ p'$. This means that for every sort $s$ and all $a,a' \in A_s$ with $f_s(a) = f_s(a')$ we have $g_s(a) = g_s(a')$. Since $f_s$ is surjective, there is a unique map $h_s : B_s \to C_s$ with $h_s \circ f_s = g_s$. It remains to show that the maps $h_s$ define a homomorphism $h : B \to C$. For every operation $\sigma : (s_1,\dotsc,s_n) \to s$ we have

$$
\begin{align*}
h_s \circ \sigma_B \circ (f_{s_1} \times \cdots \times f_{s_n}) & = h_s \circ f_s \circ \sigma_A \\
& = g_s \circ \sigma_A \\
& = \sigma_C \circ (g_{s_1} \times \cdots \times g_{s_n}) \\
& = \sigma_C \circ (h_{s_1} \times \cdots \times h_{s_n}) \circ (f_{s_1} \times \cdots \times f_{s_n}).
\end{align*}
$$

Since the map $f_{s_1} \times \cdots \times f_{s_n}$ is surjective, this implies $h_s \circ \sigma_B = \sigma_C \circ (h_{s_1} \times \cdots \times h_{s_n})$.

(4) If each $f_s$ is surjective, then $f$ is a regular epimorphism by (3), and in particular an epimorphism. Conversely, let $f$ be an epimorphism. As in the proof of (3), $f$ factors through the inclusion $i : \im(f) \hookrightarrow B$, which is a monomorphism. Since $f$ is an epimorphism, $i$ is an epimorphism as well. Since $\Alg(\T)$ is balanced, $i$ is an isomorphism. By (1), this means that each $i_s$ is bijective, i.e. that each $f_s$ is surjective.
:::

**Remark.** The assumption in the last statement that the category is balanced cannot be omitted. For example, the inclusion $\IZ \hookrightarrow \IQ$ is an epimorphism in $\CRing$ (<a href="/morphism/integer-rational-embedding?proof=epimorphism" data-allow-deduced>proof</a>), but it is not surjective.

## Generalization to multi-algebraic categories

The classifications can be generalized to [multi-algebraic](/category-property/multi-algebraic) categories, which we describe as categories of models of small FPC-sketches. We only prove this for regular epimorphisms, since the other cases are similar but easier.

::: Proposition 2
Let $\T$ be a small FPC-sketch, and let $\Mod(\T) \subseteq [\T,\Set]$ be the full subcategory of its models.

1. $\Mod(\T)$ is closed under pullbacks in $[\T,\Set]$. In particular, pullbacks in $\Mod(\T)$ are constructed pointwise.
2. For every morphism $\alpha : F \to G$ in $\Mod(\T)$, the subfunctor $\im(\alpha) \subseteq G$ defined by $\im(\alpha)(A) \coloneqq \im(\alpha_A)$ is a model.
3. A morphism in $\Mod(\T)$ is a regular epimorphism if and only if it is pointwise surjective.
4. $\Mod(\T)$ has [pullback-stable regular epimorphisms](/category-property/pullback-stable_regular_epimorphisms).

:::

::: Proof
(1) Let $F \to G$ and $H \to G$ be morphisms of models, and let $P \coloneqq F \times_G H$ be their pullback in $[\T,\Set]$, which is constructed pointwise. We need to show that $P$ is a model.

Since limits commute with limits, for each cone $(A \to A_i)_{i \in I}$ in $\T$ we have isomorphisms

$$
\begin{align*}
P(A) & = F(A) \times_{G(A)} H(A) \\
& \textstyle \cong \prod_{i \in I} F(A_i) \times_{\prod_{i \in I} G(A_i)} \prod_{i \in I} H(A_i) \\
& \textstyle \cong \prod_{i \in I} \bigl(F(A_i) \times_{G(A_i)} H(A_i)\bigr) \\
& \textstyle = \prod_{i \in I} P(A_i),
\end{align*}
$$

and one checks that the composite is the canonical map $P(A) \to \prod_{i \in I} P(A_i)$.

Since $\Set$ is infinitary extensive (<a href="/category/Set?proof=infinitary_extensive" data-allow-deduced>proof</a>), for each cocone $(A_j \to A)_{j \in J}$ in $\T$ we have isomorphisms

$$
\begin{align*}
\textstyle \coprod_{j \in J} P(A_j) & \textstyle = \coprod_{j \in J} \bigl(F(A_j) \times_{G(A_j)} H(A_j)\bigr) \\
& \textstyle \cong \coprod_{j \in J} F(A_j) \times_{\coprod_{j \in J} G(A_j)} \coprod_{j \in J} H(A_j) \\
& \cong F(A) \times_{G(A)} H(A) \\
& = P(A),
\end{align*}
$$

and one checks that the composite is the canonical map $\coprod_{j \in J} P(A_j) \to P(A)$.

(2) Since $\alpha$ is natural, $\im(\alpha)$ is indeed a subfunctor of $G$. Hence, $\alpha = \iota \circ \pi$, where $\pi : F \to \im(\alpha)$ is pointwise surjective and $\iota : \im(\alpha) \hookrightarrow G$ is pointwise injective.

For each cone $(A \to A_i)_{i \in I}$ in $\T$, consider the commutative diagram
$$\begin{CD} F(A) @>{\sim}>> {\textstyle \prod_{i \in I} F(A_i)} \\ @V{\pi_A}VV @VV{\prod_{i \in I} \pi_{A_i}}V \\ \im(\alpha)(A) @>>> {\textstyle \prod_{i \in I} \im(\alpha)(A_i)} \\ @V{\iota_A}VV @VV{\prod_{i \in I} \iota_{A_i}}V \\ G(A) @>>{\sim}> {\textstyle \prod_{i \in I} G(A_i),} \end{CD}$$
whose upper and lower horizontal maps are bijective since $F$ and $G$ are models. Since products of surjective maps are surjective, the upper right map is surjective. By the upper square, the middle horizontal map is therefore surjective. Since $\iota_A$ is injective, the lower square shows that the middle horizontal map is also injective. Hence, it is bijective.

The proof for cocones is similar: for each cocone $(A_j \to A)_{j \in J}$ in $\T$, consider the commutative diagram
$$\begin{CD} {\textstyle \coprod_{j \in J} F(A_j)} @>{\sim}>> F(A) \\ @V{\coprod_{j \in J} \pi_{A_j}}VV @VV{\pi_A}V \\ {\textstyle \coprod_{j \in J} \im(\alpha)(A_j)} @>>> \im(\alpha)(A) \\ @V{\coprod_{j \in J} \iota_{A_j}}VV @VV{\iota_A}V \\ {\textstyle \coprod_{j \in J} G(A_j)} @>>{\sim}> G(A), \end{CD}$$
whose upper and lower horizontal maps are bijective since $F$ and $G$ are models. Since $\pi_A$ is surjective, the upper square shows that the middle horizontal map is surjective. Since coproducts of injective maps are injective, the lower left map is injective. By the lower square, the middle horizontal map is therefore injective. Hence, it is bijective.

(3) Let $\alpha : F \to G$ be a regular epimorphism in $\Mod(\T)$. By (2), $\alpha$ factors in $\Mod(\T)$ through the inclusion $\iota : \im(\alpha) \hookrightarrow G$. Since $\iota$ is pointwise injective, it is a monomorphism. Since every regular epimorphism is an extremal epimorphism, $\iota$ is an isomorphism, hence pointwise bijective. This means $\im(\alpha) = G$, i.e. $\alpha$ is pointwise surjective.

Conversely, let $\alpha : F \to G$ be a pointwise surjective morphism of models. By (1), its kernel pair $F \times_G F \rightrightarrows F$ in $[\T,\Set]$ lies in $\Mod(\T)$. Every surjective map of sets is the coequalizer of its kernel pair. Since colimits in $[\T,\Set]$ are constructed pointwise, it follows that $\alpha$ is the coequalizer of its kernel pair in $[\T,\Set]$, and hence also in the full subcategory $\Mod(\T)$.

(4) This follows from (1) and (3), since surjective maps are stable under pullbacks in $\Set$.
:::

**Remark.** The proofs also work with sketches where the discrete cones are not necessarily finite.
