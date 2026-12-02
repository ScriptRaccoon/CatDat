---
title: Products and exponentials with a fixed object
description: Properties of the functors Q × - and (-)^Q on a category with binary products
---

# Products and exponentials with a fixed object

For an object $Q$ of a category $\C$ with binary products, we study the functor $Q \times - : \C \to \C$, which maps a morphism $f : X \to Y$ to $\id_Q \times f : Q \times X \to Q \times Y$. If it has a right adjoint, $Q$ is called <i>exponentiable</i>, and we denote the right adjoint by $(-)^Q : \C \to \C$ and the counit by $\ev_X : Q \times X^Q \to X$.

::: Lemma 1
Let $\C$ be a category with binary products, and let $Q$ be an object of $\C$. Then the functor $Q \times - : \C \to \C$ preserves all [connected limits](/category-property/connected_limits). In particular, it preserves equalizers, pullbacks, cofiltered limits, and monomorphisms.
:::

::: Proof
Let $D : \I \to \C$ be a diagram with $\I$ connected, and let $(\lambda_i : L \to D(i))$ be a limit cone of $D$. We show that $(\id_Q \times \lambda_i : Q \times L \to Q \times D(i))$ is a limit cone of the diagram $Q \times D(-)$. Let $(\mu_i : T \to Q \times D(i))$ be a cone, and let $a_i : T \to Q$ and $b_i : T \to D(i)$ be the components of $\mu_i$. For every morphism $u : i \to j$ in $\I$, the equation $(\id_Q \times D(u)) \circ \mu_i = \mu_j$ means that $a_i = a_j$ and $D(u) \circ b_i = b_j$. Since $\I$ is connected, any two objects of $\I$ are linked by a zigzag of morphisms, so all $a_i$ coincide, and since $\I$ is inhabited, we get a single morphism $a : T \to Q$ with $a = a_i$ for all $i$. Moreover, $(b_i : T \to D(i))$ is a cone over $D$, so there is a unique morphism $b : T \to L$ with $\lambda_i \circ b = b_i$ for all $i$. The morphism $(a,b) : T \to Q \times L$ satisfies
$$(\id_Q \times \lambda_i) \circ (a,b) = (a, \lambda_i \circ b) = (a_i, b_i) = \mu_i$$
for all $i$. Conversely, if a morphism $(a',b') : T \to Q \times L$ satisfies $(\id_Q \times \lambda_i) \circ (a',b') = \mu_i$ for all $i$, then $a' = a_i = a$ for any $i \in \I$ and $\lambda_i \circ b' = b_i$ for all $i$, hence $b' = b$.

Equalizers, pullbacks, and cofiltered limits are connected limits. Every functor that preserves pullbacks preserves monomorphisms ([proof](/functor-implication/left_exact_consequences)).
:::

::: Lemma 2
Let $F : \C \to \C$ be a functor with natural transformations $s : \id_{\C} \to F$ and $p : F \to \id_{\C}$ such that $p \circ s = \id$. Then every object $X$ is a retract of $F(X)$, so that $F$ is [dominant](/functor-property/dominant). Moreover, $F$ is [conservative](/functor-property/conservative).
:::

::: Proof
Since $p_X \circ s_X = \id_X$, the object $X$ is a retract of $F(X)$. Let $f : X \to Y$ be a morphism such that $F(f)$ is an isomorphism, and let $g \coloneqq p_X \circ F(f)^{-1} \circ s_Y : Y \to X$. By naturality of $p$ and $s$, we compute

$$
\begin{align*}
f \circ g & = f \circ p_X \circ F(f)^{-1} \circ s_Y \\
& = p_Y \circ F(f) \circ F(f)^{-1} \circ s_Y \\
& = p_Y \circ s_Y = \id_Y,
\end{align*}
$$

$$
\begin{align*}
g \circ f & = p_X \circ F(f)^{-1} \circ s_Y \circ f \\
& = p_X \circ F(f)^{-1} \circ F(f) \circ s_X \\
& = p_X \circ s_X = \id_X.
\end{align*}
$$

Hence, $f$ is an isomorphism.
:::

::: Lemma 3
Let $\C$ be a category with binary products and a terminal object $1$, and let $Q$ be an object of $\C$ that admits a morphism $1 \to Q$. Then every object $X$ is a retract of $Q \times X$, and the functor $Q \times - : \C \to \C$ is dominant and conservative.
:::

