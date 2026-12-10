<script lang="ts">
	import Fa from 'svelte-fa'
	import HelpMessage from './HelpMessage.svelte'
	import { faInfoCircle } from '@fortawesome/free-solid-svg-icons'
	import PropertyList from './PropertyList.svelte'
	import PropertyListWithProofs from './PropertyListWithProofs.svelte'
	import PropertyLookup from './PropertyLookup.svelte'
	import type {
		PropertyAssignmentDisplay,
		PropertyShort,
		StructureType
	} from '#lib/commons/types.ts'
	import { pluralize, remove_underscores } from '#shared/utils.ts'

	type Props = {
		type: StructureType
		notation: string
		parent_id: string | null
		satisfied_properties: PropertyAssignmentDisplay[]
		unsatisfied_properties: PropertyAssignmentDisplay[]
		undecidable_properties: PropertyAssignmentDisplay[]
		unknown_properties: PropertyShort[]
		property_keywords: Record<string, string[]>
	}

	let {
		type,
		notation,
		parent_id,
		satisfied_properties,
		unsatisfied_properties,
		undecidable_properties,
		unknown_properties,
		property_keywords
	}: Props = $props()

	let satisfied_assigned = $derived(satisfied_properties.filter((p) => !p.is_deduced))
	let satisfied_inherited = $derived(satisfied_properties.filter((p) => p.is_inherited))
	let satisfied_deduced = $derived(
		satisfied_properties.filter((p) => p.is_deduced && !p.is_inherited)
	)

	let unsatisfied_assigned = $derived(
		unsatisfied_properties.filter((p) => !p.is_deduced)
	)
	let unsatisfied_inherited = $derived(
		unsatisfied_properties.filter((p) => p.is_inherited)
	)
	let unsatisfied_deduced = $derived(
		unsatisfied_properties.filter((p) => p.is_deduced && !p.is_inherited)
	)

	let decided_properties = $derived([
		...satisfied_properties,
		...unsatisfied_properties
	])

	let total_count = $derived(
		decided_properties.length +
			unknown_properties.length +
			undecidable_properties.length
	)

	let deduced_count = $derived(decided_properties.filter((p) => p.is_deduced).length)
</script>

<HelpMessage id="proof-bubble">
	New here? Click any <Fa icon={faInfoCircle} />
	icon to view the proof for that property.
</HelpMessage>

<PropertyLookup
	{type}
	{notation}
	{satisfied_properties}
	{unsatisfied_properties}
	{undecidable_properties}
	{unknown_properties}
	keywords={property_keywords}
/>

<div class="two-columns">
	<section>
		<h2 class="sticky-header">Satisfied properties</h2>

		<p class="hint">Assigned properties ({satisfied_assigned.length})</p>
		<PropertyListWithProofs
			properties={satisfied_assigned}
			{type}
			{notation}
			label="Assigned properties"
		/>

		{#if parent_id}
			<p class="hint">Properties from parent ({satisfied_inherited.length})</p>
			<PropertyListWithProofs
				properties={satisfied_inherited}
				{type}
				{notation}
				label="Properties from parent"
			/>
		{/if}

		<p class="hint">Deduced properties ({satisfied_deduced.length})</p>
		<PropertyListWithProofs
			properties={satisfied_deduced}
			{type}
			{notation}
			label="Deduced properties"
		/>
	</section>

	<section>
		<h2 class="sticky-header">Unsatisfied properties</h2>

		<p class="hint">Assigned properties ({unsatisfied_assigned.length})</p>
		<PropertyListWithProofs
			properties={unsatisfied_assigned}
			{type}
			{notation}
			label="Assigned properties"
		/>

		{#if parent_id}
			<p class="hint">Properties from parent ({unsatisfied_inherited.length})</p>
			<PropertyListWithProofs
				properties={unsatisfied_inherited}
				{type}
				{notation}
				label="Properties from parent"
			/>
		{/if}

		<p class="hint">Deduced properties ({unsatisfied_deduced.length})*</p>
		<PropertyListWithProofs
			properties={unsatisfied_deduced}
			{type}
			{notation}
			label="Deduced properties"
		/>

		<p class="hint">*This also uses the deduced satisfied properties.</p>
	</section>
</div>

<section>
	<h2 class="sticky-header">Unknown properties</h2>

	<p class="hint">
		{#if decided_properties.length === total_count}
			All {total_count}
		{:else}
			{decided_properties.length} of the {total_count}
		{/if}
		{remove_underscores(type)} properties are decided,
		{deduced_count} of them by deduction.

		{#if unknown_properties.length > 0}
			{pluralize(unknown_properties.length, {
				one: 'For {count} property, the database has no information on whether it is satisfied.',
				other: 'For {count} properties, the database has no information on whether they are satisfied.'
			})}

			Please help us fill in the gaps by
			<a href="/content/contribute">contributing</a> to this project.
		{/if}
	</p>

	<PropertyList properties={unknown_properties} {type} label="Unknown properties" />
</section>

{#if undecidable_properties.length > 0}
	<section>
		<h2 class="sticky-header">Undecidable properties</h2>

		{#if undecidable_properties.length > 0}
			<p class="hint">
				{pluralize(undecidable_properties.length, {
					one: 'There is {count} property for which it cannot be decided whether it is satisfied.',
					other: 'There are {count} properties for which it cannot be decided whether they are satisfied.'
				})}
			</p>
		{/if}

		<PropertyListWithProofs
			properties={undecidable_properties}
			{type}
			{notation}
			label="Undecidable properties"
			undecidable={true}
		/>
	</section>
{/if}

<style>
	@media (width >= 720px) {
		.two-columns {
			display: grid;
			grid-template-columns: 1fr 1fr;
			gap: 0.5rem;
		}
	}
</style>
