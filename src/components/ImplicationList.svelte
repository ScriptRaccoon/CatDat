<script lang="ts">
	import { faInfoCircle } from '@fortawesome/free-solid-svg-icons'
	import Fa from 'svelte-fa'
	import type { ImplicationShort, StructureType } from '#lib/commons/types.ts'
	import ImplicationFormula from './ImplicationFormula.svelte'
	import { get_property_url } from '#shared/property.utils.ts'

	type Props = {
		implications: ImplicationShort[]
		highlighted_property?: string
		type: StructureType
		label?: string
	}

	let { implications, highlighted_property, type, label }: Props = $props()

	function has_associated_assumptions(implication: ImplicationShort) {
		return Object.values(implication.associated_assumptions).some((set) => set?.size)
	}

	/**
	 * A requirement has no page of its own; its definition is
	 * on the property page of its only assumption.
	 */
	function get_info_url(implication: ImplicationShort) {
		if (implication.is_requirement) {
			const [assumption] = implication.assumptions
			return get_property_url(assumption, type)
		}
		return `/${type}-implication/${implication.id}`
	}
</script>

{#if implications.length}
	<ul class="no-bullets with-margins" aria-label={label}>
		{#each implications as implication}
			<li>
				<div class="implication-container">
					<a
						href={get_info_url(implication)}
						class="outset-inline"
						aria-label="details"
					>
						<Fa icon={faInfoCircle} color="var(--secondary-text-color)" />
					</a>

					<ImplicationFormula
						{type}
						assumptions={implication.assumptions}
						conclusions={implication.conclusions}
						is_equivalence={implication.is_equivalence}
						has_associated_assumptions={has_associated_assumptions(
							implication
						)}
						{highlighted_property}
					/>
				</div>
			</li>
		{/each}
	</ul>
{:else}
	<p>&mdash;</p>
{/if}

<style>
	.implication-container {
		display: inline-flex;
		gap: 0.5rem;
	}
</style>
