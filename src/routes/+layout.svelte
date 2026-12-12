<script lang="ts">
	import { afterNavigate } from '$app/navigation'
	import { page } from '$app/state'
	import Footer from '#components/Footer.svelte'
	import Header from '#components/Header.svelte'
	import Nav from '#components/Nav.svelte'
	import NavMobile from '#components/NavMobile.svelte'
	import Popup from '#components/Popup.svelte'
	import { track_visit } from '#lib/client/track.ts'
	import type { StructureType } from '#lib/commons/types.ts'
	import { tracking } from '#lib/states/tracking.svelte.ts'
	import { STRUCTURE_TYPES } from '#shared/config.ts'
	import './app.css'

	let { children } = $props()

	function open_mobile_nav() {
		nav_dialog?.showModal()
	}

	function close_mobile_nav() {
		nav_dialog?.close()
	}

	afterNavigate(({ shallow }) => {
		if (shallow) return

		close_mobile_nav()
	})

	$effect(() => {
		if (tracking.allow) track_visit()
	})

	let nav_dialog = $state<HTMLDialogElement | null>(null)

	let selected_type = $derived<StructureType>(
		STRUCTURE_TYPES.find((type) => page.url.pathname.startsWith(`/${type}`)) ||
			'category'
	)
</script>

<svelte:head>
	<link
		rel="stylesheet"
		href="https://cdn.jsdelivr.net/npm/katex@0.18.9/dist/katex.min.css"
		integrity="sha384-lPx0C4zIUZLpveABMwOFcFeGZwsvKBJfhJ85FN1PYOV7xApBcFMhcAEMVKF8loOI"
		crossorigin="anonymous"
	/>

	<link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
	<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
	<link rel="shortcut icon" href="/favicon.ico" />
	<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
	<meta name="apple-mobile-web-app-title" content="CatDat" />
	<link rel="manifest" href="/site.webmanifest" />

	<link
		rel="preload"
		href="/fonts/DMMono-Regular.woff2"
		as="font"
		type="font/woff2"
		crossorigin="anonymous"
	/>
</svelte:head>

<div class="layout">
	<div class="page">
		<Header {open_mobile_nav} {selected_type} />
		<Nav {selected_type} />

		<main>
			{@render children()}
		</main>
	</div>
	<Footer />
</div>

<Popup />

<dialog bind:this={nav_dialog} id="nav_dialog">
	<NavMobile close={close_mobile_nav} {selected_type} />
</dialog>

<style>
	.layout {
		min-height: 100dvh;
		display: grid;
		grid-template-rows: 1fr auto; /* moves footer down */
	}

	.page {
		max-width: 800px;
		width: 100%;
		margin: 0 auto;
		padding-inline: 0.75rem;
	}

	main {
		margin-bottom: 1.5rem;
	}
</style>
