---
title: Complemented subobjects
description: Results on categories with complemented subobjects, used to decide this property for many categories in the database.
---

# Complemented subobjects

This page collects results on categories with [complemented subobjects](/category-property/complemented_subobjects). They are used to decide this property for many categories in the database.

The definition of complemented subobjects requires a smallest subobject $\bot_X \hookrightarrow X$ for every object $X$. If the category has a strict initial object $0$, for example if it is [extensive](/category-property/extensive), this is the unique morphism $0 \to X$ ([proof](/category-implication/strict_initial_smallest_subobjects)).

A partially ordered collection $(P,\leq)$ with a least element $\bot$ and a greatest element $\top$ is called complemented if every $a \in P$ has a complement $a' \in P$, i.e. $a \wedge a' = \bot$ and $a \vee a' = \top$. It is not required that all finite joins and finite meets exist.

::: Lemma 1
Every complemented totally ordered collection has at most two elements.
:::

::: Proof
If $a'$ is a complement of $a$, we have $a \leq a'$ or $a' \leq a$, hence $\{a,a'\} = \{a \wedge a', a \vee a'\} = \{\bot,\top\}$.
:::

::: Corollary 2
Let $\C$ be a category with complemented subobjects, and let $X$ be an object such that $\Sub_{\C}(X)$ is totally ordered. Then $\Sub_{\C}(X)$ has at most two elements.
:::

