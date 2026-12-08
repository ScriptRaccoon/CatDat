import { is_structure_type } from '#shared/config.ts'
import {
	fetch_property_keywords,
	get_property_ids
} from '#lib/server/fetchers/properties.ts'
import { error } from '@sveltejs/kit'

export const load = (event) => {
	const type = event.params.type
	if (!is_structure_type(type)) error(404, `Invalid structure type: ${type}`)

	return {
		property_items: get_property_ids(type).map((id) => ({ id, label: id })),
		keywords: fetch_property_keywords(type),
		type
	}
}
