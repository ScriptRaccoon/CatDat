---
title: ω-sets in the effective topos
description: We describe an adjoint pair of functors making $\omegaSet$ into a reflective subcategory of $\Eff$.
---

# ω-sets in the effective topos

Recall that the global sections functor $\Hom(1, {-}) : \Eff \to \Set$ is isomorphic to the functor taking an object $(X, E_X)$ to the quotient of the total PER $(p_{2,3})_*(E_X)$ (<a href="https://ncatlab.org/nlab/show/effective+topos+proofs">proof</a>). In fact, we can describe a factorization of this functor through $\omegaSet$. Namely, we will define the $\omega$-set $\Gamma(X, E_X)$ to have underlying set given by the PER quotient of $(p_{2,3})_*(E_X)$, equipped with the realization relation where $n$ realizes an equivalence class $S$ of the total PER if and only if there exists $x \in S$ such that $(n, x, x) \in E_X$. It is trivial to check that in fact every equivalence class has a realizer, so $\Gamma(X, E_X)$ is in fact an $\omega$-set.

Now, if we have an effective functional relation $f \subseteq \IN \times X \times Y$ between $(X, E_X)$ and $(Y, E_Y)$, then $(p_{2,3})_*(f)$ is a respectful functional relation between the total PERs, so it induces a function between the quotients. Moreover, if $f$ and $g$ are equivalent, then $(p_{2,3})_*(f) = (p_{2,3})_*(g)$, hence the resulting function $\Gamma[f] : \Gamma(X, E_X) \to \Gamma(Y, E_Y)$ is independent of the choice of $f$ in an equivalence class in $\Hom_{\Eff}((X, E_X), (Y, E_Y))$. Now, to check that this is in fact a morphism of $\omega$-sets, suppose that $n$ realizes an equivalence class $S$ of $(p_{2,3})_*(E_X)$. By definition, there exists $x\in S$ such that $n \Vdash x \equiv x$. Therefore, there exists $y \in Y$ such that

$$t_f(n) \Vdash x \xmapsto{f} y,$$

implying that

$$c_f(t_f(n)) \Vdash y \equiv y.$$

Now $y$ is in the equivalence class $(\Gamma [f])(S)$, and so $c_f(t_f(n))$ realizes this equivalence class. Therefore, $c_f \circ t_f$ is a compatible realizer tracker for $\Gamma [f]$.

The proof that $\Gamma$ preserves identities and compositions is straightforward.

On the other hand, if we have an $\omega$-set $(X, R_X)$, then we can define an object $\nabla (X, R_X)$ of $\Eff$ to have underlying set $X$ equipped with the effective PER $\{ (n, x, x) \mid (n, x) \in R_X \}$. It is straightforward to check the required symmetry and transitivity conditions. Likewise, if $f : (X, R_X) \to (Y, R_Y)$ is a morphism of $\omega$-sets, it is straightforward to check that $\{ (n, x, f(x)) \mid (n, x) \in R_X \}$ is an effective functional relation $\nabla f$ between $\nabla (X, R_X)$ and $\nabla (Y, R_Y)$. Therefore, its equivalence class defines a morphism from $\nabla (X, R_X)$ to $\nabla (Y, R_Y)$. Again, the proof that $\nabla$ preserves identities and compositions is straightforward.

::: Lemma
There is a canonical adjunction $\Gamma \dashv \nabla$ between the functors $\Gamma : \Eff \to \omegaSet$ and $\nabla : \omegaSet \to \Eff$ in which the counit is an isomorphism.
:::

::: Proof
For the counit $\varepsilon : \Gamma \nabla \to \id$, note that the total PER of $\{ (n, x, x) \mid (n, x) \in R_X \}$ is exactly the diagonal of $X$. Thus, the equivalence classes of the PER quotient are precisely the singletons, and $n$ realizes $\{ x \}$ in $\Gamma \nabla (X, R_X)$ if and only if $(n, x) \in R_X$. Therefore, we can define $\varepsilon_{(X, R_X)} : \{ x \} \mapsto x$; and this defines a morphism of $\omega$-sets since $\id_{\IN}$ is a compatible realizer tracker. In fact, it is easy to see this is an isomorphism.

In order to show $\varepsilon$ is a natural transformation, suppose that $f : (X, R_X) \to (Y, R_Y)$ is a morphism of $\omega$-sets. Then applying $(p_{2,3})_*$ to $\{ (n, x, f(x)) \mid (n, x) \in R_X \}$ gives precisely the graph of $f$, which thus induces the map $\{ x \} \mapsto \{ f(x) \}$ of singleton equivalence classes. This makes it easy to see that we get the required commutative square

$$
\begin{CD}
\Gamma \nabla X @> \varepsilon_X >> X \\
@V \Gamma \nabla f VV @VV f V \\
X @>> f > Y.
\end{CD}
$$

In particular, along the top right path, we get $\{ x \} \mapsto x \mapsto f(x)$, and along the bottom left path, we get $\{ x \} \mapsto \{ f(x) \} \mapsto f(x)$.

For the unit $\eta : \id \to \nabla \Gamma$, we will define an effective functional relation $\eta_{(X, E_X)}$ between $(X, E_X)$ and $\nabla \Gamma (X, E_X)$ such that for $n\in \IN$, $x\in X$, and $S$ an equivalence class of $(p_{2,3})_*(E_X)$,

$$n \Vdash x \xmapsto{\eta_{(X, E_X)}} S$$

if and only if

$$x \in S \land n \Vdash x \equiv x.$$

It is straightforward to check the required conditions for this to be an effective functional relation.