::: Proof
Choose a morphism $q : 1 \to Q$. For every object $X$, let $p_X : Q \times X \to X$ be the projection, and let $s_X : X \to Q \times X$ be the morphism with components the composite $X \xrightarrow{!} 1 \xrightarrow{q} Q$ and $\id_X$. Both are natural in $X$, and $p_X \circ s_X = \id_X$. Now apply [Lemma 2](#lemma_2).
:::

::: Lemma 4
Let $\C$ be a category with binary products and a terminal object $1$, and let $Q$ be an exponentiable object of $\C$ that admits a morphism $1 \to Q$. Then every object $X$ is a retract of $X^Q$, and the functor $(-)^Q : \C \to \C$ is dominant and conservative.
:::

::: Proof
Choose a morphism $q : 1 \to Q$. For every object $Y$, let $u_Y : Y \to 1 \times Y$ be the isomorphism with components $Y \xrightarrow{!} 1$ and $\id_Y$, which is natural in $Y$. For every object $X$, let $p_X : Q \times X \to X$ be the projection, let $s_X : X \to X^Q$ be the morphism corresponding to $p_X$ under the adjunction, i.e. $\ev_X \circ (\id_Q \times s_X) = p_X$, and let
$$\ev_{q,X} \coloneqq \ev_X \circ (q \times \id_{X^Q}) \circ u_{X^Q} : X^Q \to X.$$
Both $s_X$ and $\ev_{q,X}$ are natural in $X$, since $p$, $\ev$, and $u$ are natural. We have $(q \times \id_{X^Q}) \circ (\id_1 \times s_X) = (\id_Q \times s_X) \circ (q \times \id_X)$, since both sides equal $q \times s_X$. Moreover, $p_X \circ (q \times \id_X)$ is the projection $1 \times X \to X$, which is the inverse of $u_X$. Using these equations and the naturality of $u$, we compute

$$
\begin{align*}
\ev_{q,X} \circ s_X & = \ev_X \circ (q \times \id_{X^Q}) \circ u_{X^Q} \circ s_X \\
& = \ev_X \circ (q \times \id_{X^Q}) \circ (\id_1 \times s_X) \circ u_X \\
& = \ev_X \circ (\id_Q \times s_X) \circ (q \times \id_X) \circ u_X \\
& = p_X \circ (q \times \id_X) \circ u_X \\
& = \id_X.
\end{align*}
$$

Now apply [Lemma 2](#lemma_2) to $s$ and $\ev_q$.
:::

::: Lemma 5
Let $\C$ be a category with binary products and a terminal object $1$, and let $Q$ be an object of $\C$ that admits a morphism $1 \to Q$. Then the following are equivalent:

1. The functor $Q \times - : \C \to \C$ preserves binary products.
2. The functor $Q \times - : \C \to \C$ preserves terminal objects.
3. $Q$ is a terminal object.

:::

::: Proof
If $Q$ is terminal, then $Q \times -$ is isomorphic to the identity functor, so (3) implies (1) and (2).

(2) $\implies$ (3): The object $Q \times 1 \cong Q$ is terminal.

(1) $\implies$ (3): Since $Q \times -$ preserves the product $1 \times 1$, the morphism $Q \times (1 \times 1) \to (Q \times 1) \times (Q \times 1)$ induced by the two projections $1 \times 1 \rightrightarrows 1$ is an isomorphism. Composed with the isomorphisms $Q \cong Q \times (1 \times 1)$ and $(Q \times 1) \times (Q \times 1) \cong Q \times Q$, it becomes the diagonal $\Delta : Q \to Q \times Q$, which is therefore an isomorphism. Let $p_1,p_2 : Q \times Q \rightrightarrows Q$ be the projections. From $p_1 \circ \Delta = \id_Q = p_2 \circ \Delta$ we get $p_1 = p_2$. Hence, any two morphisms $a,b : T \rightrightarrows Q$ are equal:
$$a = p_1 \circ (a,b) = p_2 \circ (a,b) = b.$$
Since there is a morphism $1 \to Q$, every object $T$ admits a morphism $T \to 1 \to Q$. Hence, $Q$ is terminal.
:::
