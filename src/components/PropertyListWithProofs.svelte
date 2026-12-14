<script lang="ts">
	import {
		get_claim,
		get_property_label,
		get_property_url
	} from '#shared/property.utils.ts'
	import { encode_url_ID } from '#shared/utils.ts'
	import type { PropertyAssignmentDisplay, StructureType } from '#lib/commons/types.ts'
	import TextWithProof from './TextWithProof.svelte'

	type Props = {
		properties: PropertyAssignmentDisplay[]
		type: StructureType
		label: string
		notation: string
		undecidable?: boolean
	}

	let { properties, type, label, notation, undecidable = false }: Props = $props()
</script>

{#if properties.length}
	<ul class="no-bullets with-margins" aria-label={label}>
		{#each properties as { id, relation, proof, is_deduced }}
			<li>
				<TextWithProof
					claim={get_claim(notation, relation, id, undecidable)}
					{proof}
					proof_key={encode_url_ID(id)}
					{is_deduced}
				>
					{relation}
					<a href={get_property_url(id, type)}>{get_property_label(id)}</a>
				</TextWithProof>
			</li>
		{/each}
	</ul>
{:else}
	<p>&mdash;</p>
{/if}
