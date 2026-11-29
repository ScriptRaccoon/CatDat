---
title: Regular monomorphisms of spans of sets
description: A classification of the regular monomorphisms in the category of sets and spans by a divisibility condition and a condition at infinity, together with simpler special cases such as split monomorphisms and morphisms out of a singleton.
---

# Regular monomorphisms of spans of sets

We classify the regular monomorphisms of the category [$\Span(\Set)$](</category/Span(Set)>) of sets and spans. As on its page, we view a morphism $\kappa : A \to B$ as a matrix of cardinal numbers $\kappa(b,a)$ indexed by $(b,a) \in B \times A$, with composition given by matrix multiplication, and we abbreviate the entries $v(a,\ast)$ of a morphism $v : \{\ast\} \to A$ to $v(a)$, so that $\Hom(\{\ast\},A) = \Card^A$. For a morphism $\kappa : A \to B$, let
$$R_\kappa \coloneqq \{\kappa \circ v : v \in \Card^A\} \subseteq \Card^B$$
be the set of morphisms $\{\ast\} \to B$ that factor through $\kappa$. The results are:

- Split monomorphisms are regular, and they have an explicit description ([Proposition 2](#proposition_2)).
- If $\kappa$ is a regular monomorphism, $w \in \Card^B$, and $n \cdot w \in R_\kappa$ for some finite $n \geq 1$, then $w \in R_\kappa$ ([Lemma 3](#lemma_3)). This condition is not sufficient ([Proposition 7](#proposition_7) and [Proposition 8](#proposition_8)).
- A morphism $v : \{\ast\} \to B$ is a regular monomorphism if and only if the greatest common divisor of its finite entries is $1$ ([Proposition 5](#proposition_5)).
- A monomorphism is regular if and only if it satisfies a divisibility condition (R1), which is equivalent to the condition of [Lemma 3](#lemma_3), and a condition (R2) at infinity ([Theorem 13](#theorem_13), [Corollary 15](#corollary_15)). Condition (R2) holds automatically if every row has only finitely many finite non-zero entries ([Corollary 14](#corollary_14)).

Throughout, we use the following facts.

1. A morphism $\kappa : A \to B$ is a monomorphism if and only if for every $a \in A$ there is some $b \in B$ such that $\kappa(b,a)$ is finite and non-zero, and $\kappa(b,a') = 0$ for all $a' \neq a$ (<a href="/category/Span(Set)?proof=monomorphism" data-allow-deduced>proof</a>).
2. Every set $A$ is the coproduct of $A$ copies of $\{\ast\}$, where the inclusion $\delta_a : \{\ast\} \to A$ with index $a \in A$ is given by $\delta_a(a) = 1$ and $\delta_a(a') = 0$ for $a' \neq a$. For every morphism $\kappa : A \to B$, the composite $\kappa \circ \delta_a$ is the column $\kappa({-},a)$ (<a href="/category/Span(Set)?proof=infinitary_biproducts" data-allow-deduced>proof</a>).
3. For $v : \{\ast\} \to A$ and $\lambda \in \Card$ let $\lambda \cdot v : \{\ast\} \to A$ be given by $(\lambda \cdot v)(a) \coloneqq \lambda \cdot v(a)$. Then $\lambda \cdot v = v \circ \lambda$, where $\lambda$ is viewed as a morphism $\{\ast\} \to \{\ast\}$, and $\kappa \circ (\lambda \cdot v) = \lambda \cdot (\kappa \circ v)$ for every morphism $\kappa : A \to B$.
4. If $\lambda$ is an infinite cardinal number, then $\lambda + \mu = \max(\lambda,\mu)$ for every cardinal number $\mu$, and $\lambda \cdot \mu = \max(\lambda,\mu)$ for every non-zero cardinal number $\mu$. For every set $I$ and every cardinal number $\lambda$, we have $\sum_{i \in I} \lambda = \card(I) \cdot \lambda$. For every finite $n \geq 1$, multiplication with $n$ is injective on $\Card$.

## A reduction to morphisms out of a singleton

::: Lemma 1
Let $\kappa : A \to B$ be a monomorphism in $\Span(\Set)$, and let $f,g : B \rightrightarrows C$ be morphisms with $f \circ \kappa = g \circ \kappa$. Then $\kappa$ is an equalizer of $f,g$ if and only if every morphism $w : \{\ast\} \to B$ with $f \circ w = g \circ w$ belongs to $R_\kappa$.
:::

::: Proof
($\implies$) This is the universal property of the equalizer for morphisms with domain $\{\ast\}$.

($\impliedby$) Let $\mu : T \to B$ be a morphism with $f \circ \mu = g \circ \mu$. We have to show that $\mu$ factors uniquely through $\kappa$. Uniqueness holds since $\kappa$ is a monomorphism. For every $t \in T$, we have
$$f \circ (\mu \circ \delta_t) = g \circ (\mu \circ \delta_t),$$
so that by assumption there is some $\nu_t : \{\ast\} \to A$ with $\mu \circ \delta_t = \kappa \circ \nu_t$. Since $T$ is the coproduct of $T$ copies of $\{\ast\}$ with inclusions $\delta_t$, there is a morphism $\nu : T \to A$ with $\nu \circ \delta_t = \nu_t$ for all $t \in T$. Then $\kappa \circ \nu \circ \delta_t = \kappa \circ \nu_t = \mu \circ \delta_t$ for all $t \in T$, and hence $\kappa \circ \nu = \mu$ by the universal property of the coproduct.
:::

## Split monomorphisms

::: Proposition 2
A morphism $\kappa : A \to B$ in $\Span(\Set)$ is a split monomorphism if and only if for every $a \in A$ there is some $b_a \in B$ with $\kappa(b_a,a) = 1$ and $\kappa(b_a,a') = 0$ for all $a' \neq a$. In this case, $\kappa$ is a regular monomorphism.
:::

::: Proof
The second statement holds since every split monomorphism is regular ([proof](/morphism-implication/split_mono_is_regular_mono)).

($\implies$) Let $p : B \to A$ satisfy $p \circ \kappa = \id_A$, and let $a \in A$. Then
$$\textstyle \sum_{b \in B} p(a,b) \cdot \kappa(b,a) = \id_A(a,a) = 1.$$
A sum of cardinal numbers is $1$ only if exactly one summand is $1$ and all other summands are $0$, and a product of two cardinal numbers is $1$ only if both factors are $1$. Hence, there is some $b_a \in B$ with $p(a,b_a) = 1$ and $\kappa(b_a,a) = 1$. For $a' \neq a$ we have
$$\textstyle \sum_{b \in B} p(a,b) \cdot \kappa(b,a') = \id_A(a,a') = 0,$$
so that all summands are $0$. In particular, $\kappa(b_a,a') = p(a,b_a) \cdot \kappa(b_a,a') = 0$.

($\impliedby$) Define $p : B \to A$ by $p(a,b_a) \coloneqq 1$ for $a \in A$, with all other entries $0$. For $a,a' \in A$, only the summand for $b = b_a$ can be non-zero in
$$\textstyle (p \circ \kappa)(a,a') = \sum_{b \in B} p(a,b) \cdot \kappa(b,a') = \kappa(b_a,a'),$$
and this is $1$ for $a' = a$ and $0$ for $a' \neq a$. Hence, $p \circ \kappa = \id_A$.
:::

## A necessary condition

::: Lemma 3
Let $\kappa : A \to B$ be a regular monomorphism in $\Span(\Set)$, and let $w \in \Card^B$. If $n \cdot w \in R_\kappa$ for some finite $n \geq 1$, then $w \in R_\kappa$.
:::

::: Proof
Choose morphisms $f,g : B \rightrightarrows C$ such that $\kappa$ is an equalizer of $f,g$. By the universal property of the equalizer, we have
$$R_\kappa = \{w' \in \Card^B : f \circ w' = g \circ w'\}.$$
Since $n \cdot w \in R_\kappa$, we get
$$n \cdot (f \circ w) = f \circ (n \cdot w) = g \circ (n \cdot w) = n \cdot (g \circ w).$$
Since multiplication with $n$ is injective on $\Card$, this implies $f \circ w = g \circ w$, i.e. $w \in R_\kappa$.
:::

::: Corollary 4
Let $\kappa : A \to B$ be a monomorphism in $\Span(\Set)$. If the finite entries of some column $\kappa({-},a)$ have a common divisor $d \geq 2$, then $\kappa$ is not regular.
:::

::: Proof
Define $w \in \Card^B$ by $w(b) \coloneqq \kappa(b,a)/d$ if $\kappa(b,a)$ is finite, and $w(b) \coloneqq \kappa(b,a)$ if $\kappa(b,a)$ is infinite. Since $d \cdot \mu = \mu$ for every infinite cardinal number $\mu$, we have $d \cdot w = \kappa({-},a) = \kappa \circ \delta_a$, which belongs to $R_\kappa$. We show that $w \notin R_\kappa$, so that $\kappa$ is not regular by [Lemma 3](#lemma_3).

Since $\kappa$ is a monomorphism, there is some $b \in B$ such that $\kappa(b,a)$ is finite and non-zero, and $\kappa(b,a') = 0$ for all $a' \neq a$. For every $u : \{\ast\} \to A$, only the summand for $a' = a$ can be non-zero in
$$\textstyle (\kappa \circ u)(b) = \sum_{a' \in A} \kappa(b,a') \cdot u(a') = \kappa(b,a) \cdot u(a).$$
If $u(a)$ is infinite, this entry is infinite. If $u(a)$ is finite, this entry is a multiple of $\kappa(b,a)$. In both cases, it differs from $w(b) = \kappa(b,a)/d$, which is finite, non-zero, and smaller than $\kappa(b,a)$. Hence, $w \notin R_\kappa$.
:::

For example, the monomorphism $2 : \{\ast\} \to \{\ast\}$ is not regular by [Corollary 4](#corollary_4). The monomorphism $\kappa : \{1,2\} \to \{1,2,3\}$ given by the matrix
$$\kappa = \begin{pmatrix} 2 & 0 \\ 0 & 2 \\ 1 & 1 \end{pmatrix}$$
is not regular either, although [Corollary 4](#corollary_4) does not apply: the sum of the two columns is $\kappa \circ (1,1) = (2,2,2) = 2 \cdot (1,1,1)$, but $(1,1,1) \notin R_\kappa$, since the entry at the row $1$ of every element $\kappa \circ u$ of $R_\kappa$ is $2 \cdot u(1) \neq 1$. So [Lemma 3](#lemma_3) applies.

## Morphisms out of a singleton

::: Proposition 5
A morphism $v : \{\ast\} \to B$ in $\Span(\Set)$ is a regular monomorphism if and only if the greatest common divisor of its finite entries is $1$.
:::

For example, the morphism $\{\ast\} \to \{1,\dotsc,5\}$ with entries $(\aleph_0,2,0,3,\aleph_2)$ is a regular monomorphism, but the one with entries $(\aleph_0,2,0,4,\aleph_2)$ is not.

::: Proof
($\implies$) Since $v$ is a monomorphism, it has a finite non-zero entry, so that the greatest common divisor $d$ of its finite entries is not $0$. By [Corollary 4](#corollary_4), we have $d = 1$.

($\impliedby$) Since the greatest common divisor of the finite entries of $v$ is $1$, some finite entry is non-zero, so that $v$ is a monomorphism. Let $C \subseteq B \times B$ be the set of pairs $(b,b')$ such that $v(b')$ is finite and non-zero, and define $f,g : B \rightrightarrows C$ by $f((b,b'),b) \coloneqq v(b')$ and $g((b,b'),b') \coloneqq v(b)$, with all other entries $0$. For every $w : \{\ast\} \to B$ and every $(b,b') \in C$ we have

$$
\begin{align*}
(f \circ w)(b,b') & \textstyle = \sum_{b'' \in B} f((b,b'),b'') \cdot w(b'') = v(b') \cdot w(b), \\
(g \circ w)(b,b') & \textstyle = \sum_{b'' \in B} g((b,b'),b'') \cdot w(b'') = v(b) \cdot w(b').
\end{align*}
$$

In particular, $f \circ v = g \circ v$. We show that $v$ is an equalizer of $f,g$. By [Lemma 1](#lemma_1), it suffices to show that every $w : \{\ast\} \to B$ with $f \circ w = g \circ w$ belongs to $R_v = \{\lambda \cdot v : \lambda \in \Card\}$.

So let $w : \{\ast\} \to B$ satisfy $f \circ w = g \circ w$, and choose $b_0 \in B$ such that $v(b_0)$ is finite and non-zero. Then $(b,b_0) \in C$ for all $b \in B$, and the formulas above give
$$v(b_0) \cdot w(b) = v(b) \cdot w(b_0) \quad (b \in B).$$
If $v(b) = 0$, then $v(b_0) \cdot w(b) = 0$, and hence $w(b) = 0 = \lambda \cdot v(b)$ for every $\lambda \in \Card$. For the other entries, we distinguish three cases.

_Case 1: $w(b_0) = 0$._ Then $v(b_0) \cdot w(b) = 0$, and hence $w(b) = 0$ for all $b \in B$, i.e. $w = 0 \cdot v$.

_Case 2: $w(b_0)$ is finite and non-zero._ Let $\lambda \coloneqq w(b_0)/v(b_0) \in \IQ_{>0}$. Let $b \in B$ such that $v(b)$ is finite and non-zero. Then $v(b_0) \cdot w(b) = v(b) \cdot w(b_0)$ is finite, so that $w(b)$ is finite, and
$$w(b) = v(b) \cdot w(b_0)/v(b_0) = \lambda \cdot v(b).$$
We claim that $\lambda$ is an integer. Since $\lambda > 0$, we can write $\lambda = r/s$ with coprime integers $r,s \geq 1$. For every finite non-zero entry $v(b)$, the number $r \cdot v(b)/s = w(b)$ is an integer, so that $s$ divides $r \cdot v(b)$, and hence $s$ divides $v(b)$ since $r,s$ are coprime. Thus, $s$ divides the greatest common divisor of the finite entries of $v$, which is $1$. So $s = 1$, and $\lambda = r$ is a non-zero natural number.

Now let $b \in B$ such that $v(b)$ is infinite. Since $v(b_0)$, $w(b_0)$, and $\lambda$ are finite and non-zero, $v(b_0) \cdot w(b) = v(b) \cdot w(b_0) = v(b)$ is infinite, so that $w(b)$ is infinite, and
$$w(b) = v(b_0) \cdot w(b) = v(b) = \lambda \cdot v(b).$$
Thus, $w = \lambda \cdot v$.

_Case 3: $w(b_0)$ is infinite._ Let $\lambda \coloneqq w(b_0)$, and let $b \in B$ with $v(b) \neq 0$. Then $v(b_0) \cdot w(b) = v(b) \cdot w(b_0)$ is infinite, so that $w(b)$ is infinite, and since $v(b_0)$ is finite and non-zero,
$$w(b) = v(b_0) \cdot w(b) = v(b) \cdot w(b_0) = \lambda \cdot v(b).$$
Thus, $w = \lambda \cdot v$.
:::

## The necessary condition is not sufficient

The following example shows that the necessary condition of [Lemma 3](#lemma_3) is not sufficient. Let $A \coloneqq \{n \in \IN : n \geq 1\}$, let $B$ be a set with pairwise distinct elements $x_n, y_n$ for $n \in A$ and $z$, and let $\kappa : A \to B$ be the morphism with
$$\kappa(x_n,n) = n, \quad \kappa(y_n,n) = n+1, \quad \kappa(z,n) = 1,$$
and all other entries $0$. For every $v : \{\ast\} \to A$ and $n \in A$ we have

$$
\begin{align*}
(\kappa \circ v)(x_n) & = n \cdot v(n), \\
(\kappa \circ v)(y_n) & = (n+1) \cdot v(n), \\
\textstyle (\kappa \circ v)(z) & \textstyle = \sum_{n \in A} v(n).
\end{align*}
$$

The morphism $\kappa$ is a monomorphism, since for every $n \in A$ the entry $\kappa(x_n,n) = n$ is finite and non-zero, and $\kappa(x_n,n') = 0$ for all $n' \neq n$. We need a lemma on sums of cardinal numbers.

::: Lemma 6
Let $(\mu_n)_{n \in A}$ and $(\mu'_n)_{n \in A}$ be families of cardinal numbers such that $\mu_n = 0$ if and only if $\mu'_n = 0$, and such that $\mu_n = \mu'_n$ whenever $\mu_n$ or $\mu'_n$ is infinite. If $\sum_{n \in A} \mu_n$ is infinite, then $\sum_{n \in A} \mu'_n = \sum_{n \in A} \mu_n$.
:::

::: Proof
Let $J \subseteq A$ be the set of those $n \in A$ such that $\mu_n$ is finite and non-zero. By assumption, $J$ is also the set of those $n \in A$ such that $\mu'_n$ is finite and non-zero, and
$$\textstyle \sigma \coloneqq \sum_{n \in A \setminus J} \mu_n = \sum_{n \in A \setminus J} \mu'_n,$$
since the summands are either $0$ for both families or infinite and equal. If $J$ is infinite, then $J$ is countably infinite, and
$$\textstyle \aleph_0 = \card(J) \leq \sum_{n \in J} \mu_n \leq \sum_{n \in J} \aleph_0 = \aleph_0 \cdot \aleph_0 = \aleph_0,$$
so that $\sum_{n \in J} \mu_n = \aleph_0$. Similarly, $\sum_{n \in J} \mu'_n = \aleph_0$. Hence, both sums are $\aleph_0 + \sigma$. If $J$ is finite, then $\sum_{n \in J} \mu_n$ is finite. Since $\sum_{n \in A} \mu_n = \sum_{n \in J} \mu_n + \sigma$ is infinite, $\sigma$ is infinite, and hence
$$\textstyle \sum_{n \in A} \mu_n = \sum_{n \in J} \mu_n + \sigma = \sigma = \sum_{n \in J} \mu'_n + \sigma = \sum_{n \in A} \mu'_n.$$
:::

::: Proposition 7
The monomorphism $\kappa : A \to B$ in $\Span(\Set)$ defined above satisfies the necessary condition of [Lemma 3](#lemma_3): if $u \in \Card^B$ and $m \cdot u \in R_\kappa$ for some finite $m \geq 1$, then $u \in R_\kappa$.
:::

::: Proof
Let $v : \{\ast\} \to A$ with $m \cdot u = \kappa \circ v$. Define $v' : \{\ast\} \to A$ by $v'(n) \coloneqq v(n)/m$ if $v(n)$ is finite (we show below that $m$ divides $v(n)$ in that case), and $v'(n) \coloneqq v(n)$ if $v(n)$ is infinite. We show $u = \kappa \circ v'$.

Let $n \in A$. Assume first that $v(n)$ is finite. Then $m \cdot u(x_n) = n \cdot v(n)$ and $m \cdot u(y_n) = (n+1) \cdot v(n)$ are finite, so that $u(x_n)$ and $u(y_n)$ are finite, and $m$ divides $n \cdot v(n)$ and $(n+1) \cdot v(n)$. Hence, $m$ divides their difference $v(n)$, so that $v'(n)$ is a natural number, and

$$
\begin{align*}
u(x_n) & = n \cdot v(n)/m = n \cdot v'(n) = (\kappa \circ v')(x_n), \\
u(y_n) & = (n+1) \cdot v(n)/m = (n+1) \cdot v'(n) = (\kappa \circ v')(y_n).
\end{align*}
$$

Now assume that $v(n)$ is infinite. Then $m \cdot u(x_n) = n \cdot v(n) = v(n)$ is infinite, so that $u(x_n)$ is infinite, and
$$u(x_n) = m \cdot u(x_n) = n \cdot v(n) = v(n) = v'(n) = n \cdot v'(n) = (\kappa \circ v')(x_n).$$
Similarly, $u(y_n) = (n+1) \cdot v'(n) = (\kappa \circ v')(y_n)$.

It remains to show that $u(z) = (\kappa \circ v')(z)$. If $\sum_{n \in A} v(n) = m \cdot u(z)$ is finite, then all $v(n)$ are finite, and only finitely many of them are non-zero, so that
$$\textstyle u(z) = \frac{1}{m} \sum_{n \in A} v(n) = \sum_{n \in A} v'(n) = (\kappa \circ v')(z).$$
Otherwise, $m \cdot u(z)$ is infinite, so that $u(z)$ is infinite, and $u(z) = m \cdot u(z) = \sum_{n \in A} v(n)$. The families $(v(n))_{n \in A}$ and $(v'(n))_{n \in A}$ satisfy the assumptions of [Lemma 6](#lemma_6), so that
$$\textstyle (\kappa \circ v')(z) = \sum_{n \in A} v'(n) = \sum_{n \in A} v(n) = u(z).$$
:::

::: Proposition 8
The monomorphism $\kappa : A \to B$ in $\Span(\Set)$ defined above is not regular.
:::

::: Proof
Let $w : \{\ast\} \to B$ be given by $w(x_n) \coloneqq n$, $w(y_n) \coloneqq n+1$ for $n \in A$, and $w(z) \coloneqq 1$. It does not belong to $R_\kappa$: if $w = \kappa \circ v$, then $n = w(x_n) = n \cdot v(n)$ forces $v(n) = 1$ for all $n \in A$, and then
$$\textstyle w(z) = \sum_{n \in A} v(n) = \sum_{n \in A} 1 = \aleph_0,$$
which is false. Now let $f,g : B \rightrightarrows C$ be morphisms with $f \circ \kappa = g \circ \kappa$. We show that $f \circ w = g \circ w$. Since $w \notin R_\kappa$, it follows that $\kappa$ is not an equalizer of $f,g$, and since $f,g$ are arbitrary, $\kappa$ is not regular.

Let $c \in C$, and define

$$
\begin{align*}
p & \coloneqq f(c,z), \\
q & \coloneqq g(c,z), \\
\alpha_n & \coloneqq n \cdot f(c,x_n) + (n+1) \cdot f(c,y_n), \\
\beta_n & \coloneqq n \cdot g(c,x_n) + (n+1) \cdot g(c,y_n).
\end{align*}
$$

Then

$$
\begin{align*}
\textstyle (f \circ \kappa)(c,n) & \textstyle = \sum_{b \in B} f(c,b) \cdot \kappa(b,n) = \alpha_n + p, \\
\textstyle (f \circ w)(c) & \textstyle = \sum_{b \in B} f(c,b) \cdot w(b) = \sum_{n \in A} \alpha_n + p,
\end{align*}
$$

and similarly $(g \circ \kappa)(c,n) = \beta_n + q$ and $(g \circ w)(c) = \sum_{n \in A} \beta_n + q$. So we know that $\alpha_n + p = \beta_n + q$ for all $n \in A$, and we have to show that
$$\textstyle \sum_{n \in A} \alpha_n + p = \sum_{n \in A} \beta_n + q.$$
By exchanging $f$ and $g$ if necessary, we may assume $p \geq q$. Since $A$ is countably infinite, we have $\sum_{n \in A} \lambda = \aleph_0 \cdot \lambda$ for every cardinal number $\lambda$, which is $\lambda$ if $\lambda$ is infinite, and at most $\aleph_0$ if $\lambda$ is finite.

_Case 1: $p = q$ is finite._ Let $n \in A$. If $\alpha_n$ is finite, then $\beta_n + p = \alpha_n + p$ is finite, so that $\beta_n$ is finite, and $\beta_n = \alpha_n$. If $\alpha_n$ is infinite, then $\beta_n + p = \alpha_n + p$ is infinite, so that $\beta_n$ is infinite, and
$$\alpha_n = \alpha_n + p = \beta_n + p = \beta_n.$$
Hence, $\alpha_n = \beta_n$ for all $n \in A$, and the claim follows.

_Case 2: $p$ and $q$ are infinite._ Then

$$
\begin{align*}
\textstyle \sum_{n \in A} \alpha_n + p & \textstyle = \sum_{n \in A} \alpha_n + \aleph_0 \cdot p \\
& \textstyle = \sum_{n \in A} (\alpha_n + p) \\
& \textstyle = \sum_{n \in A} (\beta_n + q) \\
& \textstyle = \sum_{n \in A} \beta_n + \aleph_0 \cdot q \\
& \textstyle = \sum_{n \in A} \beta_n + q.
\end{align*}
$$

_Case 3: $p$ is infinite and $q$ is finite._ Let $n \in A$. Then $\beta_n + q = \alpha_n + p$ is infinite, so that $\beta_n$ is infinite, and $\beta_n = \beta_n + q = \alpha_n + p$. Hence,

$$
\begin{align*}
\textstyle \sum_{n \in A} \beta_n + q & \textstyle = \sum_{n \in A} (\alpha_n + p) + q \\
& \textstyle = \sum_{n \in A} \alpha_n + \aleph_0 \cdot p + q \\
& \textstyle = \sum_{n \in A} \alpha_n + p.
\end{align*}
$$

_Case 4: $p > q$ are finite._ Let $n \in A$ with $n > p - q$, and assume $\alpha_n = 0$. Then $\beta_n + q = p$, so that $\beta_n = p - q$. But $\beta_n = n \cdot g(c,x_n) + (n+1) \cdot g(c,y_n)$ is either $0$ or at least $n$, whereas $0 < p - q < n$. This contradiction shows that $\alpha_n \neq 0$ for all $n \in A$ with $n > p - q$. Since there are infinitely many such $n$, the sum $\sum_{n \in A} \alpha_n$ is infinite. Moreover, $\beta_n + q = \alpha_n + p \geq p > q$ shows that $\beta_n \neq 0$ for all $n \in A$, so that $\sum_{n \in A} \beta_n$ is infinite as well. Since $\aleph_0 \cdot p$ and $\aleph_0 \cdot q$ are at most $\aleph_0$, we get

$$
\begin{align*}
\textstyle \sum_{n \in A} \alpha_n + p & \textstyle = \sum_{n \in A} \alpha_n + \aleph_0 \cdot p \\
& \textstyle = \sum_{n \in A} (\alpha_n + p) \\
& \textstyle = \sum_{n \in A} (\beta_n + q) \\
& \textstyle = \sum_{n \in A} \beta_n + \aleph_0 \cdot q \\
& \textstyle = \sum_{n \in A} \beta_n + q.
\end{align*}
$$

:::

## A classification

<!-- TODO: check this section -->

Throughout this section, let $\kappa : A \to B$ be a monomorphism. We abbreviate the entries $f(\ast,b)$ of a morphism $f : B \to \{\ast\}$ to $f(b)$, so that $\Hom(B,\{\ast\}) = \Card^B$, and we identify $\Hom(\{\ast\},\{\ast\})$ with $\Card$. For $b \in B$ let $r_b \in \Card^A$ be the row of $\kappa$ with index $b$, i.e. $r_b(a) \coloneqq \kappa(b,a)$. For $x,v \in \Card^A$ let $\langle x,v \rangle \coloneqq \sum_{a \in A} x(a) \cdot v(a)$. Then $(\kappa \circ v)(b) = \langle r_b,v \rangle$ and $f \circ \kappa = \sum_{b \in B} f(b) \cdot r_b$ for all $v : \{\ast\} \to A$ and $f : B \to \{\ast\}$. Let
$$N_\kappa \coloneqq \{f \circ \kappa : f \in \Card^B\} \subseteq \Card^A.$$
It is closed under sums of families indexed by sets and under multiples. A map $\varphi : N_\kappa \to \Card$ is called _additive_ if $\varphi(\sum_{i \in I} x_i) = \sum_{i \in I} \varphi(x_i)$ for every family $(x_i)_{i \in I}$ in $N_\kappa$ indexed by a set $I$. Then also $\varphi(\lambda \cdot x) = \lambda \cdot \varphi(x)$ for every $\lambda \in \Card$, since $\lambda \cdot x$ is the sum of $\lambda$ copies of $x$.

For every $a \in A$ choose $b_a \in B$ such that $n_a \coloneqq \kappa(b_a,a)$ is finite and non-zero, and $\kappa(b_a,a') = 0$ for all $a' \neq a$. Then $r_{b_a} = n_a \cdot \delta_a$, so that $\lambda \cdot \delta_a = \lambda \cdot r_{b_a} \in N_\kappa$ for every infinite cardinal number $\lambda$. Let $S_a \coloneqq \{k \in \IN : k \cdot \delta_a \in N_\kappa\}$. If $k \cdot \delta_a = \sum_{b \in B} f(b) \cdot r_b$ with $k$ finite, then every row $r_b$ with $f(b) \neq 0$ vanishes outside of $a$, and $f(b)$ and $\kappa(b,a)$ are finite. Hence, $S_a$ is the submonoid of $\IN$ generated by the finite entries $\kappa(b,a)$ of the rows $r_b$ with $\supp(r_b) = \{a\}$. For an additive map $\varphi : N_\kappa \to \Card$ let $t_a \coloneqq \varphi(r_{b_a})$ and $T_\varphi \coloneqq \{a \in A : t_a \neq 0\}$. Then $\varphi(\lambda \cdot \delta_a) = \lambda \cdot t_a$ for every infinite cardinal number $\lambda$.

::: Lemma 9
Let $\kappa : A \to B$ be a monomorphism in $\Span(\Set)$, and let $w : \{\ast\} \to B$. The following are equivalent:

1. $f \circ w = g \circ w$ for all $f,g : B \rightrightarrows \{\ast\}$ with $f \circ \kappa = g \circ \kappa$.
2. There is an additive map $\varphi : N_\kappa \to \Card$ with $\varphi(r_b) = w(b)$ for all $b \in B$.

In this case, $\varphi$ is unique, and $w \in R_\kappa$ holds if and only if $\varphi = \langle {-},v \rangle$ for some $v \in \Card^A$.
:::

::: Proof
(1) $\implies$ (2): Define $\varphi(f \circ \kappa) \coloneqq f \circ w$, which is well-defined by (1). It is additive, since $(\sum_{i \in I} f_i) \circ \kappa = \sum_{i \in I} f_i \circ \kappa$ and $(\sum_{i \in I} f_i) \circ w = \sum_{i \in I} f_i \circ w$. Applied to the morphism $f : B \to \{\ast\}$ with $f(b) = 1$ and all other entries $0$, it gives $\varphi(r_b) = w(b)$.

(2) $\implies$ (1): For every $f : B \to \{\ast\}$ we have

$$
\begin{align*}
\textstyle f \circ w & \textstyle = \sum_{b \in B} f(b) \cdot w(b) = \sum_{b \in B} f(b) \cdot \varphi(r_b) \\
& \textstyle = \varphi\bigl(\sum_{b \in B} f(b) \cdot r_b\bigr) = \varphi(f \circ \kappa).
\end{align*}
$$

Hence, $f \circ \kappa = g \circ \kappa$ implies $f \circ w = g \circ w$.

Since every element of $N_\kappa$ has the form $\sum_{b \in B} f(b) \cdot r_b$, an additive map is determined by its values on the rows, so $\varphi$ is unique. If $w = \kappa \circ v$, then $\langle {-},v \rangle$ is additive with $\langle r_b,v \rangle = w(b)$, so that $\varphi = \langle {-},v \rangle$. Conversely, if $\varphi = \langle {-},v \rangle$, then $w(b) = \langle r_b,v \rangle = (\kappa \circ v)(b)$ for all $b \in B$, i.e. $w = \kappa \circ v$.
:::

The pairs $f,g$ in [Lemma 9](#lemma_9) form a collection that is not a set, so they do not form a single pair of morphisms into a set. The next lemma shows that a set of them suffices.

::: Lemma 10
Let $\kappa : A \to B$ be a monomorphism in $\Span(\Set)$, let $\mu$ be an infinite cardinal number that is at least $\card(A)$, $\card(B)$, and every entry of $\kappa$, and let $C_\mu$ be the set of pairs $(f,g)$ of morphisms $f,g : B \rightrightarrows \{\ast\}$ with entries at most $\mu$ and $f \circ \kappa = g \circ \kappa$. If $w : \{\ast\} \to B$ satisfies $f \circ w = g \circ w$ for all $(f,g) \in C_\mu$, then it satisfies $f \circ w = g \circ w$ for all $f,g : B \rightrightarrows \{\ast\}$ with $f \circ \kappa = g \circ \kappa$.
:::

::: Proof
Let $T \coloneqq \{a \in A : w(b_a) \neq 0\}$. For every $f : B \to \{\ast\}$ with entries at most $\mu$, the entries of $f \circ \kappa$ are at most $\card(B) \cdot \mu \cdot \mu = \mu$.

**Claim 1.** For every $b \in B$ we have $w(b) \neq 0$ if and only if $\supp(r_b) \cap T \neq \varnothing$.

If $b = b_{a'}$ for some $a' \in A$, then $\supp(r_b) = \{a'\}$, and both statements mean $w(b_{a'}) \neq 0$. So assume that $b \neq b_a$ for all $a \in A$. Let $a \in \supp(r_b) \cap T$ and $\lambda \coloneqq \max(\aleph_0,\kappa(b,a)) \leq \mu$. Let $f,g : B \rightrightarrows \{\ast\}$ be given by $f(b) = g(b) = \aleph_0$, $f(b_a) = \lambda$, and all other entries $0$. Since $(\aleph_0 \cdot r_b)(a) = \lambda$, we have $f \circ \kappa = \aleph_0 \cdot r_b + \lambda \cdot \delta_a = \aleph_0 \cdot r_b = g \circ \kappa$, so that $(f,g) \in C_\mu$. Hence, $\aleph_0 \cdot w(b) + \lambda \cdot w(b_a) = \aleph_0 \cdot w(b)$. Since $\lambda \cdot w(b_a) \neq 0$, this implies $w(b) \neq 0$. Conversely, assume $\supp(r_b) \cap T = \varnothing$. Let $g : B \to \{\ast\}$ be given by $g(b_a) = \mu$ for $a \in \supp(r_b)$ and all other entries $0$, and let $f$ agree with $g$ except for $f(b) = 1$. Since the entries of $r_b$ are at most $\mu$, we have $f \circ \kappa = r_b + \mu \cdot 1_{\supp(r_b)} = \mu \cdot 1_{\supp(r_b)} = g \circ \kappa$, so that $(f,g) \in C_\mu$. Since $w(b_a) = 0$ for all $a \in \supp(r_b)$, we get $w(b) = f \circ w = g \circ w = 0$. This proves Claim 1.

For a cardinal number $c$ let $\tau(c) \coloneqq \min(c,\mu)$, and for $f : B \to \{\ast\}$ let $\tau f$ be given by $(\tau f)(b) \coloneqq \tau(f(b))$.

**Claim 2.** For every $f : B \to \{\ast\}$ we have $(\tau f) \circ \kappa = \tau \circ (f \circ \kappa)$, where $\tau$ is applied to every entry.

For every family $(c_i)_{i \in I}$ of cardinal numbers we have $\tau(\sum_{i \in I} c_i) = \tau(\sum_{i \in I} \tau(c_i))$: if some $c_i$ is larger than $\mu$, both sides are $\mu$, and otherwise $\tau(c_i) = c_i$ for all $i$. Moreover, if $\kappa(b,a) \neq 0$, then $\tau(f(b) \cdot \kappa(b,a)) = \tau(\tau(f(b)) \cdot \kappa(b,a))$: if $f(b) \leq \mu$, the arguments agree, and otherwise both sides are $\mu$, since $0 < \kappa(b,a) \leq \mu$. Using both facts, and that the last sum is at most $\card(B) \cdot \mu \cdot \mu = \mu$, we get for every $a \in A$

$$
\begin{align*}
\textstyle \tau((f \circ \kappa)(a)) & \textstyle = \tau\bigl(\sum_{b \in B} \tau(f(b) \cdot \kappa(b,a))\bigr) \\
& \textstyle = \tau\bigl(\sum_{b \in B} \tau(\tau(f(b)) \cdot \kappa(b,a))\bigr) \\
& \textstyle = \tau\bigl(\sum_{b \in B} \tau(f(b)) \cdot \kappa(b,a)\bigr) \\
& \textstyle = \sum_{b \in B} \tau(f(b)) \cdot \kappa(b,a) = ((\tau f) \circ \kappa)(a).
\end{align*}
$$

This proves Claim 2.

**Claim 3.** For $f : B \to \{\ast\}$ let $B_f \coloneqq \{b \in B : f(b) > \mu\}$, and for $a \in A$ let $F_f(a) \coloneqq (f \circ \kappa)(a)$ if $(f \circ \kappa)(a) > \mu$, and $F_f(a) \coloneqq 0$ otherwise. Then
$$\textstyle f \circ w = (\tau f) \circ w + \sum_{a \in T} F_f(a).$$

For $b \in B_f$ with $w(b) \neq 0$ we have $f(b) \cdot w(b) = \max(f(b),w(b)) = \max(\mu,w(b)) + f(b) = \tau(f(b)) \cdot w(b) + f(b)$, and for all other $b \in B$ we have $f(b) \cdot w(b) = \tau(f(b)) \cdot w(b)$. Summing over $b \in B$ gives $f \circ w = (\tau f) \circ w + M_f$ with $M_f \coloneqq \sum_{b \in B_f,\, w(b) \neq 0} f(b)$. It remains to show $M_f = \sum_{a \in T} F_f(a)$. For $a \in A$, the part of $(f \circ \kappa)(a)$ coming from $b \notin B_f$ is at most $\card(B) \cdot \mu \cdot \mu = \mu$, and the part coming from $b \in B_f$ is $\sum_{b \in B_f,\, \kappa(b,a) \neq 0} f(b)$, since $f(b) \cdot \kappa(b,a) = f(b)$ if $\kappa(b,a) \neq 0$. The latter is $0$ or larger than $\mu$, so it equals $F_f(a)$. Let $k_b$ be the number of $a \in T$ with $\kappa(b,a) \neq 0$. Since $k_b \leq \card(A) \leq \mu < f(b)$ for $b \in B_f$, we get
$$\textstyle \sum_{a \in T} F_f(a) = \sum_{b \in B_f} k_b \cdot f(b) = \sum_{b \in B_f,\, k_b \neq 0} f(b).$$
By Claim 1, $k_b \neq 0$ holds if and only if $w(b) \neq 0$, so this sum is $M_f$. This proves Claim 3.

Now let $f,g : B \rightrightarrows \{\ast\}$ with $f \circ \kappa = g \circ \kappa$. By Claim 2, $(\tau f) \circ \kappa = (\tau g) \circ \kappa$, so that $(\tau f,\tau g) \in C_\mu$ and hence $(\tau f) \circ w = (\tau g) \circ w$. Moreover, $F_f = F_g$, since $F_f$ only depends on $f \circ \kappa$. By Claim 3, $f \circ w = g \circ w$.
:::

::: Proposition 11
Let $\kappa : A \to B$ be a monomorphism in $\Span(\Set)$, let $\mu$ and $C_\mu$ be as in [Lemma 10](#lemma_10), and let $F,G : B \rightrightarrows C_\mu$ be given by $F((f,g),b) \coloneqq f(b)$ and $G((f,g),b) \coloneqq g(b)$. The following are equivalent:

1. $\kappa$ is a regular monomorphism.
2. $\kappa$ is an equalizer of $F,G$.
3. Every additive map $N_\kappa \to \Card$ has the form $\langle {-},v \rangle$ for some $v \in \Card^A$.
   :::

::: Proof
We have $F \circ \kappa = G \circ \kappa$, since $(F \circ \kappa)((f,g),a) = (f \circ \kappa)(a) = (g \circ \kappa)(a) = (G \circ \kappa)((f,g),a)$.

(2) $\implies$ (1) holds by definition.

(1) $\implies$ (3): Let $\kappa$ be an equalizer of $f',g' : B \rightrightarrows C'$, and let $\varphi : N_\kappa \to \Card$ be additive. Let $w : \{\ast\} \to B$ be given by $w(b) \coloneqq \varphi(r_b)$. For every $c \in C'$, the rows of $f'$ and $g'$ with index $c$ are morphisms $B \rightrightarrows \{\ast\}$ with the same composite with $\kappa$. By [Lemma 9](#lemma_9), $f' \circ w = g' \circ w$, so that $w \in R_\kappa$, and hence $\varphi = \langle {-},v \rangle$ for some $v$ by [Lemma 9](#lemma_9).

(3) $\implies$ (2): By [Lemma 1](#lemma_1), it suffices to show that every $w : \{\ast\} \to B$ with $F \circ w = G \circ w$ belongs to $R_\kappa$. This assumption means $f \circ w = g \circ w$ for all $(f,g) \in C_\mu$. By [Lemma 10](#lemma_10), $w$ satisfies the first condition of [Lemma 9](#lemma_9), so that there is an additive map $\varphi$ with $\varphi(r_b) = w(b)$. By (3), $\varphi = \langle {-},v \rangle$ for some $v$, and hence $w \in R_\kappa$ by [Lemma 9](#lemma_9).
:::

For an additive map $\varphi : N_\kappa \to \Card$, with $t_a$ and $T \coloneqq T_\varphi$ as above, and $x \in N_\kappa$, let
$$\textstyle \Lambda(x) \coloneqq \sum_{a \in \supp(x) \cap T} \max(\aleph_0,x(a),t_a),$$
which is $0$ or infinite.

::: Lemma 12
Let $\kappa : A \to B$ be a monomorphism in $\Span(\Set)$, let $\varphi : N_\kappa \to \Card$ be additive, and let $x \in N_\kappa$.

1. If $x' \in N_\kappa$ agrees with $x$ on $T$, then $\varphi(x') = \varphi(x)$.
2. We have $\aleph_0 \cdot \varphi(x) = \Lambda(x)$. In particular, $\varphi(x) = 0$ if and only if $\supp(x) \cap T = \varnothing$, and $\varphi(x) = \Lambda(x)$ if $\varphi(x)$ is infinite.
3. If $x(a)$ is infinite for some $a \in \supp(x) \cap T$, then $\varphi(x)$ is infinite.
4. Let $U \coloneqq \supp(x) \cap T$ be finite. If $x(a)$ and $t_a$ are finite for all $a \in U$, then $\varphi(x) = \sum_{a \in U} x(a) \cdot t_a / n_a$, and otherwise $\varphi(x)$ is infinite.
   :::

::: Proof
(1) Choose an infinite cardinal number $\lambda$ that is at least every entry of $x$ and $x'$, and let $z \coloneqq \sum_{a \in (\supp(x) \cup \supp(x')) \setminus T} \lambda \cdot \delta_a \in N_\kappa$. Then $x + z = x' + z$, and $\varphi(z) = \sum_a \lambda \cdot t_a = 0$, since $t_a = 0$ for $a \notin T$. Hence, $\varphi(x) = \varphi(x')$.

(2) For $a \in \supp(x)$ let $\lambda_a \coloneqq \max(\aleph_0,x(a))$, and let $y \coloneqq \sum_{a \in \supp(x)} \lambda_a \cdot \delta_a \in N_\kappa$. For $a \in T$ we have $\lambda_a \cdot t_a = \max(\lambda_a,t_a)$, so that $\varphi(y) = \sum_{a \in \supp(x)} \lambda_a \cdot t_a = \Lambda(x)$. Since $x(a) + \lambda_a = \lambda_a$ for $a \in \supp(x)$, we have $x + y = y$, and hence $\varphi(x) + \Lambda(x) = \Lambda(x)$. If $\Lambda(x) = 0$, this gives $\varphi(x) = 0$, and otherwise $\varphi(x) \leq \Lambda(x)$, since $\Lambda(x)$ is infinite. Since $(\aleph_0 \cdot x)(a) = \lambda_a$ and $\lambda_a + \lambda_a = \lambda_a$ for $a \in \supp(x)$, we have $\aleph_0 \cdot x + y = \aleph_0 \cdot x$, and hence $\aleph_0 \cdot \varphi(x) + \Lambda(x) = \aleph_0 \cdot \varphi(x)$, i.e. $\aleph_0 \cdot \varphi(x) \geq \Lambda(x)$. If $\Lambda(x) = 0$, then $\aleph_0 \cdot \varphi(x) = 0$, and otherwise $\Lambda(x) \leq \aleph_0 \cdot \varphi(x) \leq \aleph_0 \cdot \Lambda(x) = \Lambda(x)$. The remaining statements follow, since $\Lambda(x) \geq \aleph_0$ if $\supp(x) \cap T \neq \varnothing$, and $c = \aleph_0 \cdot c$ for every infinite cardinal number $c$.

(3) Since $x(a)$ is infinite, we have $x + x(a) \cdot \delta_a = x$, so that $\varphi(x) = \varphi(x) + x(a) \cdot t_a$. Since $x(a) \cdot t_a$ is infinite, so is $\varphi(x)$.

(4) Let $n$ be the least common multiple of the $n_a$ for $a \in U$, with $n \coloneqq 1$ for $U = \varnothing$. For $a \in U$ let $c_a \coloneqq n \cdot x(a)/n_a \in \IN$ if $x(a)$ is finite, and $c_a \coloneqq x(a)$ otherwise, so that $c_a \cdot n_a = n \cdot x(a)$ in both cases. Then $z \coloneqq \sum_{a \in U} c_a \cdot r_{b_a} = \sum_{a \in U} n \cdot x(a) \cdot \delta_a$ belongs to $N_\kappa$ and agrees with $n \cdot x$ on $T$. By (1), $n \cdot \varphi(x) = \varphi(z) = \sum_{a \in U} c_a \cdot t_a$. If $x(a)$ and $t_a$ are finite for all $a \in U$, this gives $\varphi(x) = \sum_{a \in U} x(a) \cdot t_a/n_a$. Otherwise, some summand $c_a \cdot t_a$ with $c_a,t_a \neq 0$ is infinite, and so is $\varphi(x)$.
:::

::: Theorem 13
A monomorphism $\kappa : A \to B$ in $\Span(\Set)$ is regular if and only if the following two conditions hold:

- **(R1)** For every $a \in A$, the greatest common divisor of $S_a$ is $1$.
- **(R2)** For every additive map $\varphi : N_\kappa \to \Card$ and every $b \in B$ such that $\supp(r_b) \cap T_\varphi$ is infinite, $\varphi(r_b)$ is infinite.
  :::

::: Proof
By [Proposition 11](#proposition_11), $\kappa$ is regular if and only if every additive map $N_\kappa \to \Card$ has the form $\langle {-},v \rangle$.

_Necessity of (R1)._ Assume that $d \geq 2$ divides every element of $S_a$ for some $a \in A$. Call $x \in N_\kappa$ _small_ if $\supp(x) \subseteq \{a\}$ and $x(a)$ is finite, so that $x(a) \in S_a$. Define $\varphi : N_\kappa \to \Card$ by $\varphi(x) \coloneqq x(a)/d$ for small $x$, and $\varphi(x) \coloneqq \sigma(x) \coloneqq \aleph_0 \cdot \sum_{a' \in A} x(a')$ otherwise. Note that $\sigma$ is additive and that $\sigma(x)$ is infinite for every non-zero $x$. We show that $\varphi$ is additive. Let $x = \sum_{i \in I} x_i$ in $N_\kappa$. If $x$ is small, then every $x_i$ is small, and only finitely many are non-zero, so that $\varphi(x) = \sum_{i \in I} \varphi(x_i)$. Otherwise, let $J \subseteq I$ be the set of $i$ such that $x_i$ is small and non-zero, and let $K \subseteq I$ be the set of $i$ such that $x_i$ is not small. Since $\varphi(x_i) = \sigma(x_i)$ for $i \in K$ and $\sigma(x) = \sum_{i \in I} \sigma(x_i)$, we have to show $\sum_{i \in J} x_i(a)/d + \sum_{i \in K} \sigma(x_i) = \sum_{i \in J} \sigma(x_i) + \sum_{i \in K} \sigma(x_i)$. If $J$ is infinite, then $\sum_{i \in J} x_i(a)/d = \card(J) = \aleph_0 \cdot \card(J) = \sum_{i \in J} \sigma(x_i)$, since all $x_i(a)$ with $i \in J$ are finite and non-zero. If $J$ is finite, then $K$ is non-empty, since $x$ is not small. Then $\sum_{i \in K} \sigma(x_i)$ is infinite, whereas $\sum_{i \in J} x_i(a)/d$ is finite and $\sum_{i \in J} \sigma(x_i)$ is at most $\aleph_0$, so that both sides equal $\sum_{i \in K} \sigma(x_i)$. So $\varphi$ is additive. But $\varphi(r_{b_a}) = n_a/d$ is finite and not a multiple of $n_a$, whereas $\langle r_{b_a},v \rangle = n_a \cdot v(a)$ is a multiple of $n_a$ or infinite for every $v$. Hence, $\varphi$ does not have the form $\langle {-},v \rangle$, and $\kappa$ is not regular.

_Necessity of (R2)._ If $\varphi = \langle {-},v \rangle$, then $t_a = n_a \cdot v(a)$, so that $T_\varphi = \supp(v)$. If $\supp(r_b) \cap T_\varphi$ is infinite, then $\langle r_b,v \rangle$ has infinitely many non-zero summands, and hence $\varphi(r_b)$ is infinite.

_Sufficiency._ Assume (R1) and (R2), let $\varphi : N_\kappa \to \Card$ be additive, and let $T \coloneqq T_\varphi$. First, we show that $n_a$ divides $t_a$ whenever $t_a$ is finite. We may assume $t_a \neq 0$, so that $a \in T$. Let $q \coloneqq t_a/n_a \in \IQ$. For every row $r_b$ with $\supp(r_b) = \{a\}$ and finite entry $k \coloneqq \kappa(b,a)$, part (4) of [Lemma 12](#lemma_12) gives $\varphi(r_b) = k \cdot q$, so that $k \cdot q \in \IN$. By (R1), there are finitely many such entries $k_i$ and integers $z_i$ with $\sum_i z_i \cdot k_i = 1$, so that $q = \sum_i z_i \cdot (k_i \cdot q) \in \IZ$.

Let $v \in \Card^A$ be given by $v(a) \coloneqq t_a/n_a$ if $t_a$ is finite, and $v(a) \coloneqq t_a$ otherwise. Then $n_a \cdot v(a) = t_a$, $\supp(v) = T$, and $\max(\aleph_0,v(a)) = \max(\aleph_0,t_a)$ for $a \in T$. Hence, $\aleph_0 \cdot \langle x,v \rangle = \sum_{a \in \supp(x) \cap T} \max(\aleph_0,x(a),v(a)) = \Lambda(x)$ for every $x \in N_\kappa$. By part (2) of [Lemma 12](#lemma_12), $\varphi(x)$ and $\langle x,v \rangle$ agree whenever both are infinite, since then both are $\Lambda(x)$.

We show $\varphi(r_b) = \langle r_b,v \rangle$ for every $b \in B$. Let $U_b \coloneqq \supp(r_b) \cap T$. If $U_b$ is finite and $\kappa(b,a)$ and $t_a$ are finite for all $a \in U_b$, then part (4) of [Lemma 12](#lemma_12) gives $\varphi(r_b) = \sum_{a \in U_b} \kappa(b,a) \cdot v(a) = \langle r_b,v \rangle$. If $U_b$ is finite and some $\kappa(b,a)$ or $t_a$ with $a \in U_b$ is infinite, then $\varphi(r_b)$ is infinite by part (4) of [Lemma 12](#lemma_12), and $\langle r_b,v \rangle$ is infinite, since its summand $\kappa(b,a) \cdot v(a)$ is. If $U_b$ is infinite, then $\langle r_b,v \rangle$ has infinitely many non-zero summands, and $\varphi(r_b)$ is infinite by (R2). In the last two cases, both sides are infinite and hence agree.

Since both $\varphi$ and $\langle {-},v \rangle$ are additive and agree on the rows, they agree on $N_\kappa$.
:::

Condition (R2) is about the behavior "at infinity": it only matters for rows with infinitely many finite non-zero entries.

::: Corollary 14
Let $\kappa : A \to B$ be a monomorphism in $\Span(\Set)$ such that every row of $\kappa$ has only finitely many finite non-zero entries, e.g. $A$ finite. Then $\kappa$ is regular if and only if (R1) holds.
:::

::: Proof
We show that (R2) holds. Let $\varphi$ be additive and $b \in B$ such that $\supp(r_b) \cap T_\varphi$ is infinite. By assumption, $\kappa(b,a)$ is infinite for some $a \in \supp(r_b) \cap T_\varphi$. By part (3) of [Lemma 12](#lemma_12), $\varphi(r_b)$ is infinite. Now apply [Theorem 13](#theorem_13).
:::

[Proposition 5](#proposition_5) is the special case $A = \{\ast\}$ of [Corollary 14](#corollary_14), since then every non-zero row is supported in $\{\ast\}$.

::: Corollary 15
A monomorphism $\kappa : A \to B$ in $\Span(\Set)$ satisfies (R1) if and only if it satisfies the necessary condition of [Lemma 3](#lemma_3): if $w \in \Card^B$ and $n \cdot w \in R_\kappa$ for some finite $n \geq 1$, then $w \in R_\kappa$.
:::

::: Proof
($\implies$) Let $n \cdot w = \kappa \circ v'$. For $f,g : B \rightrightarrows \{\ast\}$ with $f \circ \kappa = g \circ \kappa$ we have $n \cdot (f \circ w) = f \circ \kappa \circ v' = g \circ \kappa \circ v' = n \cdot (g \circ w)$, and hence $f \circ w = g \circ w$, since multiplication with $n$ is injective on $\Card$. By [Lemma 9](#lemma_9), there is an additive map $\varphi$ with $\varphi(r_b) = w(b)$. Then $n \cdot \varphi$ is additive with $n \cdot \varphi(r_b) = \langle r_b,v' \rangle$, so that $n \cdot \varphi = \langle {-},v' \rangle$ by the uniqueness in [Lemma 9](#lemma_9). In particular, $n \cdot t_a = n_a \cdot v'(a)$. As in the proof of sufficiency in [Theorem 13](#theorem_13), which only uses (R1) for this step, $n_a$ divides $t_a$ whenever $t_a$ is finite. Hence, $v \in \Card^A$ with $v(a) \coloneqq t_a/n_a$ for finite $t_a$ and $v(a) \coloneqq v'(a)$ otherwise satisfies $n \cdot v = v'$. Then $n \cdot \langle r_b,v \rangle = \langle r_b,v' \rangle = n \cdot w(b)$, and hence $w(b) = \langle r_b,v \rangle$ for all $b \in B$, i.e. $w = \kappa \circ v \in R_\kappa$.

($\impliedby$) Assume that (R1) fails, and let $\varphi$ be the additive map from the proof of necessity of (R1) in [Theorem 13](#theorem_13), with $a$ and $d$ as there. Let $u \in \Card^A$ be given by $u(a) \coloneqq 1$ and $u(a') \coloneqq \aleph_0$ for $a' \neq a$. Then $d \cdot \varphi = \langle {-},u \rangle$: both sides are $x(a)$ for small $x$, and for $x$ that is not small, both sides are infinite and equal to $\aleph_0 \cdot \sum_{a' \in A} x(a')$. Let $w : \{\ast\} \to B$ be given by $w(b) \coloneqq \varphi(r_b)$. Then $d \cdot w = \kappa \circ u \in R_\kappa$, but $w \notin R_\kappa$ by [Lemma 9](#lemma_9), since $\varphi$ does not have the form $\langle {-},v \rangle$.
:::

In particular, the monomorphism of [Proposition 7](#proposition_7) and [Proposition 8](#proposition_8) satisfies (R1) but not (R2).

::: Corollary 16
Let $\kappa : A \to B$ be a regular monomorphism in $\Span(\Set)$, let $A' \subseteq A$, and let $\iota : A' \to A$ be the morphism with $\iota(a,a) = 1$ for $a \in A'$ and all other entries $0$. Then $\kappa \circ \iota : A' \to B$ is a regular monomorphism.
:::

::: Proof
The columns of $\kappa \circ \iota$ are the columns of $\kappa$ with index in $A'$, so $\kappa \circ \iota$ is a monomorphism, and $N_{\kappa \circ \iota}$ consists of the restrictions $x|_{A'}$ of the elements $x \in N_\kappa$. Let $\varphi' : N_{\kappa \circ \iota} \to \Card$ be additive. Then $\varphi : N_\kappa \to \Card$, $x \mapsto \varphi'(x|_{A'})$ is additive, so that $\varphi = \langle {-},v \rangle$ for some $v$ by [Proposition 11](#proposition_11). For $a \notin A'$ we have $n_a \cdot v(a) = \varphi(r_{b_a}) = \varphi'(0) = 0$, so that $v$ vanishes outside of $A'$. Hence, $\varphi'(x|_{A'}) = \langle x,v \rangle = \langle x|_{A'},v|_{A'} \rangle$, i.e. $\varphi' = \langle {-},v|_{A'} \rangle$. By [Proposition 11](#proposition_11), $\kappa \circ \iota$ is regular.
:::
