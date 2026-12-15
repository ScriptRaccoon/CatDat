---
title: Functor categories as module categories
description: For a small category C with finitely many objects and a Cauchy complete k-linear additive category A, functors from C to A are equivalent to modules in A over the category algebra k[C].
---

# Functor categories as module categories

Let $\C$ be a small category with finitely many objects, for example a finite category, and let $k$ be a commutative ring. The _category algebra_ $k[\C]$ is the free $k$-module on the set of morphisms of $\C$, equipped with the $k$-bilinear multiplication that is defined on morphisms $f : X \to Y$ and $g : Y' \to Z$ by

$$
g \cdot f \coloneqq \begin{cases} g \circ f & \text{if } Y = Y', \\ 0 & \text{otherwise.} \end{cases}
$$

This multiplication is associative: for morphisms $f,g,h$, both $(h \cdot g) \cdot f$ and $h \cdot (g \cdot f)$ are equal to $h \circ g \circ f$ if $h \circ g$ and $g \circ f$ are defined, and to $0$ otherwise. For every morphism $f : X \to Y$ we have

$$
\begin{align*}
\id_Y \cdot f & = f, & \id_Z \cdot f & = 0 \text{ for } Z \neq Y, \\
f \cdot \id_X & = f, & f \cdot \id_Z & = 0 \text{ for } Z \neq X.
\end{align*}
$$

Since $\C$ has only finitely many objects, it follows that $k[\C]$ is a $k$-algebra with unit
$$\textstyle 1 = \sum_{X \in \Ob(\C)} \id_X.$$
Moreover, the elements $\id_X$ are orthogonal idempotents, i.e. $\id_X \cdot \id_X = \id_X$, and $\id_X \cdot \id_Y = 0$ for $X \neq Y$.

We will show that functors on $\C$ correspond to modules over $k[\C]$. This works not only for functors to $k{-}\Mod$, but also for functors to any category $\A$ that is [additive](/category-property/additive), [Cauchy complete](/category-property/Cauchy_complete), and _$k$-linear_, i.e. its morphism sets are equipped with $k$-module structures (extending the given addition) such that the composition is $k$-bilinear. For $k = \IZ$, the last condition is automatic. The category $\C$ does not need any additional structure.

For every object $M$ of $\A$, the ring $\End(M)$ is a $k$-algebra. For a $k$-algebra $R$, a _left $R$-module in $\A$_ is a pair $(M,\rho)$ consisting of an object $M$ of $\A$ and a homomorphism of $k$-algebras $\rho : R \to \End(M)$. A morphism $(M,\rho) \to (M',\rho')$ is a morphism $h : M \to M'$ in $\A$ with $h \circ \rho(r) = \rho'(r) \circ h$ for all $r \in R$. We obtain a category $R{-}\Mod(\A)$. For $\A = k{-}\Mod$, this is the usual category $R{-}\Mod$ of left $R$-modules.

