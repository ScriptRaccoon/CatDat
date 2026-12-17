---
title: Smallest quotients via the terminal object
description: We give a criterion for the existence of smallest quotients that applies to many categories of sets with additional structure.
---

# Smallest quotients via the terminal object

The following lemma shows that many categories of sets with additional structure have [smallest quotients](/category-property/smallest_quotients).

::: Lemma
Let $\C$ be a category with an initial object $0$ and a terminal object $1$. Assume that for every object $X$ that is not initial there is a morphism $1 \to X$. Then $\C$ has smallest quotients.
:::

::: Proof
If $X$ is an object that is not initial, there is a morphism $1 \to X$. Its composite with the unique morphism $X \to 1$ is $\id_1$. Therefore, $X \to 1$ is a split epimorphism, and hence the smallest quotient of $X$, since $1$ is terminal.

It remains to find a smallest quotient of $0$. If there is an epimorphism $0 \to Y$ such that $Y$ is not initial, then $Y \to 1$ is an epimorphism by the first part. Hence, the composite $0 \to Y \to 1$ is an epimorphism as well, so it is the smallest quotient of $0$. Otherwise, for every epimorphism $0 \to Y$ the object $Y$ is initial, so that $0 \to Y$ is an isomorphism. Hence, $\id_0$ is the smallest quotient of $0$.
:::
