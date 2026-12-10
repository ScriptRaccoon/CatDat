<script lang="ts" module>
	import { goto } from '$app/navigation'

	type PopupState = {
		id: string
		open: boolean
		claim: string
		text: string
		is_deduced: boolean
		expanded: boolean
	}

	export const popup_state = $state<PopupState>({
		id: '',
		open: false,
		claim: '',
		text: '',
		is_deduced: false,
		expanded: false
	})

	export function show_popup(data: Omit<PopupState, 'open'>) {
		popup_state.open = true
		popup_state.id = data.id
		popup_state.claim = data.claim
		popup_state.text = data.text
		popup_state.is_deduced = data.is_deduced
		popup_state.expanded = data.expanded
	}

	export function close_popup() {
		popup_state.open = false
		popup_state.id = ''
		back_stack.length = 0
		set_url_params({ key: null, expanded: false })
	}

	/**
	 * Proofs that were left by clicking a link to another proof, with the
	 * scroll positions of the popup and the page, so that the user can go
	 * back to them. Proof links do not reset the page, so SvelteKit does not
	 * restore the scroll position of the page when going back.
	 */
	type BackStackEntry = {
		href: string
		popup_scroll_top: number
		page_scroll_top: number
	}

	const back_stack = $state<BackStackEntry[]>([])

	/**
	 * Proofs on structure pages are reflected in the URL by the query
	 * parameter "proof", and an expanded popup by "expanded=true". The
	 * pages are prerendered, so the parameters are read and written only
	 * on the client.
	 */
	type RegisteredProof = {
		id: string
		claim: string
		proof: string
		is_deduced: boolean
		element: HTMLElement
	}

	const registered_proofs = new Map<string, RegisteredProof>()

	export function register_proof(key: string, registered_proof: RegisteredProof) {
		registered_proofs.set(key, registered_proof)
	}

	/**
	 * Only removes the registration of the given component, since during a
	 * navigation the next page may register the same key before the
	 * components of the previous page are destroyed.
	 */
	export function unregister_proof(key: string, id: string) {
		if (registered_proofs.get(key)?.id === id) {
			registered_proofs.delete(key)
		}
	}

	export function open_proof(key: string) {
		const registered_proof = registered_proofs.get(key)
		if (!registered_proof) return
		back_stack.length = 0
		show_popup({
			id: registered_proof.id,
			claim: registered_proof.claim,
			text: registered_proof.proof,
			is_deduced: registered_proof.is_deduced,
			expanded: false
		})
		set_url_params({ key, expanded: false })
	}

	function set_url_params({
		key,
		expanded
	}: {
		key: string | null
		expanded: boolean
	}) {
		const url = new URL(location.href)

		if (key) url.searchParams.set('proof', key)
		else url.searchParams.delete('proof')

		if (key && expanded) url.searchParams.set('expanded', 'true')
		else url.searchParams.delete('expanded')

		if (url.href === location.href) return
		goto(url, { replace: true, reset: false })
	}
</script>

<script lang="ts">
	import { afterNavigate, beforeNavigate } from '$app/navigation'
	import {
		faArrowLeft,
		faCompress,
		faExpand,
		faXmark
	} from '@fortawesome/free-solid-svg-icons'
	import Fa from 'svelte-fa'
	import { tick } from 'svelte'

	let popup = $state<HTMLElement | null>(null)

	beforeNavigate(({ from, to, type }) => {
		if (!popup || !from || !to || type !== 'link') return

		const between_proofs =
			popup_state.open &&
			from.url.searchParams.has('proof') &&
			to.url.searchParams.has('proof')

		if (between_proofs) {
			back_stack.push({
				href: from.url.href,
				popup_scroll_top: popup.scrollTop,
				page_scroll_top: window.scrollY
			})
		}
	})

	afterNavigate(async ({ from, to, type }) => {
		const key = to?.url.searchParams.get('proof')
		const registered_proof = key ? registered_proofs.get(key) : undefined

		if (!to || !key || !registered_proof) {
			close_popup()
			return
		}

		// the URL update by open_proof, which has already opened the proof
		const already_open = popup_state.open && popup_state.id === registered_proof.id
		if (type === 'goto' && already_open) return

		let popup_scroll_top = 0
		let page_scroll_top: number | null = null

		if (type === 'popstate') {
			const index = back_stack.findLastIndex((entry) => entry.href === to.url.href)
			if (index >= 0) {
				popup_scroll_top = back_stack[index].popup_scroll_top
				page_scroll_top = back_stack[index].page_scroll_top
			}
			back_stack.length = Math.max(index, 0)
		} else if (type !== 'link') {
			back_stack.length = 0
		}

		// following a link from an expanded proof keeps the popup expanded
		const expanded =
			to.url.searchParams.get('expanded') === 'true' ||
			(type === 'link' && popup_state.open && popup_state.expanded)

		show_popup({
			id: registered_proof.id,
			claim: registered_proof.claim,
			text: registered_proof.proof,
			is_deduced: registered_proof.is_deduced,
			expanded
		})

		set_url_params({ key, expanded })

		const same_page = from?.url.pathname === to.url.pathname

		if (page_scroll_top !== null) {
			window.scrollTo({
				top: page_scroll_top,
				behavior: same_page ? 'smooth' : 'instant'
			})
		} else if (type !== 'popstate') {
			// on other popstate navigations, SvelteKit restores the scroll position
			registered_proof.element.scrollIntoView({
				block: 'start',
				behavior: same_page ? 'smooth' : 'instant'
			})
		}

		await tick()

		if (popup) popup.scrollTop = popup_scroll_top
	})

	function go_back() {
		history.back()
	}

	function handle_keydown(e: KeyboardEvent) {
		if (popup_state.open && e.key === 'Escape') {
			close_popup()
		}
	}

	function handle_click(e: MouseEvent) {
		const clicked_inside = popup?.contains(e.target as HTMLElement)
		if (popup_state.open && !clicked_inside) {
			close_popup()
		}
	}

	function toggle_expanded() {
		popup_state.expanded = !popup_state.expanded
		const key = new URL(location.href).searchParams.get('proof')
		set_url_params({ key, expanded: popup_state.expanded })
	}
