<script lang="ts">
	import StructureList from '#components/StructureList.svelte'
	import MetaData from '#components/MetaData.svelte'
	import SuggestionForm from '#components/SuggestionForm.svelte'
	import { get_property_url } from '#shared/property.utils.ts'
	import { get_operator_html } from '#lib/commons/operator.utils.ts'
	import { PLURALS } from '#shared/config.ts'
	import { STRUCTURE_TYPES } from '#shared/config.ts'
	import { capitalize, pluralize, remove_underscores } from '#shared/utils.ts'

	const { data } = $props()
</script>

<MetaData
	title="Missing data in CatDat"
	description="Missing properties, missing special morphisms, missing combinations, and more."
/>

<h1>Missing data</h1>

<p>
	This page lists some missing data in the database. Please help us fill in the gaps by
	<a href="/content/contribute">contributing</a> to this project.
</p>

{#each STRUCTURE_TYPES as type}
	{@const structures = data.structures_with_unknown_properties[type]}
	{@const total = data.unknown_totals[type]}
	<section>
		<h2 class:sticky-header={structures.length > 0}>
			{capitalize(PLURALS[type])} with unknown properties
		</h2>

		<p class="hint">
			{pluralize(structures.length, {
				one: `There is {count} ${remove_underscores(type)} with at least one unknown property.`,
				other: `There are {count} ${PLURALS[type]} with at least one unknown property.`
			})}

			{#if total > 0}
				In total, there are {total} unknown ({remove_underscores(type)}, property)
				pairs.
			{:else}
				🎉
			{/if}
		</p>

		<StructureList {structures} {type} />
	</section>
{/each}

<section>
	<h2
		class:sticky-header={data.categories_with_missing_universal_constructions.length >
			0}
	>
		Categories with undescribed universal constructions
	</h2>

	<p class="hint">
		{pluralize(data.categories_with_missing_universal_constructions.length, {
			one: 'There is {count} category with at least one universal construction (e.g. products) that exists, but is not described.',
			other: 'There are {count} categories with at least one universal construction (e.g. products) that exists, but is not described.'
		})}

		{#if data.categories_with_missing_universal_constructions.length === 0}
			🎉
		{/if}
	</p>

	<StructureList
		structures={data.categories_with_missing_universal_constructions}
		type="category"
	/>
</section>

<section>
	<h2 class:sticky-header={data.categories_with_missing_special_objects.length > 0}>
		Categories with unknown special objects
	</h2>

	<p class="hint">
		{pluralize(data.categories_with_missing_special_objects.length, {
			one: 'There is {count} category with at least one unknown kind of special object (e.g. projective objects).',
			other: 'There are {count} categories with at least one unknown kind of special object (e.g. projective objects).'
		})}
	</p>

	<StructureList
		structures={data.categories_with_missing_special_objects}
		type="category"
	/>
</section>

<section>
	<h2 class:sticky-header={data.categories_with_missing_morphisms.length > 0}>
		Categories with unknown special morphisms
	</h2>

	<p class="hint">
		{pluralize(data.categories_with_missing_morphisms.length, {
			one: 'There is {count} category with at least one unknown kind of special morphism (e.g. regular monomorphisms).',
			other: 'There are {count} categories with at least one unknown kind of special morphism (e.g. regular monomorphisms).'
		})}
	</p>

	<StructureList structures={data.categories_with_missing_morphisms} type="category" />
</section>

{#each STRUCTURE_TYPES as type}
	{@const pairs = data.indistinguishable_pairs[type]}

	{#if pairs.length > 0}
		<section>
			<h2 class="sticky-header">
				Indistinguishable {remove_underscores(type)} pairs
			</h2>

			<p class="hint">
				{pluralize(pairs.length, {
					one: 'There is {count} pair',
					other: 'There are {count} pairs'
				})}
				of {PLURALS[type]} that cannot be distinguished by the properties currently
				recorded in the database. This indicates that the data may be incomplete or
				that a distinguishing property may be missing.
			</p>

			<ul class="with-margins">
				{#each pairs as pair}
					<li>
						<a href="/{type}/{pair.id1}">
							{pair.name1}
						</a>
						{@html get_operator_html('indistinguishable')}
						<a href="/{type}/{pair.id2}">
							{pair.name2}
						</a>
					</li>
				{/each}
			</ul>
		</section>
	{/if}
{/each}

{#each STRUCTURE_TYPES as type}
	{@const combinations = data.missing_combinations[type]}

	<section>
		<h2 class:sticky-header={combinations.length > 0}>
			Missing {remove_underscores(type)} combinations
		</h2>

		{#if combinations.length}
			<p class="hint">
				Among the consistent {remove_underscores(type)} property combinations of the
				form p {@html get_operator_html('and')}
				{@html get_operator_html('not')}q, the following are not yet witnessed by
				a {remove_underscores(type)} in the database or its dual. If some of these combinations
				<i>are</i>
				inconsistent, this indicates that some
				<a href="/{type}-implications">implication</a> is missing. Combinations whose
				existence is undecidable in ZFC are not listed.
			</p>

			<details>
				<summary>
					Show all {combinations.length} combinations
				</summary>

				<ul class="combinations with-margins">
					{#each combinations as [p, q]}
						<li>
							<a href={get_property_url(p, type)} class="no-underline">
								{p}
							</a>
							{@html get_operator_html('and')}
							{@html get_operator_html('not')}<a
								href={get_property_url(q, type)}
								class="no-underline"
							>
								{q}
							</a>
						</li>
					{/each}
				</ul>
			</details>
		{:else}
			<p class="hint">
				Every consistent {remove_underscores(type)} property combination of the form
				p {@html get_operator_html('and')}
				{@html get_operator_html('not')}q is witnessed by a {remove_underscores(
					type
				)} in the database or its dual. 🎉
			</p>

			<p>&mdash;</p>
		{/if}
	</section>
{/each}

<SuggestionForm />

<style>
	.combinations {
		margin-top: 0.5rem;
	}
</style>
