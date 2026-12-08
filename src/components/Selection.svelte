<script lang="ts">
	import ChipGroup from './ChipGroup.svelte'
	import Chip from './Chip.svelte'
	import { create_search } from '#lib/client/search.ts'
	import type { Snippet } from 'svelte'
	import { remove_underscores } from '#shared/utils.ts'
	import { focus_on_shortcut } from '#lib/client/shortcut.ts'
	import ShortcutHint from './ShortcutHint.svelte'
	import Listbox, { get_option_id } from './Listbox.svelte'
	import type { SelectionItem } from '#lib/commons/types.ts'

	type Props = {
		allowed_items: readonly SelectionItem[]
		keywords: Record<string, string[]>
		selected_ids: string[]
		section_label: string
		item_label: string
		max?: number
		has_shortcut?: boolean
		children?: Snippet
	}

	let {
		allowed_items,
		keywords,
		selected_ids = $bindable(),
		section_label,
		item_label,
		max = Infinity,
		has_shortcut = false,
		children
	}: Props = $props()

	let item = $state('')
	let show_suggestions = $state(false)
	let active_index = $state(0)

	const id = $props.id()
	const input_id = `${id}-input`
	const listbox_id = `${id}-listbox`

	function get_search_terms(allowed_item: SelectionItem) {
		return { names: [allowed_item.label], keywords: keywords[allowed_item.id] ?? [] }
	}

	let find_items = $derived(create_search(allowed_items, get_search_terms))

	let suggestions = $derived.by(() => {
		if (selected_ids.length >= max) return []
		const query = item.trim()
		if (!query) return allowed_items
		return find_items(query).filter((a) => !selected_ids.includes(a.id))
	})

	let label_by_id = $derived(new Map(allowed_items.map((a) => [a.id, a.label])))
	let item_by_label = $derived(new Map(allowed_items.map((a) => [a.label, a])))

	function get_valid_item(text: string) {
		if (selected_ids.length >= max) return undefined
		const allowed_item = item_by_label.get(text.trim())
		if (!allowed_item || selected_ids.includes(allowed_item.id)) return undefined
		return allowed_item
	}

	function handle_submit(e: SubmitEvent) {
		e.preventDefault()
		const valid_item = get_valid_item(item)
		if (!valid_item) return
		selected_ids.push(valid_item.id)
		item = ''
		active_index = 0
	}

	function select(id?: string) {
		if (!id) return
		if (selected_ids.includes(id)) return

		selected_ids.push(id)
		item = ''
		show_suggestions = false
		active_index = 0
	}

	function handle_input() {
		const last_char = item.slice(-1)
		const valid_item =
			last_char === ',' ? get_valid_item(item.slice(0, -1)) : undefined

		if (valid_item) {
			selected_ids.push(valid_item.id)
			item = ''
			show_suggestions = false
		} else {
			show_suggestions = true
		}

		active_index = 0
	}

	function remove_item(id: string) {
		selected_ids = selected_ids.filter((selected_id) => selected_id !== id)
	}

	let is_expanded = $derived(show_suggestions && suggestions.length > 0)

	function handle_keydown(e: KeyboardEvent) {
		const key = e.key

		switch (key) {
			case 'Escape':
				if (show_suggestions) show_suggestions = false
				break
			case 'Enter':
				select(suggestions.at(active_index)?.id)
				break
			case 'ArrowUp':
				e.preventDefault()
				if (active_index > 0) active_index--
				break
			case 'ArrowDown':
				e.preventDefault()
				if (active_index < suggestions.length - 1) active_index++
				break
		}
	}
</script>

<section aria-label={section_label}>
	{@render children?.()}

	<form onsubmit={handle_submit}>
		<input
			id={input_id}
			role="combobox"
			aria-label={remove_underscores(item_label)}
			aria-autocomplete="list"
			aria-controls={listbox_id}
			aria-expanded={is_expanded}
			aria-activedescendant={is_expanded
				? get_option_id(listbox_id, active_index)
				: undefined}
			name={item_label}
			aria-invalid={item.trim().length > 0 && !get_valid_item(item)}
			type="text"
			bind:value={item}
			onfocus={() => (show_suggestions = true)}
			onblur={() => (show_suggestions = false)}
			oninput={handle_input}
			onkeydown={handle_keydown}
			{@attach has_shortcut && focus_on_shortcut()}
		/>

		{#if has_shortcut && !item}
			<ShortcutHint />
		{/if}

		<Listbox
			id={listbox_id}
			label_id={input_id}
			options={suggestions.map(({ id, label }) => ({ value: id, label }))}
			bind:active_index
			open={is_expanded}
			is_selected={(value) => selected_ids.includes(value)}
			onselect={select}
		/>
	</form>

	<ChipGroup>
		{#each selected_ids as selected_id}
			<Chip handle_click={() => remove_item(selected_id)}>
				{label_by_id.get(selected_id)}
			</Chip>
		{/each}
	</ChipGroup>
</section>

<style>
	section {
		margin-block: 1.5rem;
	}

	form {
		position: relative;
		margin-bottom: 1rem;

		input {
			width: 100%;
		}

		@media (width > 600px) {
			max-width: 28rem;
		}
	}
</style>
