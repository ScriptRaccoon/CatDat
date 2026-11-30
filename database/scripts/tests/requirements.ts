import { db } from './db'
import { type StructureType, PLURALS } from '#shared/config.ts'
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

/**
 * Tests that every structure satisfying a property also satisfies its requirements
 * (assigned, inherited, or deduced in some other way).
 */
export function test_requirements_of_structures(type: StructureType) {
	const failures = db
		.prepare<
			[StructureType],
			{ structure_id: string; property_id: string; requirement: string }
		>(
			`SELECT DISTINCT
				pa.structure_id,
				pa.property_id,
				c.property_id AS requirement
			FROM property_assignments pa
			INNER JOIN assumptions a
				ON a.property_id = pa.property_id AND a.type = pa.type
			INNER JOIN implications i
				ON i.id = a.implication_id AND i.is_requirement = TRUE
			INNER JOIN conclusions c ON c.implication_id = i.id
			WHERE pa.type = ? AND pa.is_satisfied = TRUE
			AND NOT EXISTS (
				SELECT 1 FROM property_assignments q
				WHERE q.structure_id = pa.structure_id
				AND q.property_id = c.property_id
				AND q.type = pa.type
				AND q.is_satisfied = TRUE
			)
			ORDER BY lower(pa.structure_id), lower(pa.property_id), lower(c.property_id)`
		)
		.all(type)

	if (failures.length) {
		const lines = failures.map(
			({ structure_id, property_id, requirement }) =>
				`❌ ${structure_id} satisfies ${property_id}, but not its requirement ${requirement}`
		)
		throw new Error(lines.join('\n'))
	}

	devlog(
		`✅ ${capitalize(PLURALS[type])} satisfy the requirements of their satisfied properties`
	)
}
