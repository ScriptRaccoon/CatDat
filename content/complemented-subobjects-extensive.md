---
title: Complemented subobjects in extensive categories
description: We give a characterization of complemented subobjects in extensive categories.
---

# Complemented subobjects in extensive categories

In general, let us say a subobject $i_Y : Y \hookrightarrow X$ is _complemented_ if there exists another subobject $i_{Y'} : Y' \hookrightarrow X$ such that $i_Y$ and $i_{Y'}$ form a binary coproduct diagram. In other words, we require that the binary coproduct of $Y$ and $Y'$ exists, and $(i_Y; i_{Y'}) : Y + Y' \to X$ is an isomorphism.

::: Lemma
Let $\C$ be an extensive category, and let $i_Y : Y \hookrightarrow X$ be a subobject of $X$. Then $Y$ is a complemented subobject of $X$ if and only if $i_Y$ is a regular monomorphism; the cokernel pair $q_1, q_2 : X \rightrightarrows X +_Y X$ exists; and the epimorphism $(q_1; q_2) : X + X \to X +_Y X$ is split.
:::

::: Proof
($\Rightarrow$) We may assume that in fact $X = Y + Y'$, $i_Y = i_1 : Y \to Y + Y'$, and $i_{Y'} = i_2 : Y' \to Y + Y'$. Then first of all, $Y$ is the equalizer of $(i_1; i_2)$ and $(i_1; i_3) : Y + Y' \to Y + Y' + Y'$. To see this, consider any generalized element $s \in (Y + Y')(U)$. Then by extensivity, we can find an isomorphism $U \simeq U_1 + U_2$ and generalized elements $y \in Y(U_1)$ and $y' \in Y'(U_2)$ such that $s$ corresponds to $(i_1(y); i_2(y'))$. If $s$ is in the equalizer, then

$$(i_1(y); i_2(y')) = (i_1(y); i_3(y')) \in (Y + Y' + Y')(U).$$

By the fact that the coproduct $Y + Y' + Y'$ is disjoint, we conclude that $U_2$ is initial, so $s$ factors uniquely through $i_1 : Y \to Y + Y'$.

Furthermore, it is trivial to see that

$$(i_1; i_2), (i_1; i_3) : Y + Y' \rightrightarrows Y + Y' + Y'$$

is the cokernel pair of $i_1 : Y \to Y + Y'$; and the epimorphism

$$((i_1; i_2); (i_1; i_3)) : (Y + Y') + (Y + Y') \to Y + Y' + Y'$$

has splitting

$$(i_1 \circ i_1; i_1 \circ i_2; i_2 \circ i_2) : Y + Y' + Y' \to (Y + Y') + (Y + Y').$$

($\Leftarrow$) By the assumption that $i_Y$ is a regular monomorphism, we know it is the equalizer of $q_1$ and $q_2$ (<a href="/content/regular-epis-kernel-pairs">proof</a>). Now choose a section $s : X +_Y X \to X + X$, and consider the morphism

$$g \coloneqq (s \circ q_1, s \circ q_2) : X \to (X + X) \times_X (X + X) \simeq X + X + X + X.$$

We now claim that $Y$ is the pullback along $g$ of the subobject $(i_1; i_4) : X + X \hookrightarrow X + X + X + X$. In fact, it is easy to see this subobject is the equalizer of $(i_1; i_2; i_1; i_2)$ and $(i_1; i_1; i_2; i_2) : X + X + X + X \to X + X$, which correspond to the two projections $X + X \to (X + X) \times_X (X + X)$. We can conclude that the pullback along $g$ is the equalizer of $s \circ q_1$ and $s \circ q_2$. Since $s$ is a (split) monomorphism, this is exactly the same as the equalizer of $q_1$ and $q_2$, which is $Y$.

However, the subobject $(i_1; i_4) : X + X \hookrightarrow X + X + X + X$ has complement $(i_2; i_3) : X + X \hookrightarrow X + X + X + X$. Furthermore, in an extensive category, it is easy to see that pullbacks of complemented subobjects are again complemented subobjects. Therefore, we conclude that $i_Y : Y \hookrightarrow X$ is a complemented subobject.

:::

::: Corollary
Suppose $\C$ is an extensive category with cokernel pairs, such that every epimorphism is split. Then every regular subobject is complemented.
:::

**Remark:** In the context of topos theory, this implies that any elementary topos in which every epimorphism is split has complements of every subobject. This implies that the subobject classifier $\Omega$ is in fact an internal Boolean algebra, and the internal logic is classical. The proof above is essentially a category theoretic adaptation of a standard proof of Diaconescu's theorem, which states that in intuitionistic type theory, the axiom of choice implies the law of excluded middle.