</script>

<svelte:document onkeydown={handle_keydown}></svelte:document>
<svelte:window onclick={handle_click} />

<!--
In theory, it is better to use a <dialog> here, but Safari makes many
problems, Firefox does not display the native animation, and there is
an issue when clicking two proofs in a row. So it's a <div> then.
-->
<div
	class="popup"
	class:open={popup_state.open}
	class:expanded={popup_state.expanded}
	role="region"
	aria-labelledby="popup-claim"
	bind:this={popup}
>
	<div class="content underline-formula-links">
		<header>
			{#if back_stack.length}
				<button
					class="back"
					onclick={go_back}
					aria-label="back to previous proof"
				>
					<Fa icon={faArrowLeft} />
				</button>
			{/if}

			<strong class="claim" id="popup-claim">{@html popup_state.claim}</strong>

			<button
				onclick={toggle_expanded}
				aria-label={popup_state.expanded ? 'collapse' : 'expand'}
			>
				<Fa icon={popup_state.expanded ? faCompress : faExpand} />
			</button>

			<button onclick={close_popup} aria-label="close popup">
				<Fa icon={faXmark} />
			</button>
		</header>

		<strong>Proof{popup_state.is_deduced ? ' (generated)' : ''}.</strong>
		{@html popup_state.text}
	</div>
</div>

<style>
	.popup {
		--resize-duration: 0s;
		position: fixed;
		z-index: 5;
		bottom: 0;
		left: 0;
		right: 0;
		max-height: 50dvh;
		overflow-y: scroll;
		background-color: var(--bg-color);
		border-top: 2px solid var(--secondary-outline-color);
		color: var(--text-color);
		padding-inline: 1rem;
		padding-block: 0 1.5rem;
		box-shadow: 0 0 3rem var(--bg-color);

		opacity: 0;
		visibility: hidden;
		transform: translateY(1.5rem);
		pointer-events: none;

		/* the transitions with 0s keep the size and border until the popup is faded out */
		transition:
			opacity 140ms linear,
			transform 140ms ease-out,
			visibility 0s linear 140ms,
			height 0s linear 140ms,
			max-height 0s linear 140ms,
			border-top-color 0s linear 140ms;
	}

	/* expanding and collapsing is animated only if height: auto can be animated */
	@supports (interpolate-size: allow-keywords) {
		.popup {
			--resize-duration: 200ms;
			interpolate-size: allow-keywords;
		}
	}

	.popup.open {
		visibility: visible;
		opacity: 1;
		transform: translateY(0);
		pointer-events: initial;

		transition:
			opacity 140ms linear,
			transform 140ms ease-out,
			visibility 0s,
			height var(--resize-duration) ease-out,
			max-height var(--resize-duration) ease-out,
			border-top-color var(--resize-duration) ease-out;
	}

	.popup.open.expanded {
		height: 100dvh;
		max-height: 100dvh;
		border-top-color: transparent;
	}

	.popup .content {
		max-width: 800px;
		margin: 0 auto;
	}

	.popup header {
		position: sticky;
		z-index: 1;
		top: 0;
		background-color: var(--bg-color);
		padding-block: 1rem 0.75rem;
		display: flex;
		justify-content: space-between;
		align-items: start;

		.claim {
			flex: 1;
			font-size: 1.125rem;
			color: var(--heading-color);
		}

		button {
			padding: 0 1rem;
		}

		button.back {
			padding-inline: 0 0.75rem;
		}
	}
</style>
