---
title: Projective abelian sheaves
description: We classify the projective abelian sheaves on locally connected T1-spaces and show that the constant sheaf Z is projective on totally disconnected compact Hausdorff spaces.
---

# Projective abelian sheaves

Let $X$ be a topological space. We study the projective objects of the [category of abelian sheaves](</category/Sh(X,Ab)>) $\Sh(X,\Ab)$ on $X$. They depend heavily on $X$: for $X = \IR$, only the trivial abelian sheaf is projective ([Proposition 2](#proposition_2)), whereas for the Cantor set, the constant sheaf $\underline{\IZ}$ is projective ([Proposition 3](#proposition_3)).

For an abelian group $A$, the _constant sheaf_ $\underline{A}$ maps an open set $W \subseteq X$ to the group of locally constant maps $W \to A$. The functor $\Ab \to \Sh(X,\Ab)$, $A \mapsto \underline{A}$ is left adjoint to the global sections functor $F \mapsto F(X)$. For an open set $V \subseteq X$, let $\IZ_V$ be the abelian sheaf associated to the presheaf that maps an open set $W \subseteq X$ to $\IZ$ if $W \subseteq V$, and to $0$ otherwise. Its sections over an open set $W \subseteq X$ are the locally constant maps $W \to \IZ$ that vanish on $W \setminus V$. For every abelian sheaf $F$, we have $\Hom(\IZ_V,F) \cong F(V)$.

We use that the epimorphisms of $\Sh(X,\Ab)$ are the locally surjective morphisms (<a href="/category/Sh(X,Ab)?proof=epimorphism" data-allow-deduced>proof</a>).

::: Lemma 1
Let $X$ be a $T_1$-space and $P$ a projective abelian sheaf on $X$. Then $P(C) = 0$ for every connected open set $C \subseteq X$ with at least two points. In particular, $P_x = 0$ for every non-isolated point $x \in X$ that has a basis of connected open neighborhoods.
:::

::: Proof
Let $C \subseteq X$ be a connected open set with distinct points $x,y \in C$. Since $X$ is a $T_1$-space, every open set $W \subseteq X$ is the union of the open sets $W \setminus \{x\}$ and $W \setminus \{y\}$ of $X$, neither of which contains $C$. Hence, every section of $P$ is locally a restriction of sections over open sets $V$ with $C \not\subseteq V$. Thus, the morphism
$$\textstyle q : \bigoplus_{V \not\supseteq C} \bigoplus_{t \in P(V)} \IZ_V \to P,$$
which is induced by the sections $t \in P(V)$, is locally surjective and hence an epimorphism. Since $P$ is projective, $q$ has a section, so that $P$ is a subobject of the direct sum and hence of the corresponding product, since $\Sh(X,\Ab)$ satisfies [CIP](/category-property/CIP) (<a href="/category/Sh(X,Ab)?proof=CIP" data-allow-deduced>proof</a>). The sections of a product are the families of sections of its factors. Thus, $P(C)$ embeds into a product of groups $\IZ_V(C)$ with $C \not\subseteq V$, and it suffices to show that these groups are trivial. An element of $\IZ_V(C)$ is a locally constant map $C \to \IZ$ that vanishes on the non-empty set $C \setminus V$. Since $C$ is connected, it is constant, and hence zero.

Finally, let $x \in X$ be a non-isolated point with a basis of connected open neighborhoods. Since $\{x\}$ is not open in $X$, each of these neighborhoods has at least two points. Hence, $P_x$ is a colimit of zero groups, and $P_x = 0$.
:::

::: Proposition 2
Let $X$ be a [locally connected](https://en.wikipedia.org/wiki/Locally_connected_space) $T_1$-space. An abelian sheaf $P$ on $X$ is projective if and only if all of its stalks are free abelian groups and its stalks at the non-isolated points are trivial. In particular, if $X$ has no isolated points (e.g. $X = \IR$), only the trivial abelian sheaf is projective.
:::

::: Proof
Let $D \subseteq X$ be the set of isolated points and $X' \coloneqq X \setminus D$. The set $D$ is open in $X$ as a union of singletons that are open in $X$. We show that $X'$ is open in $X$ as well. Let $x \in X'$, and let $C$ be a connected open neighborhood of $x$. We show that $C \subseteq X'$. Let $y \in C$. If $y \notin X'$, i.e. $\{y\}$ is open in $X$, then $\{y\}$ is open in $C$, and it is closed in $C$ since $X$ is a $T_1$-space. Since $C$ is connected, this implies $C = \{y\}$, so that $x = y \notin X'$, a contradiction. Hence, $y \in X'$.

Thus, $X$ is the disjoint union of the open subspaces $D$ and $X'$, and the restrictions induce an equivalence
$$\textstyle \Sh(X,\Ab) \simeq \Sh(D,\Ab) \times \Sh(X',\Ab) \simeq \prod_{d \in D} \Ab \times \Sh(X',\Ab),$$
where the second equivalence maps a sheaf $F$ on the discrete space $D$ to $(F(\{d\}))_{d \in D}$. Since $\{d\}$ is open in $X$ for $d \in D$, we have $P(\{d\}) = P_d$. By [Lemma 2 on projective objects](/content/projective-objects#lemma_2), $P$ is projective if and only if each $P_d$ is projective in $\Ab$, i.e. free (<a href="/category/Ab?proof=projective_objects" data-allow-deduced>proof</a>), and $P|_{X'}$ is projective in $\Sh(X',\Ab)$.

It remains to show that the only projective abelian sheaf on $X'$ is the trivial one. The space $X'$ is a $T_1$-space, locally connected, and has no isolated points. By [Lemma 1](#lemma_1), every projective abelian sheaf on $X'$ has trivial stalks and is therefore trivial.
:::

::: Proposition 3
Let $X$ be a topological space such that every open covering of $X$ can be refined to a covering of $X$ by pairwise disjoint open sets. Then the constant sheaf $\underline{\IZ}$ is projective in $\Sh(X,\Ab)$. This applies to every totally disconnected compact Hausdorff space $X$, such as the Cantor set.
:::

::: Proof
Since the constant sheaf functor is left adjoint to the global sections functor, $\Hom(\underline{\IZ},F) \cong F(X)$ naturally in $F$. Hence, we need to show that the global sections functor preserves epimorphisms. Let $e : F \to G$ be an epimorphism and $g \in G(X)$. There is an open covering of $X$ by open sets $U$ such that $g|_U$ lies in the image of $e(U) : F(U) \to G(U)$. By assumption, it is refined by a covering of $X$ by pairwise disjoint open sets $W_k$ for $k \in K$. Choose sections $f_k \in F(W_k)$ with $e(W_k)(f_k) = g|_{W_k}$. Since the sets $W_k$ are pairwise disjoint, these sections are trivially compatible, so that they glue to a section $f \in F(X)$. Then $e(X)(f)$ and $g$ agree on each $W_k$, so that $e(X)(f) = g$.

Now let $X$ be a totally disconnected compact Hausdorff space. We prove the well-known fact that $X$ has a basis of sets that are open and closed in $X$. Let $x \in X$, and let $U \subseteq X$ be an open neighborhood of $x$. The intersection of all subsets of $X$ containing $x$ that are open and closed in $X$ is the connected component of $x$ ([SP/08ZN](https://stacks.math.columbia.edu/tag/08ZN)), which is $\{x\}$. Hence, the complements of these subsets cover the compact set $X \setminus U$, so that finitely many of them suffice. The intersection of the corresponding finitely many subsets is open and closed in $X$, contains $x$, and is contained in $U$. Every open covering of $X$ is refined by a covering by such sets, of which finitely many sets $W_1,\dotsc,W_n$ cover $X$, since $X$ is compact. The sets $W_k \setminus (W_1 \cup \dotsb \cup W_{k-1})$ for $1 \leq k \leq n$ are open in $X$, pairwise disjoint, and cover $X$, and they refine the given covering.
:::
