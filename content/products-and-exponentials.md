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

The following theorem generalizes [Métayer](https://arxiv.org/abs/math/0407251), Theorem 2, which assumes that $\C$ is cartesian closed and has (regular epi, mono)-factorizations. Such factorizations imply that $\C$ is Cauchy complete: if $m \circ p$ is idempotent with $p$ epi and $m$ mono, then $m \circ p \circ m \circ p = m \circ p$ gives $p \circ m = \id$. Métayer's proof works verbatim when $Q$ is only exponentiable, which applies to non-cartesian closed categories such as $\Top$, e.g. to the [path space functor](/functor/path_space) $(-)^{[0,1]} : \Top \to \Top$. Métayer constructs an inverse of the comparison functor explicitly. Our proof is much shorter, since Beck's monadicity theorem does the heavy lifting.

::: Theorem 6
Let $\C$ be a Cauchy complete category with binary products and a terminal object $1$, and let $Q$ be an exponentiable object of $\C$ that admits a morphism $1 \to Q$. Then the functor $(-)^Q : \C \to \C$ is [monadic](/functor-property/monadic).
:::

::: Proof
Choose a morphism $q : 1 \to Q$, and let $s_X : X \to X^Q$ and $\ev_{q,X} : X^Q \to X$ be the morphisms from the proof of [Lemma 4](#lemma_4), which are natural in $X$ and satisfy $\ev_{q,X} \circ s_X = \id_X$. Since $(-)^Q$ is right adjoint to $Q \times -$, by Beck's monadicity theorem ([Riehl](https://emilyriehl.github.io/files/context.pdf), Theorem 5.5.1, with Definition 5.4.8) it suffices to show that $(-)^Q$ creates coequalizers of $(-)^Q$-split pairs.

Let $f,g : A \rightrightarrows B$ be a $(-)^Q$-split pair, i.e. there are morphisms
$$A^Q \mathrel{\begin{array}{c} \xrightarrow{\quad f^Q \quad} \\ \xleftarrow{\quad \tau \quad} \\ \xrightarrow{\quad g^Q \quad} \end{array}} B^Q \mathrel{\begin{array}{c} \xrightarrow{\quad e \quad} \\ \xleftarrow{\quad \sigma \quad} \end{array}} E$$
with

$$
\begin{align*}
e \circ f^Q & = e \circ g^Q, \\
e \circ \sigma & = \id_E, \\
g^Q \circ \tau & = \id_{B^Q}, \\
f^Q \circ \tau & = \sigma \circ e.
\end{align*}
$$

Such a split coequalizer diagram exhibits $e$ as a coequalizer of $f^Q,g^Q$, which is preserved by every functor ([Riehl](https://emilyriehl.github.io/files/context.pdf), Lemma 5.4.6). By naturality of $s$ and $\ev_q$, the morphism $e \circ s_B \circ \ev_{q,B}$ also coequalizes $f^Q$ and $g^Q$:

$$
\begin{align*}
e \circ s_B \circ \ev_{q,B} \circ f^Q & = e \circ s_B \circ f \circ \ev_{q,A} \\
& = e \circ f^Q \circ s_A \circ \ev_{q,A} \\
& = e \circ g^Q \circ s_A \circ \ev_{q,A} \\
& = e \circ s_B \circ g \circ \ev_{q,A} \\
& = e \circ s_B \circ \ev_{q,B} \circ g^Q.
\end{align*}
$$

Hence, there is a unique morphism $k : E \to E$ with $k \circ e = e \circ s_B \circ \ev_{q,B}$. Using $\ev_{q,B} \circ s_B = \id_B$, we compute

$$
\begin{align*}
k \circ k \circ e & = k \circ e \circ s_B \circ \ev_{q,B} \\
& = e \circ s_B \circ \ev_{q,B} \circ s_B \circ \ev_{q,B} \\
& = e \circ s_B \circ \ev_{q,B} \\
& = k \circ e.
\end{align*}
$$

Since $e$ is a split epimorphism, this shows $k \circ k = k$. Since $\C$ is Cauchy complete, there are morphisms $r : E \to E'$ and $i : E' \to E$ with $k = i \circ r$ and $r \circ i = \id_{E'}$. We define

$$
\begin{align*}
e' & \coloneqq r \circ e \circ s_B : B \to E', \\
\sigma' & \coloneqq \ev_{q,B} \circ \sigma \circ i : E' \to B, \\
\tau' & \coloneqq \ev_{q,A} \circ \tau \circ s_B : B \to A.
\end{align*}
$$

We show that
$$A \mathrel{\begin{array}{c} \xrightarrow{\quad f \quad} \\ \xleftarrow{\quad \tau' \quad} \\ \xrightarrow{\quad g \quad} \end{array}} B \mathrel{\begin{array}{c} \xrightarrow{\quad e' \quad} \\ \xleftarrow{\quad \sigma' \quad} \end{array}} E'$$
is a split coequalizer diagram. By naturality of $s$, we have

$$
\begin{align*}
e' \circ f & = r \circ e \circ s_B \circ f \\
& = r \circ e \circ f^Q \circ s_A \\
& = r \circ e \circ g^Q \circ s_A \\
& = r \circ e \circ s_B \circ g \\
& = e' \circ g.
\end{align*}
$$

By the definition of $k$ and $e \circ \sigma = \id_E$, we have

$$
\begin{align*}
e' \circ \sigma' & = r \circ e \circ s_B \circ \ev_{q,B} \circ \sigma \circ i \\
& = r \circ k \circ e \circ \sigma \circ i \\
& = r \circ k \circ i \\
& = r \circ i \circ r \circ i \\
& = \id_{E'}.
\end{align*}
$$

By naturality of $\ev_q$ and $g^Q \circ \tau = \id_{B^Q}$, we have

$$
\begin{align*}
g \circ \tau' & = g \circ \ev_{q,A} \circ \tau \circ s_B \\
& = \ev_{q,B} \circ g^Q \circ \tau \circ s_B \\
& = \ev_{q,B} \circ s_B \\
& = \id_B.
\end{align*}
$$

Finally, by naturality of $\ev_q$, $f^Q \circ \tau = \sigma \circ e$, and the definition of $k$, we have

$$
\begin{align*}
f \circ \tau' & = f \circ \ev_{q,A} \circ \tau \circ s_B \\
& = \ev_{q,B} \circ f^Q \circ \tau \circ s_B \\
& = \ev_{q,B} \circ \sigma \circ e \circ s_B \\
& = \ev_{q,B} \circ \sigma \circ e \circ s_B \circ \ev_{q,B} \circ s_B \\
& = \ev_{q,B} \circ \sigma \circ k \circ e \circ s_B \\
& = \ev_{q,B} \circ \sigma \circ i \circ r \circ e \circ s_B \\
& = \sigma' \circ e'.
\end{align*}
$$

Hence, $e'$ is a coequalizer of $f,g$ that is preserved by every functor. In particular, $e'^Q$ is a coequalizer of $f^Q,g^Q$.

It remains to show that every morphism $t : B \to T$ with $t \circ f = t \circ g$ such that $t^Q$ is a coequalizer of $f^Q,g^Q$ is a coequalizer of $f,g$. Let $v : E' \to T$ be the morphism with $v \circ e' = t$. Then $v^Q \circ e'^Q = t^Q$, where $e'^Q$ and $t^Q$ are coequalizers of $f^Q,g^Q$, so $v^Q$ is an isomorphism. Since $(-)^Q$ is conservative by [Lemma 4](#lemma_4), $v$ is an isomorphism, and therefore $t$ is a coequalizer of $f,g$.
:::
