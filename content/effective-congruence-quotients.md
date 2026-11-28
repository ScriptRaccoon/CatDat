---
title: Congruences as kernel pairs of their quotients
description: If a congruence has a quotient, it is the kernel pair of this quotient, provided that the congruence is effective or the quotient is a split coequalizer.
---

# Congruences as kernel pairs of their quotients

Recall that a congruence $R \rightrightarrows X$ is called effective if it is the kernel pair of some morphism with domain $X$. The next result shows that, in many situations, this morphism can be chosen canonically, namely as the quotient of the congruence, provided that it exists. It also gives a criterion for effectivity.

Recall that a morphism $p : X \to Q$ is a _split coequalizer_ of a pair of morphisms $q_1,q_2 : R \rightrightarrows X$ if there are morphisms $s : Q \to X$ and $t : X \to R$ with

$$
\begin{align*}
p \circ q_1 & = p \circ q_2, & p \circ s & = \id_Q, \\
q_1 \circ t & = \id_X, & q_2 \circ t & = s \circ p.
\end{align*}
$$

Every split coequalizer is a coequalizer.

::: Lemma
Let $q_1,q_2 : R \rightrightarrows X$ be a congruence with a coequalizer $p : X \to X/R$. If $q_1,q_2$ is effective or $p$ is a split coequalizer, then $q_1,q_2$ is the kernel pair of $p$. That is, the square
$$\begin{CD} R @> q_1 >> X \\ @V q_2 VV @VV p V \\ X @>> p > X/R \end{CD}$$
is a pullback. In particular, a congruence with a split coequalizer is effective.
:::

::: Proof
In both cases, let $a, b : T \rightrightarrows X$ be morphisms with $p \circ a = p \circ b$. We need to show that the pair $a,b$ factors uniquely through the pair $q_1,q_2$.

Assume that $q_1,q_2$ is effective, and let $h : X \to Z$ be a morphism such that $q_1,q_2$ is the kernel pair of $h$. By the universal property of the coequalizer, there is a unique morphism
$$\bar h : X/R \to Z$$
such that $h = \bar h \circ p$. Then
$$h \circ a = \bar h \circ p \circ a = \bar h \circ p \circ b = h \circ b.$$
Since $q_1,q_2$ is the kernel pair of $h$, this means that the pair $a, b$ factors uniquely through the pair $q_1,q_2$.

Now assume that $p$ is a split coequalizer, with morphisms $s : X/R \to X$ and $t : X \to R$ as above. Since $q_1,q_2$ is a congruence, the image of the map

$$
\begin{align*}
\Hom(T,R) & \to \Hom(T,X) \times \Hom(T,X), \\
u & \mapsto (q_1 \circ u, q_2 \circ u)
\end{align*}
$$

is an equivalence relation $\sim$ on $\Hom(T,X)$, and this map is injective. The morphism $t \circ a : T \to R$ satisfies
$$q_1 \circ t \circ a = a, \quad q_2 \circ t \circ a = s \circ p \circ a,$$
so that $a \sim s \circ p \circ a$. Similarly, $b \sim s \circ p \circ b$. Since $s \circ p \circ a = s \circ p \circ b$, symmetry and transitivity give $a \sim b$. This means that the pair $a,b$ factors through the pair $q_1,q_2$, and the factorization is unique by injectivity.
:::

The first case is similar to the [lemma](/content/regular-epis-kernel-pairs) that a regular monomorphism is the equalizer of its cokernel pair, provided that the cokernel pair exists.

<!-- TODO: Are these results deducible from one another? -->

<!-- TODO: Rename the slug to match the title (e.g. congruence-kernel-pairs). -->
