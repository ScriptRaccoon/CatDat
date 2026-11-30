import { db } from './db'
import { type StructureType } from '#shared/config.ts'
import {
	are_equal_sets,
	capitalize,
	devlog,
	parse_json_set,
	remove_underscores
} from '#shared/utils.ts'

/**
 * Tests that the requirements of the dual of a property
 * are the duals of the requirements of the property.
 */
export function test_dual_requirements(type: StructureType) {
	const properties = db
		.prepare<
			[StructureType],
			{ id: string; dual: string | null; requirements: string }
		>(
			`SELECT
				p.id,
				p.dual_property_id AS dual,
				(
					SELECT json_group_array(c.property_id)
					FROM implications i
					INNER JOIN assumptions a ON a.implication_id = i.id
					INNER JOIN conclusions c ON c.implication_id = i.id
					WHERE
						i.is_requirement = TRUE
						AND a.property_id = p.id
						AND i.type = p.type
				) AS requirements
			FROM properties p
			WHERE p.type = ?`
		)
		.all(type)

	const duals: Record<string, string | null> = {}
	const requirements: Record<string, Set<string>> = {}

	for (const property of properties) {
		duals[property.id] = property.dual
		requirements[property.id] = parse_json_set(property.requirements)
	}

	const errors: string[] = []

	for (const { id, dual } of properties) {
		if (!dual) continue

		const expected = new Set([...requirements[id]].map((q) => duals[q]))

		if (!are_equal_sets(expected, requirements[dual])) {
			errors.push(
				`❌ The requirements of ${dual} are not the duals of the requirements of ${id}`
			)
		}
	}

	if (errors.length) throw new Error(errors.join('\n'))

	devlog(`✅ ${capitalize(remove_underscores(type))} properties have dual requirements`)
}
