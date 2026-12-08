import { browser } from '$app/env'
import type { SelectionItem, StructureType } from '#lib/commons/types.ts'
import { is_string_array } from '#shared/utils.ts'

type SelectionName =
	'comparison' | 'satisfied-properties-search' | 'unsatisfied-properties-search'

function get_storage_key(name: SelectionName, type: StructureType) {
	return `${name}:${type}`
}

export function get_saved_selection(
	name: SelectionName,
	type: StructureType,
	allowed_items: readonly SelectionItem[]
): string[] {
	if (!browser) return []

	const saved = window.sessionStorage.getItem(get_storage_key(name, type))
	if (!saved) return []

	try {
		const ids: unknown = JSON.parse(saved)
		if (!is_string_array(ids)) return []
		return ids.filter((id) => allowed_items.some((item) => item.id === id))
	} catch {
		return []
	}
}

export function save_selection(name: SelectionName, type: StructureType, ids: string[]) {
	if (!browser) return
	window.sessionStorage.setItem(get_storage_key(name, type), JSON.stringify(ids))
}