::: Proof
By definition, $\Sub_{\C}(X)$ is complemented. Now apply [Lemma 1](#lemma_1).
:::

The next result shows that in a suitable extensive category, complements of subobjects are the same as coproduct decompositions:

::: Lemma 3
Let $\C$ be an extensive category, and let $m_1 : A_1 \to X$ and $m_2 : A_2 \to X$ be morphisms. If $X$, together with $m_1$ and $m_2$, is a coproduct of $A_1$ and $A_2$, then $m_1$ and $m_2$ are monomorphisms and $m_2$ is a complement of $m_1$ in $\Sub_{\C}(X)$. The converse holds if the pullback $A_1 \times_X A_2$ exists, in particular if $\C$ has pullbacks.
:::

::: Proof
Let $0$ be an initial object. Since $\C$ is extensive, $0$ is strict, so that $0 \hookrightarrow X$ is the smallest subobject of $X$ as recalled in the introduction.

($\implies$) Assume that $X$, together with $m_1$ and $m_2$, is a coproduct of $A_1$ and $A_2$. Since finite coproducts are disjoint, $m_1$ and $m_2$ are monomorphisms, and the pullback $A_1 \times_X A_2$ is initial.

Let $n : B \hookrightarrow X$ be a monomorphism that factors through $m_1$ and $m_2$, say $n = m_1 \circ a_1 = m_2 \circ a_2$ with morphisms $a_1 : B \to A_1$ and $a_2 : B \to A_2$. Then $a_1$ and $a_2$ induce a morphism $B \to A_1 \times_X A_2$. Since $A_1 \times_X A_2$ is initial and $0$ is strict, $B$ is initial. Hence, $n$ factors through $0 \hookrightarrow X$.

Let $n : B \hookrightarrow X$ be a monomorphism through which $m_1$ and $m_2$ factor, say $m_1 = n \circ b_1$ and $m_2 = n \circ b_2$ with morphisms $b_1 : A_1 \to B$ and $b_2 : A_2 \to B$. By the universal property of the coproduct, there is a morphism $b : X \to B$ with $b \circ m_1 = b_1$ and $b \circ m_2 = b_2$. Then $n \circ b \circ m_1 = m_1$ and $n \circ b \circ m_2 = m_2$, so that $n \circ b = \id_X$ by the uniqueness in the universal property of the coproduct. Thus, $n$ is a split epimorphism and a monomorphism, i.e. an isomorphism. Hence, $m_2$ is a complement of $m_1$.

($\impliedby$) Assume that the pullback $A_1 \times_X A_2$ exists, that $m_1$ and $m_2$ are monomorphisms, and that $m_2$ is a complement of $m_1$. In what follows, $i$ and $j$ denote elements of $\{1,2\}$.

**Claim 1.** For $i \neq j$, the pullback $A_i \times_X A_j$ is initial.

The projection $p : A_i \times_X A_j \to A_i$ is a monomorphism, since it is a pullback of the monomorphism $m_j$. Hence, $m_i \circ p$ is a monomorphism that factors through $m_i$ and, since the pullback square commutes, through $m_j$. Since $m_2$ is a complement of $m_1$, it factors through $0 \hookrightarrow X$. Thus, there is a morphism $A_i \times_X A_j \to 0$. Since $0$ is strict, Claim 1 follows.

**Claim 2.** The object $X$, together with $m_1$ and $m_2$, is a coproduct of $A_1$ and $A_2$.

Let $\iota_1, \iota_2$ be the inclusions of the coproduct $A_1 + A_2$, and let $f : A_1 + A_2 \to X$ be the morphism with $f \circ \iota_i = m_i$. It suffices to show that $f$ is a monomorphism, because then it is an isomorphism, since $m_1$ and $m_2$ factor through $f$ and $m_2$ is a complement of $m_1$.

Let $g,h : T \rightrightarrows A_1 + A_2$ be morphisms with $f \circ g = f \circ h$. Since finite coproducts are pullback-stable, as in the proof of <a href="/category-implication/monic_inclusions_coproduct-stable_monos">this result</a>, $T$ is a coproduct of objects $T_{ij}$ for $i,j \in \{1,2\}$ with inclusions $e_{ij} : T_{ij} \to T$ such that there are morphisms $g_{ij} : T_{ij} \to A_i$ and $h_{ij} : T_{ij} \to A_j$ with $g \circ e_{ij} = \iota_i \circ g_{ij}$ and $h \circ e_{ij} = \iota_j \circ h_{ij}$. Hence, it suffices to show that $g \circ e_{ij} = h \circ e_{ij}$ for all $i,j$. We compute

$$
\begin{align*}
m_i \circ g_{ij} & = f \circ \iota_i \circ g_{ij} = f \circ g \circ e_{ij} \\
& = f \circ h \circ e_{ij} = f \circ \iota_j \circ h_{ij} = m_j \circ h_{ij}.
\end{align*}
$$

If $i = j$, then $g_{ij} = h_{ij}$, since $m_i$ is a monomorphism, hence
$$g \circ e_{ij} = \iota_i \circ g_{ij} = \iota_j \circ h_{ij} = h \circ e_{ij}.$$
If $i \neq j$, the computation yields a morphism $T_{ij} \to A_i \times_X A_j$. Since $A_i \times_X A_j$ is initial by Claim 1, and the initial object is strict, $T_{ij}$ is initial. Hence, again $g \circ e_{ij} = h \circ e_{ij}$.
:::

::: Corollary 4
Let $\C$ be an extensive category with pullbacks and complemented subobjects. Let $X$ be an object such that every morphism from $X$ to a coproduct of two objects factors through one of the coproduct inclusions. Then $\Sub_{\C}(X)$ has at most two elements.
:::

This applies in particular to every [connected object](https://ncatlab.org/nlab/show/connected+object) $X$, which has the additional requirement of being non-initial.

::: Proof
Let $0$ be an initial object. Let $m_1 : A_1 \hookrightarrow X$ be a monomorphism, and let $m_2 : A_2 \hookrightarrow X$ be a complement of $m_1$. By [Lemma 3](#lemma_3), we have $X = A_1 + A_2$ with coproduct inclusions $m_1$ and $m_2$. By assumption, $\id_X$ factors through $m_1$ or $m_2$.

If $\id_X$ factors through $m_1$, then $m_1$ is a split epimorphism and a monomorphism, i.e. an isomorphism. Thus, $m_1$ represents the largest subobject of $X$.

If $\id_X$ factors through $m_2$, then $m_2$ is an isomorphism for the same reason, so that $m_1$ factors through $m_2$. Since $m_1$ also factors through itself and $m_2$ is a complement of $m_1$, it factors through $0 \hookrightarrow X$, which represents the smallest subobject of $X$ as recalled in the introduction.

Hence, every subobject of $X$ is the smallest or the largest one.
:::

The next result generalizes the fact that for a monoid $M$, the [category of $M$-sets](/category/M-Set) has complemented subobjects if and only if $M$ is a group.

::: Proposition 5
Let $\C$ be a category. If $\C$ is a groupoid, then the functor category $[\C,\Set]$ has complemented subobjects. The converse holds if $\C$ is locally small.
:::

::: Proof
Limits and colimits in $[\C,\Set]$ are computed pointwise. Since $\Set$ has pullbacks and is extensive (<a href="/category/Set?proof=extensive" data-allow-deduced>proof</a>), it has pullback-stable finite coproducts and disjoint finite coproducts. Hence, $[\C,\Set]$ has pullbacks, pullback-stable finite coproducts, and disjoint finite coproducts, so that it is extensive. Moreover, the monomorphisms of $[\C,\Set]$ are the pointwise injective morphisms, since pullbacks are computed pointwise. Hence, for every functor $X : \C \to \Set$, the subobjects of $X$ correspond to the subfunctors of $X$, ordered by pointwise inclusion.

($\implies$) Assume that $\C$ is a groupoid. Let $X : \C \to \Set$ be a functor, and let $U \subseteq X$ be a subfunctor. Let $(X \setminus U)(A) \coloneqq X(A) \setminus U(A)$ for every object $A$. We claim that this defines a subfunctor $X \setminus U \subseteq X$. To see this, let $h : A \to B$ be a morphism and $x \in X(A) \setminus U(A)$. Since $\C$ is a groupoid, $X(h)$ is bijective with inverse $X(h^{-1})$. If $X(h)(x) \in U(B)$, then $x = X(h^{-1})(X(h)(x)) \in U(A)$, which is not the case. Hence, $X(h)(x) \in X(B) \setminus U(B)$. Now the <a href="/category/Set?proof=complemented_subobjects">proof</a> that $\Set$ has complemented subobjects, applied to each object $A$, shows that the empty subfunctor is the smallest subfunctor of $X$ and that $X \setminus U$ is a complement of $U$.

($\impliedby$) Assume that $\C$ is locally small and that $[\C,\Set]$ has complemented subobjects.

**Claim 1.** For every object $A$ of $\C$, the functor $\Hom(A,-)$ has at most two subfunctors.

Let $X \coloneqq \Hom(A,-)$. Since the subobjects of $X$ correspond to its subfunctors, by [Corollary 4](#corollary_4) it suffices to show that every morphism from $X$ to a coproduct of two functors factors through one of the coproduct inclusions. Let $F_1, F_2 : \C \rightrightarrows \Set$ be functors. By the Yoneda lemma, the canonical map $\Hom(X,F_1) \sqcup \Hom(X,F_2) \to \Hom(X,F_1 + F_2)$ identifies with the canonical map $F_1(A) \sqcup F_2(A) \to (F_1 + F_2)(A)$, which is bijective, since coproducts are computed pointwise. Hence, it is bijective as well. This proves Claim 1.

**Claim 2.** Every morphism $f : A \to B$ in $\C$ is a split monomorphism.

Let $X \coloneqq \Hom(A,-)$, and let $S(C) \coloneqq \{g \circ f : g \in \Hom(B,C)\} \subseteq X(C)$ for every object $C$. This defines a subfunctor $S \subseteq X$. Since $f \in S(B)$, it is not the empty subfunctor, so that $S = X$ by Claim 1. In particular, $\id_A \in S(A)$, i.e. $\id_A = g \circ f$ for some morphism $g : B \to A$. This proves Claim 2.

**Claim 3.** Every morphism $f : A \to B$ in $\C$ is an isomorphism.

By Claim 2, there is a morphism $g : B \to A$ with $g \circ f = \id_A$. By Claim 2 again, $g$ is a split monomorphism. Since $g$ is also a split epimorphism, it is an isomorphism. Hence, $f = g^{-1}$ is an isomorphism.
:::

The next result is used to show that concrete categories with a bijective monomorphism that is not an isomorphism, such as [$\PMet$](/category/PMet), do not have complemented subobjects.

::: Lemma 6
Let $\C$ be a category with complemented subobjects, a terminal object $1$, and a strict initial object $0$, such that every non-initial object $Y$ admits a morphism $1 \to Y$. Then every monomorphism $m : A \hookrightarrow X$ such that $\Hom(1,m) : \Hom(1,A) \hookrightarrow \Hom(1,X)$ is bijective is an isomorphism.
:::

::: Proof
If $1$ is initial, then every object is initial, since it admits a morphism to $1$ and $0$ is strict. Then $m$ is a morphism between initial objects, hence an isomorphism. Now let $1$ be non-initial.

Since $0$ is strict, the unique morphism $0 \hookrightarrow X$ represents the smallest subobject of $X$ as recalled in the introduction. Let $n : Y \hookrightarrow X$ be a complement of $m$. We claim that $Y$ is initial. Otherwise, choose a morphism $y : 1 \to Y$. The morphism $n \circ y : 1 \to X$ is a monomorphism, since $1$ is terminal. It factors through $n$, and through $m$, since $\Hom(1,m)$ is bijective. Hence, it factors through the meet $0 \hookrightarrow X$ of $m$ and $n$. This gives a morphism $1 \to 0$, so that $1$ is initial, since $0$ is strict. This contradiction proves the claim.

Hence, $n$ factors through $0 \hookrightarrow X$, and hence through $m$. Thus, $n \leq m$ in $\Sub_{\C}(X)$, so that $\top_X = m \vee n = m$, i.e. $m$ is an isomorphism.
:::

The next result generalizes Diaconescu's theorem, which states that an elementary topos in which every epimorphism is split is Boolean (<a href="https://ncatlab.org/nlab/show/Topos+Theory">Johnstone</a>, Thm. 5.23).

::: Proposition 7
Let $\C$ be an extensive category in which every epimorphism is split. Then every regular monomorphism that has a cokernel pair is a coproduct inclusion. In particular, it has a complement.
:::

::: Proof
Let $m : A \hookrightarrow X$ be a regular monomorphism that has a cokernel pair. By [Lemma 3](#lemma_3), it suffices to show that $m$ is a coproduct inclusion.

We first construct a section of the morphism induced by the cokernel pair of $m$. Let $q_1, q_2 : X \rightrightarrows X +_A X$ be this cokernel pair, let $\iota_1, \iota_2 : X \rightrightarrows X + X$ be the coproduct inclusions, and let $q : X + X \to X +_A X$ be the morphism with $q \circ \iota_1 = q_1$ and $q \circ \iota_2 = q_2$. It is an epimorphism, so by assumption it has a section $s : X +_A X \to X + X$.

The idea is to decompose $X$ according to the summands of $X + X$ through which $s \circ q_1$ and $s \circ q_2$ factor. In what follows, $i$ and $j$ denote elements of $\{1,2\}$. Since finite coproducts are pullback-stable, as in the proof of <a href="/category-implication/monic_inclusions_coproduct-stable_monos">this result</a>, $X$ is a coproduct of objects $X_{ij}$ with inclusions $e_{ij} : X_{ij} \to X$ such that there are morphisms $a_{ij}, b_{ij} : X_{ij} \rightrightarrows X$ with

$$
\begin{align*}
s \circ q_1 \circ e_{ij} & = \iota_i \circ a_{ij}, \\
s \circ q_2 \circ e_{ij} & = \iota_j \circ b_{ij}.
\end{align*}
$$

**Claim 1.** We have

$$
\begin{align*}
a_{ij} & = e_{ij}, \\
b_{ij} & = e_{ij}, \\
q_1 \circ e_{ij} & = q_i \circ e_{ij}, \\
q_2 \circ e_{ij} & = q_j \circ e_{ij}.
\end{align*}
$$

To see this, we use $q \circ s = \id_{X +_A X}$ and $q \circ \iota_i = q_i$ to compute
$$q_1 \circ e_{ij} = q \circ s \circ q_1 \circ e_{ij} = q \circ \iota_i \circ a_{ij} = q_i \circ a_{ij}.$$
Let $\nabla : X +_A X \to X$ be the codiagonal, i.e. the morphism with $\nabla \circ q_1 = \id_X$ and $\nabla \circ q_2 = \id_X$. Composing the previous equation with $\nabla$ gives
$$e_{ij} = \nabla \circ q_1 \circ e_{ij} = \nabla \circ q_i \circ a_{ij} = a_{ij}.$$
Hence, $q_1 \circ e_{ij} = q_i \circ e_{ij}$. Likewise, $q_2 \circ e_{ij} = q_j \circ b_{ij}$, hence $e_{ij} = b_{ij}$ and $q_2 \circ e_{ij} = q_j \circ e_{ij}$. This proves Claim 1.

**Claim 2.** If $i = 2$ or $j = 1$, then $e_{ij}$ factors through $m$.

By Claim 1, if $i = 2$, then $q_1 \circ e_{ij} = q_2 \circ e_{ij}$, and if $j = 1$, then $q_2 \circ e_{ij} = q_1 \circ e_{ij}$. In both cases, $e_{ij}$ equalizes $q_1$ and $q_2$. Since $m$ is a regular monomorphism, it is an equalizer of $q_1$ and $q_2$ by the dual of [this lemma](/content/regular-epis-kernel-pairs). Hence, $e_{ij}$ factors through $m$. This proves Claim 2.

**Claim 3.** Let $t : T \to X_{12}$ be a morphism such that $e_{12} \circ t$ factors through $m$. Then $T$ is initial.

Since $q_1 \circ m = q_2 \circ m$, we have $q_1 \circ e_{12} \circ t = q_2 \circ e_{12} \circ t$. Using the definition of $a_{12}$ and $b_{12}$ and Claim 1, we get

$$
\begin{align*}
\iota_1 \circ e_{12} \circ t & = s \circ q_1 \circ e_{12} \circ t \\
& = s \circ q_2 \circ e_{12} \circ t = \iota_2 \circ e_{12} \circ t.
\end{align*}
$$

Let $0$ be an initial object. Since the coproduct $X + X$ is disjoint, the pullback of $\iota_1$ and $\iota_2$ is $0$, so this gives a morphism $T \to 0$. Since $\C$ is extensive, $0$ is strict, so that $T$ is initial. This proves Claim 3.

**Claim 4.** Let $A' \coloneqq X_{12}$ and $m' \coloneqq e_{12}$. Then $X$, together with $m$ and $m'$, is a coproduct of $A$ and $A'$.

Let $B$ be a coproduct of $X_{11}$, $X_{21}$, and $X_{22}$, with inclusions $\kappa_{ij} : X_{ij} \to B$, and let $n : B \to X$ be the morphism with $n \circ \kappa_{ij} = e_{ij}$ for $(i,j) \neq (1,2)$. Then $X$, together with $n$ and $m'$, is a coproduct of $B$ and $A'$. Since finite coproducts are disjoint, $n$ is a monomorphism. Hence, it suffices to show that $m$ and $n$ represent the same subobject of $X$, i.e. that each of them factors through the other.

We first show that $n$ factors through $m$. By Claim 2, there are morphisms $c_{ij} : X_{ij} \to A$ with $m \circ c_{ij} = e_{ij}$ for $(i,j) \neq (1,2)$. Let $c : B \to A$ be the morphism with $c \circ \kappa_{ij} = c_{ij}$. Then $m \circ c \circ \kappa_{ij} = m \circ c_{ij} = e_{ij} = n \circ \kappa_{ij}$ for $(i,j) \neq (1,2)$, hence $m \circ c = n$.

Conversely, we show that $m$ factors through $n$. Since finite coproducts are pullback-stable, the pullbacks of $n$ and $m'$ along $m$ exist. Let $p_A : A \times_X B \to A$ and $p_B : A \times_X B \to B$ be the projections of the first pullback, and $p'_A : A \times_X A' \to A$ and $p_{A'} : A \times_X A' \to A'$ those of the second one, so that $m \circ p_A = n \circ p_B$ and $m \circ p'_A = m' \circ p_{A'}$. Moreover, $A$, together with $p_A$ and $p'_A$, is a coproduct of $A \times_X B$ and $A \times_X A'$. Since $m' \circ p_{A'} = m \circ p'_A$ factors through $m$, Claim 3, applied to $p_{A'}$, shows that $A \times_X A'$ is initial. Hence, $p_A$ is an isomorphism, and
$$n \circ p_B \circ p_A^{-1} = m \circ p_A \circ p_A^{-1} = m.$$
:::
