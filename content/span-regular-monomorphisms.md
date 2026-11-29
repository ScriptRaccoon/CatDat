---
title: Regular monomorphisms of spans of sets
description: Partial results on the regular monomorphisms in the category of sets and spans, which we have not classified. Split monomorphisms are regular, a necessary condition is given, morphisms out of a singleton are classified, and an example shows that the necessary condition is not sufficient.
---

# Regular monomorphisms of spans of sets

We collect partial results on the regular monomorphisms of the category [$\Span(\Set)$](</category/Span(Set)>) of sets and spans. We do not know a classification of them. As on its page, we view a morphism $\kappa : A \to B$ as a matrix of cardinal numbers $\kappa(b,a)$ indexed by $(b,a) \in B \times A$, with composition given by matrix multiplication, and we abbreviate the entries $v(a,\ast)$ of a morphism $v : \{\ast\} \to A$ to $v(a)$, so that $\Hom(\{\ast\},A) = \Card^A$. For a morphism $\kappa : A \to B$, let
$$R_\kappa \coloneqq \{\kappa \circ v : v \in \Card^A\} \subseteq \Card^B$$
be the set of morphisms $\{\ast\} \to B$ that factor through $\kappa$. The results are:

- Split monomorphisms are regular, and they have an explicit description ([Proposition 2](#proposition_2)).
- If $\kappa$ is a regular monomorphism, $w \in \Card^B$, and $n \cdot w \in R_\kappa$ for some finite $n \geq 1$, then $w \in R_\kappa$ ([Lemma 3](#lemma_3)). This condition is not sufficient ([Proposition 7](#proposition_7) and [Proposition 8](#proposition_8)).
- A morphism $v : \{\ast\} \to B$ is a regular monomorphism if and only if the greatest common divisor of its finite entries is $1$ ([Proposition 5](#proposition_5)).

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
