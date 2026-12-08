<script lang="ts">
	import { goto } from '$app/navigation'
	import Selection from '#components/Selection.svelte'
	import { encode_property_ID } from '#shared/property.utils.ts'
	import MetaData from '#components/MetaData.svelte'
	import { SEARCH_SEPARATOR } from '#lib/commons/search.config.ts'
	import { navigating } from '$app/state'
	import { browser } from '$app/env'
	import type { SelectionItem, StructureType } from '#lib/commons/types.ts'
	import { PLURALS } from '#shared/config.ts'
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

	function is_property_id(id: string) {
		return property_items.some((item) => item.id === id)
	}

	function preload_search_config() {
		if (!browser) return

		const saved_search_txt = window.sessionStorage.getItem(`${type}-search`)
		if (!saved_search_txt) return

		try {
			const saved_search = JSON.parse(saved_search_txt) as {
				satisfied_properties: string[]
				unsatisfied_properties: string[]
			}
			satisfied_properties =
				saved_search.satisfied_properties.filter(is_property_id)
			unsatisfied_properties =
				saved_search.unsatisfied_properties.filter(is_property_id)
		} catch (_) {}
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

	function reset() {
		if (browser) window.sessionStorage.removeItem(`${type}-search`)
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
		type="button"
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

	<button class="button" onclick={reset} disabled={is_searching}>Reset</button>
</menu>

<style>
	menu {
		display: flex;
		gap: 1rem;
	}
</style>
