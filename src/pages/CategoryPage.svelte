<script lang="ts">
	import TextWithProof from '#components/TextWithProof.svelte'
	import type { StructureDetails, CategorySpecificDisplay } from '#lib/commons/types.ts'
	import StructurePage from '#pages/StructurePage.svelte'
	import { get_special_morphism_plural } from '#shared/property.utils.ts'
	import { capitalize, encode_url_ID } from '#shared/utils.ts'
	import { faQuestion } from '@fortawesome/free-solid-svg-icons'
	import Fa from 'svelte-fa'

	type Props = StructureDetails & CategorySpecificDisplay

	let data: Props = $props()
</script>

<StructurePage {...data}>
	{#snippet definition()}
		<strong>Objects</strong>
		<span class="underline-formula-links"> {@html data.objects}</span>

		<strong>Morphisms</strong>
		<span class="underline-formula-links">{@html data.morphisms}</span>
	{/snippet}

	{#snippet specials()}
		<section>
			<h2 class="sticky-header">Universal constructions</h2>

			{#if data.universal_constructions.length}
				<ul class="with-medium-margins no-bullets underline-formula-links">
					{#each data.universal_constructions as construction}
						<li>
							<strong>{construction.kind}</strong>:
							{#if construction.description}
								{@html construction.description}
							{:else}
								<Fa icon={faQuestion} scale={0.825} />
							{/if}
						</li>
					{/each}
				</ul>
			{:else}
				<p>&mdash;</p>
			{/if}
		</section>

		<section>
			<h2 class="sticky-header">Special objects</h2>

			<ul class="with-margins no-bullets underline-formula-links">
				{#each data.special_objects as object}
					<li>
						{#if object.proof}
							<TextWithProof
								claim="{capitalize(object.kind)} in {data.structure
									.notation_with_condition}"
								proof={object.proof}
								proof_key={encode_url_ID(object.kind)}
								is_deduced={object.is_deduced}
							>
								<strong>{object.kind}</strong>: {@html object.description}
							</TextWithProof>
						{:else}
							<strong>{object.kind}</strong>:
							<Fa icon={faQuestion} scale={0.825} />
						{/if}
					</li>
				{/each}
			</ul>
		</section>

		<section>
			<h2 class="sticky-header">Special morphisms</h2>

			<ul class="with-margins no-bullets underline-formula-links">
				{#each data.special_morphisms as morphism}
					<li>
						{#if morphism.proof}
							<TextWithProof
								claim="{capitalize(
									get_special_morphism_plural(morphism.kind)
								)} in {data.structure.notation_with_condition}"
								proof={morphism.proof}
								proof_key={encode_url_ID(morphism.kind)}
								is_deduced={morphism.is_deduced}
							>
								<strong
									>{get_special_morphism_plural(morphism.kind)}</strong
								>:
								{@html morphism.description}
							</TextWithProof>
						{:else}
							<strong>{get_special_morphism_plural(morphism.kind)}</strong>:
							<Fa icon={faQuestion} scale={0.825} />
						{/if}
					</li>
				{/each}
			</ul>
		</section>
	{/snippet}
</StructurePage>
