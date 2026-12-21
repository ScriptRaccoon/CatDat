import { db } from './db'
import { devlog } from '#shared/utils.ts'
import { find_covering } from '#shared/universal-constructions.ts'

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

/**
 * Tests that no category has an assigned universal construction
 * that is made redundant by other (deduced or assigned) ones.
 */
export function test_no_redundant_universal_constructions() {
	const constructions = db
		.prepare<never[], { category_id: string; kind: string; is_deduced: 0 | 1 }>(
			`SELECT category_id, kind, is_deduced
			FROM universal_construction_assignments
			ORDER BY lower(category_id)`
		)
		.all()

	const described_kinds = new Map<string, Set<string>>()

	for (const { category_id, kind } of constructions) {
		const kinds = described_kinds.get(category_id) ?? new Set()
		described_kinds.set(category_id, kinds.add(kind))
	}

	const violations: string[] = []

	for (const { category_id, kind, is_deduced } of constructions) {
		if (is_deduced) continue

		const covering = find_covering(kind, described_kinds.get(category_id)!)
		if (!covering) continue

		violations.push(
			`❌ Redundant universal construction: ${category_id} has a description of ${covering.join(' and ')}, so its description of ${kind} is redundant.`
		)
	}

	if (violations.length > 0) {
		throw new Error(violations.join('\n'))
	}

	devlog('✅ Universal constructions are not redundant')
}
