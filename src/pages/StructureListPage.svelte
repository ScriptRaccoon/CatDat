<script lang="ts">
	import MetaData from '#components/MetaData.svelte'
	import SearchFilter from '#components/SearchFilter.svelte'
	import SuggestionForm from '#components/SuggestionForm.svelte'
	import { pluralize, remove_underscores } from '#shared/utils.ts'
	import { create_search } from '#lib/client/search.ts'
	import StructureList from '#components/StructureList.svelte'
	import type { StructureShort, StructureType } from '#lib/commons/types.ts'
	import { PLURALS } from '#shared/config.ts'
	import TagList from '#components/TagList.svelte'
	import Fa from 'svelte-fa'
	import { faInfoCircle } from '@fortawesome/free-solid-svg-icons'

	type Props = {
		type: StructureType
		structures: StructureShort[]
		tags: string[]
		keywords: Record<string, string[]>
	}

	let { type, structures, tags, keywords }: Props = $props()

	let query = $state('')

	function get_search_terms(structure: StructureShort) {
		return { names: [structure.name], keywords: keywords[structure.id] ?? [] }
	}

	let find_structures = $derived(create_search(structures, get_search_terms))

	let searched_structures = $derived(find_structures(query))
</script>

<MetaData title="List of {PLURALS[type]}" />

<section>
	<h1>List of {PLURALS[type]}</h1>

	{#if type === 'morphism' || type === 'symmetric_monoidal_category'}
		<!-- TODO: remove this later -->
		<p>
			<Fa icon={faInfoCircle} />
			Support for {PLURALS[type]} is still in its early stages. More {PLURALS[type]} will
			be added soon.
		</p>
	{/if}

	<SearchFilter bind:query />

	<p class="hint">
		{pluralize(searched_structures.length, {
			one: `Found {count} ${remove_underscores(type)}`,
			other: `Found {count} ${PLURALS[type]}`
		})}
	</p>

	<StructureList structures={searched_structures} {type} label={PLURALS[type]} />
</section>

<section>
	<h2>Tags</h2>

	<TagList {tags} {type} sort="structure" />
</section>

<SuggestionForm />

<style>
	section + section {
		margin-top: 2rem;
	}
</style>
