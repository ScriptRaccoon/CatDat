import { browser } from '$app/env'
import type { StructureType } from './types'
import { is_string_array } from '#shared/utils.ts'

export const MAX_STRUCTURES_COMPARE = 10

export function get_saved_compared_structures(type: StructureType): string[] {
	if (!browser) return []

	const ids_string = window.sessionStorage.getItem(`comparison:${type}`)
	if (!ids_string) return []

	try {
		const parsed_ids: unknown = JSON.parse(ids_string)
		const is_valid = is_string_array(parsed_ids)
		return is_valid ? parsed_ids : []
	} catch {
		console.error('Error parsing saved structures from sessionStorage')
		return []
	}
}

export function save_compared_structures(
	type: StructureType,
	compared_structures: string[]
) {
	if (!browser) return

	window.sessionStorage.setItem(
		`comparison:${type}`,
		JSON.stringify(compared_structures)
	)
}
