import { db } from '#lib/server/db.ts'
import { error } from '@sveltejs/kit'
import type {
	ImplicationDB,
	TargetTypes,
	StructureShort,
	StructureType
} from '#lib/commons/types.ts'
import { display_implication } from '#lib/server/transforms.ts'
import { fetch_property_relation_dict } from './properties'

export function fetch_implication(type: StructureType, id: string) {
	const property_relation_dict = fetch_property_relation_dict()

	const implication_db = db
		.prepare<[string], ImplicationDB>(
			`SELECT
                id,
                is_equivalence,
                is_deduced,
                is_undecidable,
                is_requirement,
                proof,
				dual_implication_id,
                assumptions,
                conclusions,
                associated_assumptions
            FROM implications_view
            WHERE id = ? AND is_requirement = FALSE`
		)
		.get(id)

	if (!implication_db) {
		error(404, `Could not find implication with ID '${id}'`)
	}

	const implication = display_implication(implication_db)

	const structures = db
		.prepare<[StructureType, string], StructureShort>(
			`SELECT DISTINCT s.id, s.name
            FROM property_assignments pa
            INNER JOIN structures s ON s.id = pa.structure_id
            WHERE pa.type = ?
            AND pa.proof LIKE '%/' || pa.type || '-implication/' || ? || '%'`
		)
		.all(type, id)

	const structure_associations = db
		.prepare<[StructureType], { label: string; target_type: StructureType }>(
			`SELECT label, target_type
            FROM structure_associations
            WHERE source_type = ?`
		)
		.all(type)

	const target_types: TargetTypes = {}

	for (const { label, target_type } of structure_associations) {
		target_types[label] = target_type
	}

	return { type, implication, property_relation_dict, structures, target_types }
}
