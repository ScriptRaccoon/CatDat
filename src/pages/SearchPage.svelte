<script lang="ts">
	import { goto } from '$app/navigation'
	import Selection from '#components/Selection.svelte'
	import { encode_property_ID } from '#shared/property.utils.ts'
	import MetaData from '#components/MetaData.svelte'
	import { SEARCH_SEPARATOR } from '#lib/commons/search.config.ts'
	import { navigating } from '$app/state'
	import type { SelectionItem, StructureType } from '#lib/commons/types.ts'
	import { PLURALS } from '#shared/config.ts'
	import { get_saved_selection, save_selection } from '#lib/client/saved-selections.ts'
	import type { Snippet } from 'svelte'

	type Props = {
		property_items: SelectionItem[]
		keywords: Record<string, string[]>
		type: StructureType
		children: Snippet
	}

	let { property_items, keywords, type, children }: Props = $props()

	let satisfied_properties: string[] = $state([])
	let unsatisfied_properties: string[] = $state([])

	let is_valid_search = $derived(
		satisfied_properties.length > 0 || unsatisfied_properties.length > 0
	)

	$effect(() => {
		preload_search_config()
	})

	function preload_search_config() {
		satisfied_properties = get_saved_selection(
			'satisfied-properties-search',
			type,
			property_items
		)
		unsatisfied_properties = get_saved_selection(
			'unsatisfied-properties-search',
			type,
			property_items
		)
	}

	function request_search_results() {
		if (!is_valid_search) return

		const satisfied_query = satisfied_properties
			.map(encode_property_ID)
			.join(SEARCH_SEPARATOR)

		const unsatisfied_query = unsatisfied_properties
			.map(encode_property_ID)
			.join(SEARCH_SEPARATOR)

		const url = new URL(`/${type}-search/results`, window.location.origin)

		if (satisfied_query) url.searchParams.set('satisfied', satisfied_query)
		if (unsatisfied_query) url.searchParams.set('unsatisfied', unsatisfied_query)

		goto(url)
	}

	function swap() {
		const previous_satisfied_properties = satisfied_properties
		satisfied_properties = unsatisfied_properties
		unsatisfied_properties = previous_satisfied_properties
	}

	function reset() {
		save_selection('satisfied-properties-search', type, [])
		save_selection('unsatisfied-properties-search', type, [])
		satisfied_properties = []
		unsatisfied_properties = []
	}

	// only [type] works here, not ${type}
	let is_searching = $derived(navigating.to?.route.id === `/[type]-search/results`)
</script>

<MetaData
	title="Property combo search"
	description="Search for {PLURALS[
		type
	]} that satisfy a specific set of properties while simultaneously not satisfying another set of properties."
/>

<h1>Property combo search</h1>

<p class="hint">
	{@render children()}
</p>

<Selection
	bind:selected_ids={satisfied_properties}
	allowed_items={property_items}
	{keywords}
	section_label="Satisfied properties"
	item_label="Satisfied property"
	has_shortcut={true}
>
	<p>Looking for {PLURALS[type]} with these properties:</p>
</Selection>

<Selection
	bind:selected_ids={unsatisfied_properties}
	allowed_items={property_items}
	{keywords}
	section_label="Unsatisfied properties"
	item_label="Unsatisfied property"
>
	<p>... and <i>not</i> with these properties:</p>
</Selection>

<menu>
	<button
		class="button"
		onclick={request_search_results}
		disabled={is_searching || !is_valid_search}
	>
		{#if is_searching}
			Searching...
		{:else}
			Search
		{/if}
	</button>

	<button class="button" onclick={swap} disabled={is_searching || !is_valid_search}>
		Swap
	</button>

	<button class="button" onclick={reset} disabled={is_searching || !is_valid_search}>
		Reset
	</button>
</menu>

<style>
	menu {
		display: flex;
		gap: 1rem;
	}
</style>
