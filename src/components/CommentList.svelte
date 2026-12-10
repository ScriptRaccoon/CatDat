<script lang="ts">
	import type { CommentObject } from '#lib/commons/types.ts'

	type Props = {
		comments: CommentObject[]
	}

	let { comments }: Props = $props()
</script>

{#if comments.length}
	<section>
		<h2 class="sticky-header">Comments</h2>

		<ul class="with-big-margins underline-formula-links">
			{#each comments as { id, comment } (id)}
				<li class="hint">{@html comment}</li>
			{/each}
		</ul>
	</section>
{/if}
