<script lang="ts">
	import MetaData from '#components/MetaData.svelte'
	import StatsCard from '#components/StatsCard.svelte'
	import { get_operator_html } from '#lib/commons/operator.utils.ts'
	import RecentlyAdded from '#components/RecentlyAdded.svelte'

	let { data } = $props()
</script>

<MetaData />

<h1>
	A comprehensive and searchable database of categorical structures and their properties
</h1>

<p>
	CatDat provides a growing collection of categorical structures such as
	<a class="accent" href="/category-list">categories</a> and
	<a class="accent" href="/functor-list">functors</a>. Built by and for those who love
	<a href="https://en.wikipedia.org/wiki/Category_theory" target="_blank">
		category theory
	</a>.
</p>

<section class="stats" aria-label="Statistics">
	<StatsCard number={data.stats.structure_number} title="Categorical structures">
		e.g.
		{#each data.examples as structure, index (structure.id)}
			{@const last = index === data.examples.length - 1}
			<span class="example">
				<a href="/{structure.type}/{structure.id}" aria-label={structure.name}>
					{@html structure.notation}
				</a>{#if !last},{/if}
			</span>{' '}
		{/each}
		...
	</StatsCard>

	<StatsCard number={data.stats.property_number} title="Properties">
		e.g. <a href="/category-property/cocomplete">cocomplete</a>,
		<a href="/category-property/Barr-exact">Barr-exact</a>,
		<a href="/category-property/cartesian_closed">cartesian closed</a>,
		<a href="/functor-property/left_adjoint">left adjoint</a>,
		<a href="/functor-property/fully_faithful">fully faithful</a> ...
	</StatsCard>

	<StatsCard number={data.stats.property_proof_number} title="Proofs of properties">
		e.g.
		<a
			href="/category/Ab_fg?proof=aleph1-coaccessible"
			aria-label="{data.selected.Ab_fg.name} is ℵ₁-coaccessible"
		>
			{@html data.selected.Ab_fg.notation} is ℵ₁-coaccessible
		</a>,
		<a
			href="/category/Unif?proof=co-Malcev"
			aria-label="{data.selected.Unif.name} is co-Malcev"
		>
			{@html data.selected.Unif.notation} is co-Malcev
		</a>,
		<a
			href="/category/CAlg(R)?proof=product-stable_epimorphisms"
			aria-label="{data.selected['CAlg(R)']
				.name} does not have product-stable epimorphisms"
		>
			{@html data.selected['CAlg(R)'].notation} does not have product-stable epimorphisms
		</a> ...
	</StatsCard>

	<StatsCard number={data.stats.implication_number} title="Implications">
		e.g. <a href="/category-implication/pullback_implies_Cauchy_complete"
			>pullbacks {@html get_operator_html('implies')} Cauchy complete</a
		>,
		<a href="/category-implication/regular_balanced_epi-regular"
			>regular {@html get_operator_html('and')} balanced {@html get_operator_html(
				'implies'
			)} epi-regular</a
		>,
		<a href="/functor-implication/reflector_conservative"
			>conservative {@html get_operator_html('and')} reflector {@html get_operator_html(
				'implies'
			)} equivalence</a
		> ...
	</StatsCard>

	<StatsCard number={data.stats.special_proof_number} title="Classifications">
		<span class="example">
			e.g.
			<a
				href="/category/CompHaus?proof=injective_objects"
				aria-label="injective objects in the {data.selected.CompHaus.name}"
			>
				injective objects in {@html data.selected.CompHaus.notation}
			</a>,
		</span>
		<span class="example">
			<a
				href="/category/Ban?proof=regular_epimorphism"
				aria-label="regular epimorphisms in the {data.selected.Ban.name}"
			>
				regular epimorphisms in {@html data.selected.Ban.notation}
			</a> ...
		</span>
	</StatsCard>

	<StatsCard number={data.stats.combination_number} title="Witnessed combinations">
		e.g. <a
			href="/category-search/results?satisfied=subobject_classifier&unsatisfied=initial_object"
			>subobject classifier {@html get_operator_html('and')}
			{@html get_operator_html('not')}initial object</a
		>,
		<a
			href="/functor-search/results?satisfied=reflector&unsatisfied=preserves_binary_products"
			>reflector {@html get_operator_html('and')}
			{@html get_operator_html('not')}preserves binary products</a
		> ...
	</StatsCard>
</section>

<RecentlyAdded title="Recently added structures" items={data.recent.structures} />

<RecentlyAdded title="Recently added properties" items={data.recent.properties} />

<section>
	<h2>Structures, properties, implications</h2>

	<p>
		CatDat currently supports four types of categorical structures:
		<a class="accent" href="/category-list">categories</a>,
		<a class="accent" href="/functor-list">functors</a>,
		<a class="accent" href="/morphism-list">morphisms</a>, and
		<a class="accent" href="/symmetric_monoidal_category-list"
			>symmetric monoidal categories</a
		>. Each structure has a detailed description, proofs of its properties (satisfied
		or unsatisfied), and related structures.
	</p>

	<p>
		For each type, there is a collection of properties, such as
		<a class="accent" href="/category-properties">category properties</a> and
		<a class="accent" href="/functor-properties">functor properties</a>. Each property
		has a detailed description, relevant results, structures satisfying or not
		satisfying the property, and related properties.
	</p>

	<p>
		For each type, there is a collection of implications, such as <a
			class="accent"
			href="/category-implications">category implications</a
		>
		and
		<a class="accent" href="/functor-implications">functor implications</a>, each with
		a detailed proof. They form the basis of a powerful deduction system that deduces,
		for every structure, new properties from given ones. Of the {data.stats
			.total_proof_number} proofs of properties, special objects, and special morphisms
		in the database, {data.stats.total_automated_proof_number} have been automated ({data
			.stats.automated_proof_percentage}%).
	</p>
</section>

<section>
	<h2>Search</h2>

	<p>
		CatDat's <a class="accent" href="/category-search">search feature</a> makes it easy
		to find structures that satisfy specific properties while not satisfying others. For
		example, you can find ...
	</p>

	<ul class="with-margins">
		<li>
			<a href="/category-search/results?satisfied=abelian&unsatisfied=well-powered"
				>abelian categories that are not well-powered</a
			>
		</li>
		<li>
			<a
				href="/category-search/results?satisfied=finitely_cocomplete&unsatisfied=terminal_object~cocomplete"
				>finitely cocomplete categories that neither have a terminal object nor
				are cocomplete</a
			>
		</li>
		<li>
			<a
				href="/functor-search/results?satisfied=cocontinuous&unsatisfied=preserves_monomorphisms"
				>cocontinuous functors that do not preserve monomorphisms</a
			>
		</li>
		<li>
			<a
				href="/morphism-search/results?satisfied=regular_monomorphism&unsatisfied=split_monomorphism"
				>regular monomorphisms that do not split</a
			>
		</li>
	</ul>

	<p>
		Any combination of properties is possible. Inconsistent combinations are detected
		as well (<a
			href="/category-search/results?satisfied=groupoid~binary_products~inhabited&unsatisfied=trivial"
			>example</a
		>).
	</p>
</section>

<section>
	<h2>Compare structures</h2>

	<p>
		CatDat's
		<a class="accent" href="/category-comparison">comparison feature</a> allows you to compare
		multiple categories, functors, etc. to identify similarities and differences in their
		properties. For example, you can compare ...
	</p>

	<ul class="with-margins">
		<li>
			<a href="/category-comparison/CRing/Ring">rings with commutative rings</a>
		</li>
		<li>
			<a href="/category-comparison/FinSet/Set_c/Set">
				finite sets and countable sets with all sets
			</a>
		</li>
		<li>
			<a href="/category-comparison/NormVect/Ban">
				normed vector spaces with Banach spaces
			</a>
		</li>
		<li>
			<a href="/category-comparison/grAb/Ch(Ab)">
				graded abelian groups with cochain complexes
			</a>
		</li>
		<li>
			<a href="/functor-comparison/power_set_contravariant/power_set_covariant">
				the contravariant power set functor with the covariant power set functor
			</a>
		</li>
	</ul>
</section>

<section>
	<h2>Contribute to CatDat</h2>

	<p>
		CatDat is a <strong>community effort</strong>, developed in an
		<a class="accent" href="https://github.com/ScriptRaccoon/CatDat" target="_blank">
			open-source GitHub repository
		</a>.
	</p>

	<p>
		Whether you're a mathematician spotting missing data or a developer improving the
		interface, your contributions are welcome. A particularly useful way to help is to
		fill in
		<a href="/missing">missing information</a> in the database.
	</p>

	<p>
		See <a class="accent" href="/content/contribute">how to contribute</a> for more information.
	</p>
</section>

<style>
	.stats {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 1rem;
		margin-block: 2rem;
	}

	.example {
		white-space: nowrap;
	}
</style>
