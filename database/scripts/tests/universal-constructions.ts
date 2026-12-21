import { db } from './db'
import { devlog } from '#shared/utils.ts'

/**
 * Tests that every category with a (deduced or assigned) description of a
 * universal construction satisfies the corresponding property.
 */
export function test_universal_constructions_exist() {
	const failures = db
		.prepare<never[], { category_id: string; kind: string }>(
			`SELECT uca.category_id, uca.kind
			FROM universal_construction_assignments uca
			WHERE NOT EXISTS (
				SELECT 1 FROM property_assignments pa
				WHERE pa.structure_id = uca.category_id
				AND pa.property_id = uca.kind
				AND pa.is_satisfied = TRUE
			)
			ORDER BY lower(uca.category_id), uca.kind`
		)
		.all()

	if (failures.length > 0) {
		const lines = failures.map(
			({ category_id, kind }) =>
				`❌ ${category_id} has a description of its ${kind}, but the property "${kind}" is not satisfied (or unknown).`
		)
		throw new Error(lines.join('\n'))
	}

	devlog('✅ Described universal constructions exist')
}
