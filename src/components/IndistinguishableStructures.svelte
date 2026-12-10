<script lang="ts">
	import type { StructureShort, StructureType } from '#lib/commons/types.ts'
	import { PLURALS } from '#shared/config.ts'
	import StructureList from './StructureList.svelte'

	type Props = {
		type: StructureType
		structures: StructureShort[]
		name: string
	}

	let { type, structures, name }: Props = $props()
</script>

{#if structures.length}
	<section>
		<h2 class="sticky-header">Indistinguishable {PLURALS[type]}</h2>

		<p class="hint">
			These {PLURALS[type]} in the database currently have exactly the same properties
			as the {name}. This indicates that the data may be incomplete or that a
			distinguishing property may be missing from the database.
		</p>

		<StructureList {structures} {type} label="Indistinguishable {PLURALS[type]}" />
	</section>
{/if}
