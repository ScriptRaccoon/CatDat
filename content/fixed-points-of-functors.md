---
title: Fixed points of functors
description: We show that the fixed points of a functor that preserves sequential colimits form a reflective subcategory of its coalgebras.
---

# Fixed points of functors

Let $T : \C \to \C$ be a functor. A _$T$-coalgebra_ is a pair $(X,\alpha)$ consisting of an object $X$ of $\C$ and a morphism $\alpha : X \to T(X)$. A morphism of $T$-coalgebras $(X,\alpha) \to (Y,\beta)$ is a morphism $f : X \to Y$ of $\C$ with $T(f) \circ \alpha = \beta \circ f$. We denote the category of $T$-coalgebras by $\CoAlg(T)$. A $T$-coalgebra $(X,\alpha)$ is called a _fixed point_ of $T$ if $\alpha$ is an isomorphism.

::: Proposition
Let $\C$ be a category with [sequential colimits](/category-property/sequential_colimits), and let $T : \C \to \C$ be a functor that preserves sequential colimits. Then the fixed points of $T$ form a reflective subcategory of $\CoAlg(T)$. The reflector maps a $T$-coalgebra $(X,\alpha)$ to a fixed point $(\overline{X},\overline{\alpha})$, where $\overline{X}$ is the colimit of the sequence
$$X \xrightarrow{\alpha} T(X) \xrightarrow{T(\alpha)} T^2(X) \xrightarrow{T^2(\alpha)} \cdots.$$

Assume, moreover, that $\C$ has finite limits, that $T$ preserves finite limits, and that sequential colimits commute with finite limits in $\C$. Then the reflector preserves finite limits.
:::

::: Proof
To construct the reflector, let $(X,\alpha)$ be a $T$-coalgebra, and let $\overline{X}$ be the colimit of the sequence above with colimit morphisms $\iota_n : T^n(X) \to \overline{X}$. These satisfy $\iota_{n+1} \circ T^n(\alpha) = \iota_n$ for all $n \geq 0$. Since $T$ preserves sequential colimits, both $(T(\iota_n))_{n \geq 0}$ and $(\iota_{n+1})_{n \geq 0}$ are colimit cocones of the sequence $T(X) \to T^2(X) \to \cdots$. Hence, there is a unique morphism $\overline{\alpha} : \overline{X} \to T(\overline{X})$ with $\overline{\alpha} \circ \iota_{n+1} = T(\iota_n)$ for all $n \geq 0$, and $\overline{\alpha}$ is an isomorphism. Therefore, $(\overline{X},\overline{\alpha})$ is a fixed point of $T$. Since $\iota_0 = \iota_1 \circ \alpha$, we have
$$\overline{\alpha} \circ \iota_0 = \overline{\alpha} \circ \iota_1 \circ \alpha = T(\iota_0) \circ \alpha,$$
so that we get a morphism of $T$-coalgebras $\iota_0 : (X,\alpha) \to (\overline{X},\overline{\alpha})$.

Next, we prove the universal property. Let $(Y,\beta)$ be a fixed point of $T$, and let $f : (X,\alpha) \to (Y,\beta)$ be a morphism of $T$-coalgebras. We show that there is a unique morphism of $T$-coalgebras $g : (\overline{X},\overline{\alpha}) \to (Y,\beta)$ with $g \circ \iota_0 = f$.

Morphisms $g : \overline{X} \to Y$ correspond to families of morphisms $g_n : T^n(X) \to Y$ with $g_{n+1} \circ T^n(\alpha) = g_n$ for all $n \geq 0$, via $g_n = g \circ \iota_n$. Since the morphisms $\iota_{n+1}$ form a colimit cocone, the equation $\beta \circ g = T(g) \circ \overline{\alpha}$ holds if and only if it holds after composing with each $\iota_{n+1}$, i.e. if and only if $\beta \circ g_{n+1} = T(g_n)$ for all $n \geq 0$. Hence, $g$ is a morphism of $T$-coalgebras with $g \circ \iota_0 = f$ if and only if
$$g_0 = f, \quad g_{n+1} = \beta^{-1} \circ T(g_n).$$
There is a unique sequence of morphisms $g_n : T^n(X) \to Y$ with these properties. It remains to check $g_{n+1} \circ T^n(\alpha) = g_n$, which we do by induction on $n$. For $n = 0$, we have
$$g_1 \circ \alpha = \beta^{-1} \circ T(f) \circ \alpha = f = g_0.$$
If the equation holds for $n$, then it also holds for $n+1$, since

$$
\begin{align*}
g_{n+2} \circ T^{n+1}(\alpha) & = \beta^{-1} \circ T(g_{n+1}) \circ T^{n+1}(\alpha) \\
& = \beta^{-1} \circ T(g_{n+1} \circ T^n(\alpha)) \\
& = \beta^{-1} \circ T(g_n) = g_{n+1}.
\end{align*}
$$

Finally, we prove the second statement. Since $T$ preserves finite limits, finite limits of $T$-coalgebras are computed in $\C$: the limit of a finite diagram of $T$-coalgebras $(X_i,\alpha_i)$ is the limit $X$ of the objects $X_i$ with the morphism $X \to \lim_i T(X_i) \cong T(X)$ induced by the morphisms $\alpha_i$. If all $\alpha_i$ are isomorphisms, this morphism is an isomorphism as well. Hence, finite limits of fixed points are also computed in $\C$. Therefore, it suffices to show that $(X,\alpha) \mapsto \overline{X}$ preserves finite limits. But $T^n$ preserves finite limits for every $n \geq 0$, and sequential colimits commute with finite limits by assumption.
:::

The construction is an instance of the [transfinite construction of free algebras](https://ncatlab.org/nlab/show/transfinite+construction+of+free+algebras) for well-pointed endofunctors, going back to Kelly: the functor $\CoAlg(T) \to \CoAlg(T)$, $(X,\alpha) \mapsto (T(X),T(\alpha))$ is well-pointed via the morphisms $\alpha : (X,\alpha) \to (T(X),T(\alpha))$, and its algebras are exactly the fixed points of $T$.

If $\C$ has an initial object $0$, the reflection of the $T$-coalgebra $0 \to T(0)$ is an initial fixed point of $T$. By [Adámek's theorem](https://ncatlab.org/nlab/show/Ad%C3%A1mek%27s+fixed+point+theorem), it is even an initial $T$-algebra, where we regard a fixed point $(X,\alpha)$ as the $T$-algebra $(X,\alpha^{-1})$.