[Proposition 1](#proposition_1) below is well-known, in particular when $\C$ is the free category on a quiver with finitely many vertices. In this case, functors on $\C$ are representations of the quiver, and $k[\C]$ is its path algebra. For $k = \IZ$, the general result is a special case of a theorem by [Mitchell](<https://doi.org/10.1016/0001-8708(72)90002-3>), Theorem 7.1. We include a detailed proof for the following reasons:

- Many texts only describe the two constructions and omit the verification that they define an equivalence of categories, or they only treat representations over a field.
- Some statements in the literature are false as written, since they do not require modules to be unital, i.e. that $1$ acts as the identity. Without this condition, every non-zero $k$-module with the zero scalar multiplication would be a module, but it does not come from a functor. In our definition, the condition holds since homomorphisms of $k$-algebras preserve $1$.
- The definitions vary. For example, Mitchell defines the category algebra as a ring of matrices, composes morphisms in the opposite order, and works with right modules.

::: Proposition 1
Let $\C$ be a small category with finitely many objects, let $k$ be a commutative ring, and let $\A$ be a Cauchy complete $k$-linear additive category. Then the functor category $[\C,\A]$ is equivalent to the category $k[\C]{-}\Mod(\A)$.
:::

::: Proof
We construct a functor $\Phi : [\C,\A] \to k[\C]{-}\Mod(\A)$ and show that it is fully faithful and essentially surjective.

**Construction on objects.** Let $F : \C \to \A$ be a functor. Since $\A$ has finite direct sums, we can choose a direct sum
$$\textstyle M_F \coloneqq \bigoplus_{X \in \Ob(\C)} F(X).$$
By the axiom of choice, we can do this for all functors $F$ simultaneously. We fix these choices.
Let $i_X : F(X) \to M_F$ be the inclusions and $p_X : M_F \to F(X)$ the projections. Thus, we have

$$
\begin{align*}
p_X \circ i_X & = \id_{F(X)}, \\
p_Y \circ i_X & = 0 \text{ for } X \neq Y, \\
\textstyle \sum_{X \in \Ob(\C)} i_X \circ p_X & = \id_{M_F}.
\end{align*}
$$

Let $\rho_F : k[\C] \to \End(M_F)$ be the $k$-linear map that is defined on a morphism $f : X \to Y$ of $\C$ by
$$\rho_F(f) \coloneqq i_Y \circ F(f) \circ p_X.$$
Since $F$ is a functor, this is a homomorphism of $k$-algebras:

- We have $\rho_F(\id_X) = i_X \circ p_X$ for all $X \in \Ob(\C)$, and hence
  $$\textstyle \rho_F(1) = \sum_{X \in \Ob(\C)} i_X \circ p_X = \id_{M_F}.$$
- Let $f : X \to Y$ and $g : Y' \to Z$ be morphisms in $\C$. We have

    $$
    \begin{align*}
    \rho_F(g) \circ \rho_F(f) & = i_Z \circ F(g) \circ p_{Y'} \circ i_Y \circ F(f) \circ p_X \\
    & = \begin{cases} i_Z \circ F(g \circ f) \circ p_X & \text{if } Y = Y', \\ 0 & \text{otherwise} \end{cases} \\
    & = \rho_F(g \cdot f).
    \end{align*}
    $$

We define $\Phi(F) \coloneqq (M_F,\rho_F)$.

**Construction on morphisms.** Let $\alpha : F \to F'$ be a morphism in $[\C,\A]$. We define
$$\textstyle \Phi(\alpha) \coloneqq \bigoplus_{X \in \Ob(\C)} \alpha_X : M_F \to M_{F'}.$$
Thus, $\Phi(\alpha) \circ i_X = i'_X \circ \alpha_X$ and $p'_X \circ \Phi(\alpha) = \alpha_X \circ p_X$ for all $X \in \Ob(\C)$, where $i'_X : F'(X) \to M_{F'}$ and $p'_X : M_{F'} \to F'(X)$ are the inclusions and projections. This is a morphism of $k[\C]$-modules, since for every morphism $f : X \to Y$ in $\C$ the naturality of $\alpha$ implies

$$
\begin{align*}
\Phi(\alpha) \circ \rho_F(f) & = \Phi(\alpha) \circ i_Y \circ F(f) \circ p_X \\
& = i'_Y \circ \alpha_Y \circ F(f) \circ p_X \\
& = i'_Y \circ F'(f) \circ \alpha_X \circ p_X \\
& = i'_Y \circ F'(f) \circ p'_X \circ \Phi(\alpha) \\
& = \rho_{F'}(f) \circ \Phi(\alpha).
\end{align*}
$$

Since $\Phi$ preserves identities and composition, it is a functor.

**Faithfulness.** A morphism $\alpha : F \to F'$ can be recovered from $\Phi(\alpha)$, since $p'_X \circ \Phi(\alpha) \circ i_X = \alpha_X$ for all $X \in \Ob(\C)$.

**Fullness.** Let $F,F' : \C \rightrightarrows \A$ be functors, and let $h : \Phi(F) \to \Phi(F')$ be a morphism of $k[\C]$-modules, i.e. a morphism $h : M_F \to M_{F'}$ in $\A$ with $h \circ \rho_F(r) = \rho_{F'}(r) \circ h$ for all $r \in k[\C]$. For $X \in \Ob(\C)$ we define
$$\alpha_X \coloneqq p'_X \circ h \circ i_X : F(X) \to F'(X).$$
Since $\rho_F(\id_X) = i_X \circ p_X$ and $\rho_{F'}(\id_X) = i'_X \circ p'_X$, we have

$$
\begin{align*}
h \circ i_X & = h \circ i_X \circ p_X \circ i_X \\
& = h \circ \rho_F(\id_X) \circ i_X \\
& = \rho_{F'}(\id_X) \circ h \circ i_X \\
& = i'_X \circ p'_X \circ h \circ i_X \\
& = i'_X \circ \alpha_X.
\end{align*}
$$

To show that $\alpha : F \to F'$ is natural, let $f : X \to Y$ be a morphism in $\C$. We have $\rho_F(f) \circ i_X = i_Y \circ F(f)$ and $\rho_{F'}(f) \circ i'_X = i'_Y \circ F'(f)$. Therefore,

$$
\begin{align*}
i'_Y \circ \alpha_Y \circ F(f) & = h \circ i_Y \circ F(f) \\
& = h \circ \rho_F(f) \circ i_X \\
& = \rho_{F'}(f) \circ h \circ i_X \\
& = \rho_{F'}(f) \circ i'_X \circ \alpha_X \\
& = i'_Y \circ F'(f) \circ \alpha_X.
\end{align*}
$$

Since $i'_Y$ is a monomorphism, it follows that $\alpha_Y \circ F(f) = F'(f) \circ \alpha_X$. Finally, we have $\Phi(\alpha) \circ i_X = i'_X \circ \alpha_X = h \circ i_X$ for all $X \in \Ob(\C)$, and hence $\Phi(\alpha) = h$.

**Essential surjectivity.** Let $(M,\rho)$ be a left $k[\C]$-module in $\A$. For every $X \in \Ob(\C)$ the endomorphism $\rho(\id_X)$ of $M$ is idempotent. Since $\A$ is Cauchy complete, we can choose an object $F(X)$ and morphisms $i_X : F(X) \to M$ and $p_X : M \to F(X)$ with
$$p_X \circ i_X = \id_{F(X)}, \quad i_X \circ p_X = \rho(\id_X).$$
We claim that $M$ is the direct sum of the objects $F(X)$ with inclusions $i_X$ and projections $p_X$. For $X \neq Y$ the idempotents $\id_X$ and $\id_Y$ are orthogonal, and hence

$$
\begin{align*}
p_Y \circ i_X & = p_Y \circ i_Y \circ p_Y \circ i_X \circ p_X \circ i_X \\
& = p_Y \circ \rho(\id_Y) \circ \rho(\id_X) \circ i_X \\
& = p_Y \circ \rho(\id_Y \cdot \id_X) \circ i_X = 0.
\end{align*}
$$

Moreover, $\sum_{X \in \Ob(\C)} i_X \circ p_X = \sum_{X \in \Ob(\C)} \rho(\id_X) = \rho(1) = \id_M$. This proves the claim.

For a morphism $f : X \to Y$ in $\C$ we define
$$F(f) \coloneqq p_Y \circ \rho(f) \circ i_X : F(X) \to F(Y).$$
This defines a functor $F : \C \to \A$: for $X \in \Ob(\C)$ we have
$$F(\id_X) = p_X \circ \rho(\id_X) \circ i_X = p_X \circ i_X \circ p_X \circ i_X = \id_{F(X)},$$
and for morphisms $f : X \to Y$ and $g : Y \to Z$ in $\C$ we have

$$
\begin{align*}
F(g) \circ F(f) & = p_Z \circ \rho(g) \circ i_Y \circ p_Y \circ \rho(f) \circ i_X \\
& = p_Z \circ \rho(g) \circ \rho(\id_Y) \circ \rho(f) \circ i_X \\
& = p_Z \circ \rho(g \cdot \id_Y \cdot f) \circ i_X \\
& = p_Z \circ \rho(g \circ f) \circ i_X \\
& = F(g \circ f).
\end{align*}
$$

To show that $\Phi(F) \cong (M,\rho)$, let $i'_X : F(X) \to M_F$ and $p'_X : M_F \to F(X)$ be the inclusions and projections of the chosen direct sum $M_F$. By the claim, there is a unique isomorphism $\alpha : M_F \to M$ in $\A$ with $\alpha \circ i'_X = i_X$ for all $X \in \Ob(\C)$, and it also satisfies $p_X \circ \alpha = p'_X$. It is an isomorphism of $k[\C]$-modules, since for every morphism $f : X \to Y$ in $\C$ we have

$$
\begin{align*}
\alpha \circ \rho_F(f) & = \alpha \circ i'_Y \circ F(f) \circ p'_X \\
& = i_Y \circ F(f) \circ p_X \circ \alpha \\
& = i_Y \circ p_Y \circ \rho(f) \circ i_X \circ p_X \circ \alpha \\
& = \rho(\id_Y) \circ \rho(f) \circ \rho(\id_X) \circ \alpha \\
& = \rho(\id_Y \cdot f \cdot \id_X) \circ \alpha \\
& = \rho(f) \circ \alpha.
\end{align*}
$$

This proves that $\Phi$ is fully faithful and essentially surjective. Hence, $\Phi$ is an equivalence by [this result](/functor-implication/equivalence_criterion).
:::

::: Corollary 2
Let $\C$ be a small category with finitely many objects, and let $k$ be a commutative ring. Then the functor category $[\C,k{-}\Mod]$ is equivalent to the category $k[\C]{-}\Mod$ of left $k[\C]$-modules. In particular, $[\C,k{-}\Mod]$ is [one-sorted finitary algebraic](/category-property/one-sorted_finitary_algebraic).
:::

::: Proof
The first statement is [Proposition 1](#proposition_1) for $\A = k{-}\Mod$. The second statement follows, since categories of modules are one-sorted finitary algebraic (<a href="/category/R-Mod?proof=one-sorted_finitary_algebraic" data-allow-deduced>proof</a>).
:::

For $k = \IZ$, we obtain an equivalence between $[\C,\Ab]$ and $\IZ[\C]{-}\Mod$.

::: Corollary 3
Let $G$ be a group, and let $k$ be a commutative ring. The category of $k$-linear representations of $G$ is equivalent to the category $k[G]{-}\Mod$ of left modules over the group algebra.
:::

::: Proof
Let $BG$ be the one-object category corresponding to $G$. The category of $k$-linear representations of $G$ is $[BG,k{-}\Mod]$, and the category algebra $k[BG]$ is the group algebra $k[G]$. Hence, the claim follows from [Corollary 2](#corollary_2).
:::

This example shows why we only require that $\C$ has finitely many objects, not that $\C$ is finite: the group $G$ may be infinite. The same proof works for monoids.

## Infinitely many objects

The assumption that $\C$ has only finitely many objects cannot be dropped. To illustrate this, let $\C$ be the discrete category on the set $\IZ$. Then $[\C,\Ab] \cong \grAb$ is the [category of graded abelian groups](/category/grAb) $A = (A_n)_{n \in \IZ}$. It is not equivalent to the category of modules over any ring, since it is not one-sorted finitary algebraic (<a href="/category/grAb?proof=one-sorted_finitary_algebraic" data-allow-deduced>proof</a>).

Let us see what goes wrong in the proof. We take $k = \IZ$. The additive group of $R \coloneqq \IZ[\C]$ has the basis $(e_n)_{n \in \IZ}$, where $e_n \coloneqq \id_n$, and its multiplication is given by $e_n \cdot e_n = e_n$ and $e_n \cdot e_m = 0$ for $n \neq m$. It has no unit: for every $r \in R$ there is some $n \in \IZ$ such that $e_n$ does not occur in $r$, and then $r \cdot e_n = 0 \neq e_n$. The unit would have to be the infinite sum $\sum_{n \in \IZ} e_n$, which is not defined.

We can still consider _non-unital $R$-modules_, i.e. abelian groups $M$ with a bilinear and associative multiplication $R \times M \to M$. This amounts to a family of orthogonal idempotent endomorphisms of $M$, given by the actions of the $e_n$. Let $R{-}\Mod'$ be the category of non-unital $R$-modules. We compare $\grAb$ with $R{-}\Mod'$ via the functor
$$\textstyle \Phi : \grAb \to R{-}\Mod', \quad A \mapsto \bigoplus_{n \in \IZ} A_n,$$
where $e_n$ acts on $\Phi(A)$ as the projection onto $A_n$.

::: Proposition 4
The functor $\Phi$ is fully faithful and has the right adjoint
$$\Psi : R{-}\Mod' \to \grAb, \quad M \mapsto (e_n \cdot M)_{n \in \IZ}.$$
The counit $\Phi(\Psi(M)) \to M$ is injective, and its image is
$$\textstyle R \cdot M \coloneqq \sum_{n \in \IZ} e_n \cdot M \subseteq M.$$
Hence, $\Phi$ induces an equivalence between $\grAb$ and the full subcategory of $R{-}\Mod'$ of those $M$ with $R \cdot M = M$.
:::

::: Proof
Let $A$ be a graded abelian group, and let $M$ be a non-unital $R$-module. An $R$-linear map $h : \Phi(A) \to M$ satisfies $h(a) = h(e_n \cdot a) = e_n \cdot h(a)$ for all $a \in A_n$, and hence restricts to homomorphisms $A_n \to e_n \cdot M$. Conversely, every family of homomorphisms $A_n \to e_n \cdot M$ induces a homomorphism $\Phi(A) \to M$. It is $R$-linear, since $e_n$ acts as the identity on $e_n \cdot M$, and as $0$ on $e_m \cdot M$ for $m \neq n$. This shows $\Hom(\Phi(A),M) \cong \Hom(A,\Psi(M))$, naturally in $A$ and $M$, so that $\Phi$ is left adjoint to $\Psi$.

The unit $A \to \Psi(\Phi(A))$ is an isomorphism, since $e_n \cdot \Phi(A) = A_n$. Hence, $\Phi$ is fully faithful. The counit is the homomorphism $\bigoplus_{n \in \IZ} e_n \cdot M \to M$ that is the inclusion on each direct summand, so its image is $R \cdot M$. It is injective: if $\sum_{m \in \IZ} a_m = 0$ is a finite sum with $a_m \in e_m \cdot M$, then multiplying it by $e_n$ yields $a_n = 0$. Therefore, the counit is an isomorphism if and only if $R \cdot M = M$, and the last statement follows.
:::

However, $\Phi$ is not an equivalence, since there are non-unital $R$-modules $M$ with $R \cdot M \neq M$. Here are two examples:

1. Let $M$ be a non-zero abelian group and equip it with the zero scalar multiplication, i.e. $r \cdot m = 0$ for all $r \in R$ and $m \in M$. Then $R \cdot M = 0$, so that $\Psi(M) = 0$.
2. Let $M \coloneqq \prod_{n \in \IZ} \IZ$, where $e_n$ acts as the projection onto the $n$-th factor. Then $R \cdot M = \bigoplus_{n \in \IZ} \IZ$. Here, no non-zero element is annihilated by all $e_n$, but $M$ is still not the direct sum of the subgroups $e_n \cdot M$.
