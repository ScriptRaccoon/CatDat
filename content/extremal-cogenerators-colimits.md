---
title: Inclusions containing an extremal cogenerating collection
description: If a full subcategory contains an extremal cogenerating collection of the ambient category, the inclusion functor preserves all colimits that exist in both categories.
---

# Inclusions containing an extremal cogenerating collection

The inclusion functor of a full subcategory does not preserve colimits in general. For example, the inclusion functor $\Haus \hookrightarrow \Top$ does not preserve the pushout of the diagram $\IR \leftarrow \IR \setminus \{0\} \rightarrow \IR$. The pushout in $\Haus$ is $\IR$, whereas in $\Top$ it is $\IR \sqcup_{\IR \setminus \{0\}} \IR$, the [line with a doubled origin](https://ncatlab.org/nlab/show/line+with+two+origins).

However, there is a sufficient criterion that we can use in many proofs. To get the idea, let us first look at the inclusion functor $\FinSet \hookrightarrow \Set$, but readers may also skip directly to the [lemma](#lemma).

Take a diagram $D : \I \to \FinSet$ that has a colimit $(u_i : D(i) \to X)$ in $\FinSet$. We want to show that it is also a colimit in $\Set$. So let $(v_i : D(i) \to Y)$ be the colimit in $\Set$. Since $(u_i)$ is a cocone in $\Set$ as well, we get a unique map $f : Y \to X$ with $f \circ v_i = u_i$ for all $i \in \I$, and we need to show that $f$ is bijective.

The two universal properties tell us that $X$ and $Y$ look the same from the perspective of any finite set $T$: maps $X \to T$ correspond to cocones from $D$ to $T$, because $X$ is a colimit in $\FinSet$ and $T$ is finite, and maps $Y \to T$ correspond to cocones from $D$ to $T$, because $Y$ is a colimit in $\Set$. Since $f \circ v_i = u_i$, these two correspondences are compatible, which means that

$$f^* : \Hom(X,T) \to \Hom(Y,T), \quad h \mapsto h \circ f$$

is a bijection. Now we choose $T \coloneqq \{0,1\}$. Maps into $\{0,1\}$ are the same as subsets, and under this identification $f^*$ becomes the preimage map $P(X) \to P(Y)$. Since it is bijective, $f$ is bijective. Therefore, the [inclusion functor $\FinSet \hookrightarrow \Set$](/functor/forget_finite) preserves all colimits that exist in $\FinSet$.

Looking back, the finiteness of the sets in the diagram played no role at all. We only used that $\{0,1\}$ belongs to $\FinSet$, and that a map $f$ is bijective as soon as $f^* : \Hom(X,\{0,1\}) \to \Hom(Y,\{0,1\})$ is bijective. The latter is the essential part of the statement that $\{0,1\}$ is an extremal cogenerator of $\Set$ (<a href="/category/Set?proof=extremal_cogenerator">proof</a>). This leads to the following general result.

::: Lemma
Let $\D$ be a category that has an extremal cogenerating collection $S$. Let $\C \subseteq \D$ be a full subcategory that contains every object of $S$. Then the inclusion functor $U : \C \hookrightarrow \D$ preserves all colimits that exist in $\C$ and in $\D$. In particular, if $\D$ is cocomplete, $U$ is cocontinuous.
:::

::: Proof
Let $D : \I \to \C$ be a diagram such that $D$ has a colimit $(u_i : D(i) \to X)$ in $\C$ and $U \circ D$ has a colimit $(v_i : D(i) \to Y)$ in $\D$. There is a unique morphism $f : Y \to X$ such that $f \circ v_i = u_i$ for every $i \in \I$. Moreover, for every object $T \in \C$ the map of sets

$$f^* : \Hom(X,T) \to \Hom(Y,T)$$

is a bijection; both sides identify with cocones from $D$ to $T$. Now apply this to $T \in S$ to conclude that $f$ is an isomorphism.
:::

The proof does not use the full assumption that $S$ is an extremal cogenerating collection: it suffices that the functors $\Hom(-,T) : \D^{\op} \to \Set^+$ for $T \in S$ are jointly conservative, and $S$ does not need to be essentially small. Furthermore, as usual, the result can be dualized: if $\C \subseteq \D$ is a full subcategory that contains an extremal generating collection of $\D$, then the inclusion functor $\C \hookrightarrow \D$ preserves all limits that exist in $\C$ and in $\D$.
