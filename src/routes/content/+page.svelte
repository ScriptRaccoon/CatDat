<script lang="ts">
	import MetaData from '#components/MetaData.svelte'
	import SearchFilter from '#components/SearchFilter.svelte'
	import { pluralize } from '#shared/utils.ts'
	import { create_search } from '#lib/client/search.ts'

	let { data } = $props()

	let query = $state('')

	function get_search_terms(page: { title: string }) {
		return { names: [page.title], keywords: [] }
	}

	let find_pages = $derived(create_search(data.pages, get_search_terms))

	let searched_pages = $derived(find_pages(query))
</script>

<MetaData
	title="Content pages"
	description="For long-form content and reusable lemmas, we use content pages."
/>

<h1>Content pages</h1>

<p class="hint">For long-form content and reusable lemmas, we use content pages.</p>

<SearchFilter bind:query />

<p class="hint">
	{pluralize(searched_pages.length, {
		one: 'Found {count} page',
		other: 'Found {count} pages'
	})}
</p>

<ul>
	{#each searched_pages as page}
		<li>
			<a href="/content/{page.id}">{page.title}</a>
		</li>
	{/each}
</ul>
