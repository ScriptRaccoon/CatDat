<script lang="ts">
	import MetaData from '#components/MetaData.svelte'
	import StatsCard from '#components/StatsCard.svelte'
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
	<StatsCard
		number={data.stats.structure_number}
		title="Categorical structures"
		examples={data.examples.structures}
		nowrap
	/>

	<StatsCard
		number={data.stats.property_number}
		title="Properties"
		examples={data.examples.properties}
	/>

	<StatsCard
		number={data.stats.property_proof_number}
		title="Proofs of properties"
		examples={data.examples.proofs}
	/>

	<StatsCard
		number={data.stats.implication_number}
		title="Implications"
		examples={data.examples.implications}
	/>

	<StatsCard
		number={data.stats.classification_number}
		title="Classifications"
		examples={data.examples.classifications}
		nowrap
	/>

	<StatsCard
		number={data.stats.combination_number}
		title="Witnessed combinations"
		examples={data.examples.combinations}
	/>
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
		For each type, there is a collection of implications, such as
		<a class="accent" href="/category-implications">category implications</a>
		and
		<a class="accent" href="/functor-implications">functor implications</a>, each with
		a detailed proof. They form the basis of a powerful deduction system that deduces,
		for every structure, new properties from given ones. Of the
		{data.stats.total_proof_number}
		proofs of properties, special objects, and special morphisms in the database,
		{data.stats.total_automated_proof_number} have been automated ({data.stats
			.automated_proof_percentage}%).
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
</style>