In order to show $\eta$ (or more precisely the map sending $(X, E_X)$ to the equivalence class of $\eta_{(X, E_X)}$) is a natural transformation, suppose that $f$ is an effective functional relation between $(X, E_X)$ and $(Y, E_Y)$. We then need to show that $\eta_{(Y, E_Y)} \circ f$ is equivalent to $\nabla \Gamma f \circ \eta_{(X, E_X)}$. Thus, suppose we have $x \in X$, $y \in Y$, and equivalence class $T$ of $(p_{2,3})_*(E_Y)$ such that

$$x \xmapsto{f} y$$

and

$$y \xmapsto{\eta_{(Y, E_Y)}} T.$$

From the second condition, we conclude $y\equiv y$ and $y\in T$. From the first condition, we see that $(\Gamma [f])([x]) = [y] = T$. Therefore,

$$x \xmapsto{\eta_{(X, E_X)}} [x].$$

Furthermore, from the domain condition on $x \xmapsto{f} y$ we get $x \equiv x$, so we get a realizer of $[x]$ in $\Gamma (X, E_X)$. It follows that

$$[x] \xmapsto{\nabla \Gamma [f]} T.$$

It is straightforward to track realizers through the above proof to get the required partial recursive function for the equivalence between $\eta_{(Y, E_Y)} \circ f$ and $\nabla \Gamma f \circ \eta_{(X, E_X)}$.

Now, for the composition conditions, we start with the one in $\omegaSet$: for an object $(X, E_X)$ of $\Eff$ we need the composition

$$\Gamma(X, E_X) \xrightarrow{\Gamma \eta_{(X, E_X)}} \Gamma \nabla \Gamma(X, E_X) \xrightarrow{\varepsilon_{\Gamma(X, E_X)}} \Gamma(X, E_X)$$

to be the identity. Thus, start with an equivalence class $S$ of $(p_{2,3})_*(E_X)$, which must be of the form $[x]$ for some $x \in X$ with $x \equiv x$. It follows that

$$x \xmapsto{\eta_{(X, E_X)}} S,$$

so

$$S = [x] \xmapsto{\Gamma \eta_{(X, E_X)}} [S] = \{ S \}.$$

Furthermore, by the definition of $\varepsilon$,

$$\{ S \} \xmapsto{\varepsilon_{\Gamma(X, E_X)}} S.$$

It follows that $S \mapsto S$ under the composition as required.

For the other composition, for an $\omega$-set $(X, R_X)$ we need the composition

$$\nabla(X, R_X) \xrightarrow{\eta_{\nabla(X, R_X)}} \nabla \Gamma \nabla(X, R_X) \xrightarrow{\nabla \varepsilon_{(X, R_X)}} \nabla(X, R_X)$$

to be equivalent to the identity. Since $\nabla \Gamma \nabla(X, R_X)$ has as its underlying set the collection of singleton subsets of $X$, we may suppose we have $x_1, x_2, x_3 \in X$ such that

$$x_1 \xmapsto{\eta_{\nabla(X, R_X)}} \{ x_2 \}$$

and

$$\{ x_2 \} \xmapsto{\nabla \varepsilon_{(X, R_X)}} x_3.$$

From the first condition, we may conclude $x_1 \equiv x_1$ and $x_1 \in \{ x_2 \}$, so $x_2 = x_1$. From the second condition, we may conclude $\{ x_2 \} \equiv \{ x_2 \}$ and $x_3 = \varepsilon_{(X, R_X)}( \{ x_2 \}) = x_2$. Therefore, $x_1 \equiv x_1$ and $x_3 = x_1$, so $x_1 \xmapsto{\id} x_3$. It is also easy to extract a realizer for $x_1 \xmapsto{\id} x_3$ from the preceding proof.
:::

For an outline of an alternate proof, suppose we have an effective functional relation $f$ between $(X, E_X)$ and $\nabla (Y, R_Y)$. Then for each $x \in X$ with $x \equiv x$, there is a unique $y\in Y$ such that $x \xmapsto{f} y$; furthermore, if $x_1 \equiv x_2$, then the same $y$ must be the image of both. We thus get a function from the quotient of the total PER $(p_{2,3})_*(E_X)$ to $Y$, for which we can find a compatible realizer tracker making it a morphism of $\omega$-sets $\Gamma(X, E_X) \to (Y, R_Y)$. Conversely, given such a function $f$, we can define an effective functional relation $g$ where $n \Vdash x \xmapsto{g} y$ if and only if $n \Vdash x \equiv x$ and $f([x]) = y$ (where the compatible realizer tracker for $f$ is used in establishing the codomain condition for $g$). We can proceed to prove that any two effective functional relations with the same corresponding functions $\Gamma(X, E_X) \to (Y, R_Y)$ are equivalent, and that the correspondence above gives an isomorphism between the Hom-sets. We would then need to check in addition that this correspondence is natural in $X$ and in $Y$.

::: Corollary
The functor $\nabla : \omegaSet \to \Eff$ is a fully faithful functor making $\omegaSet$ into a reflective subcategory of $\Eff$.
:::

**Remark:** In fact, the essential image of $\nabla$ can be characterized as precisely the separated objects of $\Eff$ for the double negation Lawvere-Tierney topology $\lnot\lnot$, with the left adjoint $\Gamma$ corresponding to the separated quotient reflector. See [Jacobs](https://www.sciencedirect.com/bookseries/studies-in-logic-and-the-foundations-of-mathematics/vol/141) ([PDF](https://people.mpi-sws.org/~dreyer/courses/catlogic/jacobs.pdf)), Theorem 6.2.8.
