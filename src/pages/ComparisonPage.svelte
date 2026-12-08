<script lang="ts">
	import { goto } from '$app/navigation'
	import { navigating } from '$app/state'
	import MetaData from '#components/MetaData.svelte'
	import Selection from '#components/Selection.svelte'
	import { MAX_STRUCTURES_COMPARE } from '#lib/commons/compare.config.ts'
	import { get_saved_selection, save_selection } from '#lib/client/saved-selections.ts'
	import { PLURALS } from '#shared/config.ts'
	import type { SelectionItem, StructureType } from '#lib/commons/types.ts'

	type Props = {
		type: StructureType
		structure_items: SelectionItem[]
		keywords: Record<string, string[]>
	}

	let { type, structure_items, keywords }: Props = $props()

	// svelte-ignore state_referenced_locally
	let compared_structure_ids: string[] = $state(
		get_saved_selection('comparison', type, structure_items)
	)

	$effect(() => {
		save_selection('comparison', type, compared_structure_ids)
	})

	let is_valid_comparison = $derived(
		compared_structure_ids.length > 0 &&
			compared_structure_ids.length <= MAX_STRUCTURES_COMPARE
	)

	function compare_structures() {
		if (!is_valid_comparison) return
		const path = compared_structure_ids.join('/')
		goto(`/${type}-comparison/${path}`)
	}

	function reset() {
		compared_structure_ids = []
	}

	let is_comparing = $derived(
		navigating.to?.route.id?.startsWith(`/${type}-comparison`)
	)
</script>

<MetaData
	title="Compare {PLURALS[type]}"
	description="Compare {PLURALS[type]} based on their properties"
/>

<h1>Compare {PLURALS[type]}</h1>

<p class="hint">
	Select up to {MAX_STRUCTURES_COMPARE}
	{PLURALS[type]} to compare their properties with each other.
	{#if compared_structure_ids.length === MAX_STRUCTURES_COMPARE}
		The maximum is reached.
	{/if}
</p>

<Selection
	allowed_items={structure_items}
	{keywords}
	section_label="selected {PLURALS[type]}"
	item_label={type}
	bind:selected_ids={compared_structure_ids}
	max={MAX_STRUCTURES_COMPARE}
	has_shortcut={true}
/>

<menu>
	<button
		class="button"
		onclick={compare_structures}
		disabled={!is_valid_comparison || is_comparing}
	>
		{#if is_comparing}
			Comparing...
		{:else}
			Compare
		{/if}
	</button>

	<button
		class="button"
		onclick={reset}
		disabled={is_comparing || compared_structure_ids.length === 0}
	>
		Reset
	</button>
</menu>

<style>
	menu {
		display: flex;
		gap: 1rem;
	}
</style>
