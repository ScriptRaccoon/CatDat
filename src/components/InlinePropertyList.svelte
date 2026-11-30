<script lang="ts">
	import type { StructureType } from '#lib/commons/types.ts'
	import { get_property_url } from '#shared/property.utils.ts'

	type Props = {
		properties: string[]
		type: StructureType
	}

	let { properties, type }: Props = $props()
</script>

<span>
	{#each properties as property, i}
		<a href={get_property_url(property, type)}>
			{property}
		</a>{#if i < properties.length - 1}
			,&nbsp;
		{/if}
	{/each}
</span>
