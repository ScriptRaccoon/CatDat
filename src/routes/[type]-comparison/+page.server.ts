import { is_structure_type } from '#shared/config.ts'
import {
	fetch_structure_keywords,
	fetch_structures
} from '#lib/server/fetchers/structures.ts'
import { error } from '@sveltejs/kit'

export const load = (event) => {
	const type = event.params.type
	if (!is_structure_type(type)) error(404, `Invalid structure type: ${type}`)

	const { structures } = fetch_structures(type)
	const keywords = fetch_structure_keywords(type)

	const keywords_by_name = Object.fromEntries(
		structures.map((structure) => [structure.name, keywords[structure.id] ?? []])
	)

	return { type, structures, keywords_by_name }
}
