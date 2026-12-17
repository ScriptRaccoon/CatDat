<script lang="ts">
	import CommentList from '#components/CommentList.svelte'
	import MetaData from '#components/MetaData.svelte'
	import PropertyAssignmentList from '#components/PropertyAssignmentList.svelte'
	import SuggestionForm from '#components/SuggestionForm.svelte'
	import TagList from '#components/TagList.svelte'
	import IndistinguishableStructures from '#components/IndistinguishableStructures.svelte'
	import StructuresBasedOn from '#components/StructuresBasedOn.svelte'
	import type { StructureDetails } from '#lib/commons/types.ts'
	import type { Snippet } from 'svelte'
	import { capitalize, remove_underscores } from '#shared/utils.ts'

	type Props = StructureDetails & {
		definition?: Snippet
		specials?: Snippet
	}

	let {
		type,
		structure,
		associated_structures,
		related_structures,
		structures_based_on,
		children,
		tags,
		satisfied_properties,
		unsatisfied_properties,
		unknown_properties,
		undecidable_properties,
		property_keywords,
		indistinguishable_structures,
		comments,
		definition,
		specials
	}: Props = $props()
</script>

<MetaData
	title={structure.name}
	description="Discover the properties of this {remove_underscores(type)}"
/>

<h1>{structure.name}</h1>

<TagList {tags} {type} sort="structure" />

<section aria-label="main info" class="information-table">
	<strong>Notation</strong>
	<span>
		{@html structure.notation}
		{#if structure.alternative_notation}
			or {@html structure.alternative_notation}
		{/if}
	</span>

	{@render definition?.()}

	{#each associated_structures as a}
		<strong>{capitalize(remove_underscores(a.label))}</strong>
		<span><a href="/{a.type}/{a.id}">{a.name}</a></span>
	{/each}

	{#if structure.parent_structure_id}
		<strong>Parent</strong>
		<span>
			<a
				href="/{type}/{structure.parent_structure_id}"
				class="no-underline"
				aria-label={structure.parent_name}
			>
				{@html structure.parent_notation}
			</a>
		</span>
	{/if}

	{#if children.length}
		<strong>Children</strong>
		<span>
			{#each children as { id, name, notation }, i}
				<a href="/{type}/{id}" aria-label={name} class="no-underline">
					{@html notation}
				</a>{#if i < children.length - 1}
					,&nbsp;
				{/if}
			{/each}
		</span>
	{/if}

	{#if related_structures.length}
		<strong>Related</strong>
		<span>
			{#each related_structures as { id, name, notation }, i}
				<a href="/{type}/{id}" aria-label={name} class="no-underline">
					{@html notation}
				</a>{#if i < related_structures.length - 1}
					,&nbsp;
				{/if}
			{/each}
		</span>
	{/if}

	{#if structure.nlab_link}
		<strong>External</strong>
		<span>
			<a href={structure.nlab_link} target="_blank">nLab link</a>
		</span>
	{/if}

	{#if structure.dual_structure_id}
		<strong>Dual</strong>
		<span>
			<a
				href="/{type}/{structure.dual_structure_id}"
				class="no-underline"
				aria-label={structure.dual_structure_name}
			>
				{@html structure.dual_structure_notation}
			</a>
		</span>
	{/if}
</section>

<div class="description underline-formula-links">{@html structure.description}</div>

<PropertyAssignmentList
	{type}
	notation={structure.notation_with_condition}
	parent_id={structure.parent_structure_id}
	{satisfied_properties}
	{unsatisfied_properties}
	{unknown_properties}
	{undecidable_properties}
	{property_keywords}
/>

{@render specials?.()}

<IndistinguishableStructures
	{type}
	structures={indistinguishable_structures}
	name={structure.name}
/>

<CommentList {comments} />

<StructuresBasedOn {structures_based_on} structure_name={structure.name} />

<SuggestionForm />

<style>
	.description {
		margin-block: 1rem 2rem;
	}

	.information-table {
		margin-top: 1.5rem;
	}
</style>
