<script lang="ts">
	import MetaData from '#components/MetaData.svelte'
	import SearchFilter from '#components/SearchFilter.svelte'
	import SuggestionForm from '#components/SuggestionForm.svelte'
	import TagList from '#components/TagList.svelte'
	import { pluralize } from '#shared/utils.ts'
	import { create_search } from '#lib/client/search.ts'
	import { get_property_label, get_property_url } from '#shared/property.utils.ts'
	import { PLURALS } from '#shared/config.ts'
	import type { GroupedPropertyShort, StructureType } from '#lib/commons/types.ts'

	let query = $state('')

	type Props = {
		type: StructureType
		grouped_properties: GroupedPropertyShort[]
		total: number
		grouped_total: number
		tags: string[]
		keywords: Record<string, string[]>
	}

	let { type, grouped_properties, total, grouped_total, tags, keywords }: Props =
		$props()

	function get_search_terms({ id, dual_property_id }: GroupedPropertyShort) {
		const ids =
			dual_property_id && dual_property_id !== id ? [id, dual_property_id] : [id]
		return {
			names: ids,
			keywords: ids.flatMap((property_id) => keywords[property_id] ?? [])
		}
	}

	let find_properties = $derived(create_search(grouped_properties, get_search_terms))

	let searched_properties = $derived(find_properties(query))
</script>

<MetaData title="Properties of {PLURALS[type]}" />

<h1>Properties of {PLURALS[type]}</h1>

<SearchFilter bind:query />

<p class="hint">
	{#if !query}
		Found {total} properties ({grouped_total} grouped)
	{:else}
		{pluralize(searched_properties.length, {
			one: 'Found {count} group',
			other: 'Found {count} groups'
		})}
	{/if}
</p>

<ul class="with-margins" aria-label="properties">
	{#each searched_properties as { id, relation, dual_property_id }}
		<li>
			{relation}
			<a href={get_property_url(id, type)}>
				{get_property_label(id)}
			</a>
			{#if dual_property_id && id !== dual_property_id}
				/ <a href={get_property_url(dual_property_id, type)}>
					{get_property_label(dual_property_id)}
				</a>
			{/if}
		</li>
	{/each}
</ul>

{#if tags.length > 0}
	<section class="tag-section">
		<h2>Tags</h2>

		<TagList {tags} {type} sort="property" />
	</section>
{/if}

<SuggestionForm />

<style>
	.tag-section {
		margin-top: 2rem;
	}
</style>
