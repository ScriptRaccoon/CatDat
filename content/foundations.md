---
title: Foundations
description: How to make sense of categories in set theory
---

# Foundations

In CatDat, we work with the following convenient set-theoretic foundation for category theory. For our conventions on notation and terminology, see [Conventions](/content/conventions). At the end of this page, we list [further resources](#further_resources) on category theory.

## Sets, collections, and hypercollections

We work with [ZFC](https://en.wikipedia.org/wiki/Zermelo%E2%80%93Fraenkel_set_theory) and two [Grothendieck universes](https://en.wikipedia.org/wiki/Grothendieck_universe), which we denote by
$$\SetColl \in \SetColl^+.$$
Thus, in principle everything is a set, but we rename them as follows to introduce three "levels of size":

- The sets in $\SetColl$ are renamed to _sets_.
- The sets in $\SetColl^+$ are renamed to _collections_.
- All available sets are renamed to _hypercollections_ (which may or may not lie in $\SetColl^+$).

For example, $\IR$ is a set, $\SetColl$ is a collection, and $\SetColl^+$ is a hypercollection. The collection $\SetColl$ consists of all sets, and the hypercollection $\SetColl^+$ consists of all collections. Every set is also a collection, and every collection is also a hypercollection. A collection is called _small_ if it is a set. There is a collection $\GrpColl$ that consists of all groups, a collection $\TopColl$ of all topological spaces, etc.

Note that sets, collections, and hypercollections all satisfy the ZFC axioms. In this sense, (hyper)collections behave in the same way as sets. This is crucial for category theory. For example, we can form the collection $\Map(X,Y)$ of all maps $X \to Y$ between two collections $X,Y$, which is a subcollection of $P(X \times Y)$.

To get familiar with this, consider a few examples. There is a collection $\Map(\SetColl,\SetColl)$ that consists of all maps $\SetColl \to \SetColl$. It contains maps such as $X \mapsto X^2$ and $X \mapsto P(X)$. Likewise, $\Map(\SetColl,\GrpColl)$ contains the map that sends a set $X$ to the free group $F(X)$. The collection $P(\SetColl)$ consists of all subcollections of $\SetColl$, such as the collection of all finite sets.

Just imagine three copies of ZFC embedded into each other, each representing a "level of size". Grothendieck universes are merely an implementation detail, which we can _and will_ drop from now on; except for a few results that are discussed in the [appendix](#appendix_on_the_size_of_the_universe). Sets are on level 1, collections on level 2, and hypercollections on level 3. Concrete mathematical objects such as numbers or functions can be thought of as living on level 0 (even though they are usually modeled as sets in ZFC).

<img class="small" alt="visualization of three levels of size" src="/img/three-levels-of-size.webp" />

In our framework, there is no way to group all hypercollections into a single mathematical object; for this, one would need a third Grothendieck universe $\SetColl^{++}$, but such a grouping is usually not required.

## Essentially small, finite, and countable collections

Let us call a collection $X$ _essentially small_ if it is isomorphic to a set $S$, i.e., if there is a bijection between $X$ and $S$. (An alternative terminology suggested at the [nLab](https://ncatlab.org/nlab/show/small+category) is _structurally small_.) For most parts of category theory, $X$ can then simply be replaced with $S$ and assumed to be small itself, i.e., a set.

For example, the collection $\{\SetColl\}$ is not small, but essentially small, since it is isomorphic to the set $\{0\}$. This example shows that the three levels are not defined by cardinality alone. It also shows that the elements of a collection are not necessarily sets.

If a collection $X$ admits a surjective map from a set $S$, then it is also essentially small, since by the axiom of choice $X$ is isomorphic to a subset of $S$.

A family of collections $(X_i)_{i \in I}$ is called _small_ when $I$ is a set. In this case, the collection of its elements $\{X_i : i \in I\}$ is essentially small. Every essentially small collection has this form.

A collection is called _finite_ if it is isomorphic to $\{1,\dotsc,n\}$ for some $n \in \IN$. In particular, every finite collection is essentially small. However, a finite collection is not necessarily small, as the example $\{\SetColl\}$ shows.

A collection is called _countable_ if it admits an injective map to the set of natural numbers $\IN$. In particular, every finite collection is countable, and every countable collection is essentially small. A countable collection is either finite or isomorphic to $\IN$.

## Comparison with other texts

Many texts on category theory speak of "small sets" and "large sets" instead of sets and collections. In everyday use, however, "small set" is then abbreviated to "set", so that the word "set" has two contradictory meanings: a set of any size, and a small set. Therefore, we do not use these terms. In CatDat, the word "set" has only one meaning, and a group, a ring, or a topological space always has an underlying set. A _large group_ is defined just like a group, but using a collection instead of a set. For example, $P(\SetColl)$ with the symmetric difference is a large group.

Some texts use [classes](<https://en.wikipedia.org/wiki/Class_(set_theory)>) instead of collections. These are not adequate for category theory, since we cannot do the most basic constructions with them: for two proper classes $X,Y$, one cannot form the class of all maps $X \to Y$, and a class cannot contain proper classes as elements. For example, with classes, one could form neither $\Map(\SetColl,\SetColl)$ nor the functor category $[\Set,\Set]$.

Many texts speak of a "set of objects" of a category $\C$, for example a "generating set". This is usually not correct, since the elements of a set are sets, but the objects of $\C$ are merely elements of a collection and hence need not be sets. What is meant is an essentially small collection of objects, or equivalently, a family of objects indexed by a set. Therefore, CatDat speaks of a [generating collection](/category-property/generating_collection), for example, which is essentially small by convention.

## Categories

A _category_ $\C$ consists of a pair of collections $O, M$, whose elements are called _objects_ and _morphisms_, respectively, together with maps

- $i : O \to M$ (_identity_),
- $s : M \to O$ (_source_ or _domain_),
- $t : M \to O$ (_target_ or _codomain_),
- $c : M \times_O M \to M$ (_composition_),

such that the usual [axioms of a category](<https://en.wikipedia.org/wiki/Category_(mathematics)>) are satisfied. The domain of $c$ consists of all pairs of morphisms $(f,g)$ with $s(f) = t(g)$, and we write $f \circ g \coloneqq c(f,g)$ for their composition. Instead of $i(X)$ one usually writes $\id_X$ for the identity morphism of $X$. Formally, a category is a tuple

$$\C = (O,M,i,s,t,c)$$

of collections (and hence a collection itself). We write $\Ob(\C) \coloneqq O$ and $\Mor(\C) \coloneqq M$. Instead of $X \in \Ob(\C)$, we often write $X \in \C$.

When $f \in \Mor(\C)$ is a morphism with $s(f) = X$ and $t(f) = Y$, we write
$$f : X \to Y.$$
We write $\Hom(X,Y)$ or $\Mor(X,Y)$ for the collection of such morphisms.

The collection $\Hom(X,Y)$ need not be a set. If it is a set for all $X,Y$, the category is called _locally small_. If $\Hom(X,Y)$ is essentially small (isomorphic to a set) for all $X,Y$, the category is called _locally essentially small_.

When a morphism $f : X \to Y$ happens to be uniquely determined, it will be written as $!_{X,Y}$ or even just $!$.

A _small category_ is defined as above, but using _sets_ $O$ and $M$ (instead of collections). A _hypercategory_ is defined similarly using _hypercollections_ $O$ and $M$. Every small category is a category, and every category is a hypercategory. Notice that there is a collection of all small categories $\CatColl$, and likewise a hypercollection of all categories $\CatColl^+$.

For example, the category of sets $\Set$ has $\Ob(\Set) = \SetColl$, the collection of all sets, and $\Hom(X,Y) = \Map(X,Y)$. The category of groups $\Grp$ has $\Ob(\Grp) = \GrpColl$, the collection of all groups. Other typical categories (topological spaces, graphs, metric spaces, etc.) are constructed as usual. All these examples are locally small.

Collections are the objects of a hypercategory $\Set^+$.

## Product categories

If $(\C_i)_{i \in I}$ is a collection of categories, we can define their product $\prod_{i \in I} \C_i$ by

$$
\begin{align*}
\textstyle \Ob\bigl(\prod_{i \in I} \C_i\bigr) & \coloneqq \textstyle \prod_{i \in I} \Ob(\C_i), \\
\Hom(X,Y) & \coloneqq \textstyle \prod_{i \in I} \Hom(X_i,Y_i).
\end{align*}
$$

Identities and compositions are defined pointwise. This construction works for any collection $I$ because collections are closed under products; $I$ does not need to be small. The size of $I$ only matters if we want to determine whether the product is locally small: if $I$ is (essentially) small and each $\C_i$ is locally (essentially) small, then $\prod_{i \in I} \C_i$ is locally (essentially) small. If $I$ is not essentially small, the product is usually not locally essentially small.

In particular, if $\C$ is a single category and $I$ is any collection, we can construct the product category $\C^I$, whose objects are $I$-indexed families of objects in $\C$. This is in fact an example of a functor category $[I_{\disc},\C]$, which we describe next.

## Functors

A _functor_ $F : \C \to \D$ between two categories (or small categories, or hypercategories) is defined as usual; it consists of maps

$$
\begin{align*}
\Ob(F) & : \Ob(\C) \to \Ob(\D), \\
\Mor(F) & : \Mor(\C) \to \Mor(\D)
\end{align*}
$$

satisfying the [functor axioms](https://en.wikipedia.org/wiki/Functor). Between two categories $\C,\D$ there is a collection $\Hom(\C,\D)$ of all functors, just as between two small categories there is a set of all functors. It is a suitable subcollection
$$\Hom(\C,\D) \subseteq \Map(\Ob(\C),\Ob(\D)) \times \Map(\Mor(\C),\Mor(\D)).$$

Small categories and functors form the category $\Cat$ of small categories, which is locally small. There is also a hypercategory $\Cat^+$ consisting of all categories. For instance, $\Set$ is an object of $\Cat^+$, but not of $\Cat$.

If $F,G : \C \rightrightarrows \D$ are two functors, a morphism $F \to G$ (a _natural transformation_) is defined as a map of collections
$$\alpha : \Ob(\C) \to \Mor(\D)$$
satisfying the two equations $s_\D \circ \alpha = \Ob(F)$, $t_\D \circ \alpha = \Ob(G)$, and the usual naturality condition. Thus, the collection $\Hom(F,G)$ of morphisms is a suitable subcollection of $\Map(\Ob(\C),\Mor(\D))$. Using the two equations, we can equivalently regard it as a subcollection of $\prod_{A \in \Ob(\C)} \Hom(F(A),G(A))$.

If $\C, \D$ are categories, we can therefore construct the functor category $[\C, \D]$ as usual, whose objects are functors and whose morphisms are morphisms of functors. There is no set-theoretic issue, since collections behave like sets.

If $\C$ is small and $\D$ is locally small, then $[\C, \D]$ is locally small. This extra assumption on $\C$ is one of many indications that categories should not be assumed locally small by default. For example, one could not even form the category of endofunctors of a general category under such a restriction, and hence no category of monads. It is better to state explicitly when the assumption of being locally small is needed.

[Equivalences of categories](https://en.wikipedia.org/wiki/Equivalence_of_categories) are defined as usual. A category is _essentially small_ if it is equivalent to a small category. A collection $S$ is essentially small if and only if the associated discrete category $S_{\disc}$ (which has only identity morphisms) is essentially small. In this sense, the two notions are compatible.

However, a collection of objects $S \subseteq \Ob(\C)$ of a category $\C$ must not be identified with the full subcategory of $\C$ spanned by $S$: they are different kinds of objects, and their notions of being essentially small differ. For example, the collection of all singletons in $\Set$ is not essentially small, since it is isomorphic to the collection of all sets, whereas the full subcategory of $\Set$ spanned by the singletons is essentially small, since it is equivalent to the trivial category $\1$. For instance, a [generating collection](/category-property/generating_collection) is required to be essentially small as a collection, i.e., isomorphic to a set.

## Representable functors

If $\C$ is any category and $A \in \C$, we have the [Hom-functor](https://en.wikipedia.org/wiki/Hom_functor)
$$\Hom(A,-) : \C \to \Set^+$$
defined as usual, but taking values in the hypercategory of all collections. The [Yoneda lemma](https://en.wikipedia.org/wiki/Yoneda_lemma) and its corollaries can be proved without assuming that $\C$ is locally small. If $\C$ is locally small, then $\Hom(A,-)$ takes values in $\Set$.

[Adjunctions](https://en.wikipedia.org/wiki/Adjoint_functors) are defined as usual via natural isomorphisms
$$\Hom(F(A),B) \xrightarrow{\,\sim\,} \Hom(A,G(B))$$
of functors valued in $\Set^+$. No local smallness assumption is required. Equivalently, they can be defined via morphisms of functors $\id \to G \circ F$ and $F \circ G \to \id$ satisfying the triangle identities.

## Limits and colimits

Let $\C$ be a category. If $D : \I \to \C$ is a functor (in this context called a _diagram_), a _cone_ over $D$ is an object $X \in \C$ equipped with morphisms $p_i : X \to D(i)$ for all $i \in \I$ such that for every morphism $i \to j$ the evident triangle commutes. Cones form a category, and a terminal object in this category is called a _limit_ of $D$. The dual notion is a _colimit_.

Unless stated otherwise, we consider only small diagrams and hence small limits and colimits, i.e. those where $\I$ is a small (or essentially small) category. This is because large limits rarely exist and it is cumbersome to specify "small" each time.

There are special types of limits, such as equalizers, products, and cofiltered limits, and their duals, such as coequalizers, coproducts, and filtered colimits. By convention, products and coproducts are indexed by a set, not a collection (unless stated otherwise). Filtered colimits are indexed by a small filtered category (unless stated otherwise).

## Conclusion

There is much more to say about set-theoretic foundations for category theory (in fact, many papers have been written on the subject, and the approach developed above is just _one_ of [many](https://xkcd.com/927/) approaches), but this suffices for the purposes of CatDat.

## Appendix on the size of the universe

<!-- The second example has to be updated when the classification in content/projective-objects-large-domain.md changes. -->

Write $\SetColl = V_\kappa$; every Grothendieck universe is of this form (see [Wikipedia](https://en.wikipedia.org/wiki/Grothendieck_universe#Grothendieck_universes_and_inaccessible_cardinals)), and $\kappa$ is an inaccessible cardinal, so that the sets are precisely the sets of rank $< \kappa$ and the small ordinals are precisely the ordinals $< \kappa$. A few results in CatDat depend on more than the existence of the three levels of size, and they are of two kinds.

Statements that quantify only over sets, such as whether the category of [free abelian groups](/category/FreeAb) is [accessible](/category-property/accessible), are statements of ZFC relativized to $V_\kappa$, since they only involve small cardinals, small objects, and sets of these. They are decided by the first-order theory of $\SetColl$. When such a statement is undecidable in ZFC, as in this example, its status in CatDat depends on which model of ZFC the universe $\SetColl$ is, and it may for instance depend on large cardinals below $\kappa$.

Statements that quantify over collections are not statements about sets, and ZFC cannot decide them, because they are about $\kappa$, which is not a set. Their truth is determined by $\kappa$. Two examples:

1. [Vopěnka's principle](https://en.wikipedia.org/wiki/Vop%C4%9Bnka%27s_principle), which [implies](/category-implication/accessible_well-copowered_undecidable) that every accessible category is well-copowered, is a statement about the collections and holds precisely when $\kappa$ is a Vopěnka cardinal; these cardinals are defined by this property.
2. The projective objects of the category of [Z-functors](/category/Z) are precisely the small coproducts of representable functors if and only if $\kappa$ is not [weakly compact](https://en.wikipedia.org/wiki/Weakly_compact_cardinal); see [Corollary 5 on projective objects in functor categories with a large domain](/content/projective-objects-large-domain#corollary_5).

Our axioms leave both questions open, since they only require that there is a further universe above $\SetColl$, that is, a further inaccessible cardinal above $\kappa$. No result depends on the universe $\SetColl^+$ beyond its existence; it is only needed in order to speak about collections.

## Further resources

Beyond its foundations, the following resources on category theory may be helpful:

- [nLab](https://ncatlab.org/)
- [Wikipedia](https://en.wikipedia.org/wiki/Category_theory)
- [List of textbooks on category theory](https://ncatlab.org/nlab/show/list+of+textbooks+on+category+theory)
- [Category theory Zulip server](https://categorytheory.zulipchat.com)
- [n-Café](https://golem.ph.utexas.edu/category/)
- [Mathematics › category theory](https://math.stackexchange.com/questions/tagged/category-theory)
- [MathOverflow › category theory](https://mathoverflow.net/questions/tagged/ct.category-theory)
