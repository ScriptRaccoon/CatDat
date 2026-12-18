---
title: Conventions
description: The conventions on notation and terminology in CatDat and the reasons behind them
---

# Conventions

This page explains the notation and terminology in CatDat that vary between texts. Where we deviate from common usage, we explain why. For the set-theoretic foundations, including the notation and terminology on size, see [Foundations](/content/foundations).

## Sets

- The cardinality of a set $X$ is $\card(X)$. We do not write $|X|$ for the cardinality, since this denotes underlying sets (see [below](#underlying_sets)).
- For a quotient $X \to X/{\sim}$ of a set by an equivalence relation, the image of $x \in X$ is written $[x]$. The same applies to quotients of algebraic structures, e.g. $[v] \in V/U$ for a quotient $V \to V/U$ of a vector space by a subspace.
- Unless we work with ordinals in general, natural numbers are not regarded as sets via the von Neumann construction $n = \{0,\dotsc,n-1\}$. For example, a set with two elements is written $\{0,1\}$, not $2$.

## Direct images

If $f : X \to Y$ is a map of sets and $A \subseteq X$ is a subset, we write
$$f_*(A) \coloneqq \{f(a) : a \in A\} \subseteq Y$$
for the direct image of $A$ under $f$. For example, $f_*(\{x\}) = \{f(x)\}$ for every $x \in X$.

Most texts write $f(A)$ for the direct image, which overloads the notation for the value of $f$ at an element. When $A$ is also an element of $X$, the notation $f(A)$ would be ambiguous. For example, for $X = \{\varnothing\}$ and $A = \varnothing$, the value $f(\varnothing) \in Y$ differs from the direct image $f_*(\varnothing) = \varnothing$.

This ambiguity occurs in practice for maps defined on ordinals, such as transfinite sequences $f : \alpha \to Y$. Every ordinal $\beta < \alpha$ is both an element and a subset of $\alpha$, so $f(\beta)$ could denote the $\beta$-th term of the sequence or the set of all earlier terms. For this reason, texts on set theory often use a separate notation for direct images, such as $f[A]$. This resolves the ambiguity only through the shape of the brackets, and the corresponding notation $f^{-1}[B]$ for preimages keeps the overloading of $f^{-1}$ (see [below](#preimages)).

Another advantage of our notation is that it gives a name to the induced map on power sets,
$$f_* : P(X) \to P(Y),$$
which is part of the covariant power set functor. Most texts denote this map by $f$ as well, which confuses it with the original map.

**Remark.** Some proofs in CatDat still write $f(A)$ for the direct image, since this notation is so common. We plan to remove this inconsistency.

## Preimages

If $f : X \to Y$ is a map of sets and $B \subseteq Y$ is a subset, we write
$$f^*(B) \coloneqq \{x \in X : f(x) \in B\} \subseteq X$$
for the preimage of $B$ under $f$. For example, $f^*(\{y\}) = \{x \in X : f(x) = y\}$ is the fiber of $f$ over $y \in Y$.

Most texts write $f^{-1}(B)$ for the preimage, which overloads the notation for the inverse map, although $f$ need not be bijective. Confusing the two is a common pitfall for students, caused solely by the notation. Moreover, when $f$ is bijective and $B$ is also an element of $Y$, the notation $f^{-1}(B)$ would be ambiguous: it could denote the preimage of $B$ under $f$ or the value of the inverse map at $B$. With our convention, the preimage is $f^*(B)$, the value is $f^{-1}(B)$, and the preimage coincides with the direct image under the inverse map, $f^*(B) = (f^{-1})_*(B)$.

As for direct images, our notation gives a name to the induced map on power sets,
$$f^* : P(Y) \to P(X),$$
which is part of the contravariant power set functor. The notation matches the usual notation for precomposition: if we identify a subset $B \subseteq Y$ with its characteristic map $\chi_B : Y \to \{0,1\}$, the square
$$\begin{CD} P(Y) @> f^* >> P(X) \\ @V \cong VV @VV \cong V \\ \Hom(Y,\{0,1\}) @>> f^* > \Hom(X,\{0,1\}) \end{CD}$$
commutes, where the lower map $f^*$ is given by $g \mapsto g \circ f$. In other words, $f^*(\chi_B) = \chi_{f^*(B)}$.

## Underlying sets

Most texts use the same letter for a structure (an algebraic structure, a topological space, a metric space, ...) and its underlying set. In category theory, this distinction is crucial: we could not even talk about forgetful functors otherwise, and since inclusion functors often do not preserve limits or colimits, it is important to always specify the ambient category. Therefore, CatDat distinguishes a structure from its underlying set.

Usually, we write a structure as a tuple whose first entry is the underlying set, such as a metric space $(X,d_X)$, an ordered set $(X,\leq)$, or an algebra $(X,\alpha)$ for an endofunctor. Then $x \in X$ is an element of the underlying set. A morphism $f : (X,d_X) \to (Y,d_Y)$ and its underlying map $f : X \to Y$ are denoted by the same letter.

When a structure is denoted by a single letter $X$, we write $|X|$ for its underlying set or space. For example, a locally ringed space $X = (|X|,\O_X)$ consists of a topological space $|X|$ and a sheaf of rings $\O_X$ on $|X|$, and a morphism $f : X \to Y$ of locally ringed spaces has an underlying continuous map $|f| : |X| \to |Y|$ and a morphism of sheaves $f^\sharp : \O_Y \to |f|_* \O_X$.

**Remark.** CatDat does not follow this convention everywhere yet, since the distinction is uncommon and sometimes makes the exposition heavier. For example, the underlying set of an abelian group $A$ is often also written $A$. We plan to remove this inconsistency.

## No hidden assumptions

A term in CatDat means exactly what its definition says. We do not silently add assumptions to a term just because they are convenient in some area. Such hidden assumptions get lost when results are transferred from the literature, they confuse readers who are used to other conventions, and they obscure the original definition, which then even needs another name. Whenever an assumption is needed, it is stated explicitly. For example:

- Categories are not assumed to be [locally small](/category-property/locally_small) (see [Foundations](/content/foundations)).
- Graphs are not assumed to be finite.
- Rings are not assumed to be commutative. Texts on commutative algebra and algebraic geometry, such as the [Stacks Project](https://stacks.math.columbia.edu), often use "ring" for "commutative ring". We always write "commutative ring" when commutativity is needed.
- A topological space is compact if every open cover has a finite subcover. As in many texts on general topology, compact spaces are not assumed to be Hausdorff. Bourbaki calls such spaces quasi-compact and includes the Hausdorff property in the definition of compact spaces. Through EGA, this terminology became standard in algebraic geometry, where most spaces of interest are quasi-compact but not Hausdorff. We say "compact" in all areas, so that, for example, $|\Spec(R)|$ is compact for every commutative ring $R$.
