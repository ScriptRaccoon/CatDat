<script lang="ts">
	import HelpMessage from '#components/HelpMessage.svelte'
	import ImplicationList from '#components/ImplicationList.svelte'
	import MetaData from '#components/MetaData.svelte'
	import SearchFilter from '#components/SearchFilter.svelte'
	import SuggestionForm from '#components/SuggestionForm.svelte'
	import { capitalize, pluralize, remove_underscores } from '#shared/utils.ts'
	import { create_search } from '#lib/client/search.ts'
	import type { ImplicationDisplay, StructureType } from '#lib/commons/types.ts'
	import { faInfoCircle } from '@fortawesome/free-solid-svg-icons'
	import type { Snippet } from 'svelte'
	import Fa from 'svelte-fa'

	type Props = {
		implications: ImplicationDisplay[]
		undecidable_implications: ImplicationDisplay[]
		type: StructureType
		keywords: Record<string, string[]>
		hints: Snippet
	}

	let { implications, undecidable_implications, type, keywords, hints }: Props =
		$props()

	let show_deduced_implications = $state(false)

	function toggle() {
		show_deduced_implications = !show_deduced_implications
	}

	let displayed_implications = $derived(
		show_deduced_implications
			? implications
			: implications.filter((implication) => !implication.is_deduced)
	)

	let query = $state('')

	function get_search_terms(implication: ImplicationDisplay) {
		const ids = [...implication.assumptions, ...implication.conclusions]
		const associated_ids = Object.values(implication.associated_assumptions).flatMap(
			(ids) => [...(ids ?? [])]
		)
		return {
			names: [...ids, ...associated_ids],
			keywords: ids.flatMap((id) => keywords[id] ?? [])
		}
	}

	let find_implications = $derived(
		create_search(displayed_implications, get_search_terms)
	)

	let find_undecidable_implications = $derived(
		create_search(undecidable_implications, get_search_terms)
	)

	let filtered_implications = $derived(find_implications(query))

	let filtered_undecidable_implications = $derived(find_undecidable_implications(query))

	let deduced_implications_count = $derived(
		implications.filter((implication) => implication.is_deduced).length
	)

	let deduced_note = $derived(
		query || show_deduced_implications
			? ''
			: `plus ${deduced_implications_count} deduced, `
	)

	let toggle_label = $derived(
		show_deduced_implications
			? 'Hide deduced implications'
			: 'Show deduced implications'
	)

	let toggle_text = $derived(
		show_deduced_implications ? 'hide deduced' : query ? 'show deduced' : 'show them'
	)
</script>

<MetaData title="{capitalize(remove_underscores(type))} implications" />

<h1>{capitalize(remove_underscores(type))} implications</h1>

<details>
	<summary class="hint">How are implications used?</summary>
	{@render hints()}
</details>

<SearchFilter bind:query />

<p class="hint">
	{pluralize(filtered_implications.length, {
		one: 'Found {count} implication',
		other: 'Found {count} implications'
	})}
	({deduced_note}<button class="toggle-btn" onclick={toggle} aria-label={toggle_label}
		>{toggle_text}</button
	>)
</p>

<HelpMessage id="implication-link">
	New here? Click any <Fa icon={faInfoCircle} /> icon to view the proof for that implication.
</HelpMessage>

<ImplicationList implications={filtered_implications} {type} label="Implications" />

{#if filtered_undecidable_implications.length}
	<section>
		<h2 class="sticky-header">Undecidable implications</h2>

		<p class="hint">
			It is undecidable in ZFC whether these implications hold. They are not used
			for deductions.
		</p>

		<ImplicationList
			implications={filtered_undecidable_implications}
			{type}
			label="Undecidable implications"
		/>
	</section>
{/if}

<SuggestionForm />

<style>
	.toggle-btn {
		text-decoration: underline;
	}
</style>
