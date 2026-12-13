import { db } from '#lib/server/db.ts'
import type { StructureShort, StructureType } from '#lib/commons/types.ts'
import { deduce_properties } from '#shared/deduction.utils.ts'
import {
	get_normalized_implications,
	get_undecidable_implications
} from '#shared/implications.ts'
import { fetch_witness_check } from '#lib/server/fetchers/witnesses.ts'

export function fetch_missing_data(type: StructureType) {
	const structures_with_unknown_properties = db
		.prepare<[StructureType], StructureShort & { count: number }>(
			`SELECT
				s.id,
				s.name,
				COUNT(*) AS count
			FROM structures s
			INNER JOIN properties p ON p.type = s.type
			LEFT JOIN property_assignments pa
			ON pa.structure_id = s.id AND pa.property_id = p.id
			WHERE s.type = ? AND pa.property_id IS NULL
			GROUP BY s.id
			ORDER BY lower(s.name)`
		)
		.all(type)

	const indistinguishable_structure_pairs = db
		.prepare<
			[StructureType],
			{ id1: string; name1: string; id2: string; name2: string }
		>(
			`WITH signatures AS (
				SELECT
					s.id,
					s.name,
					group_concat(
						CASE
							WHEN pa.structure_id IS NULL THEN '?'
							WHEN pa.is_satisfied IS NULL THEN 'u'
							ELSE pa.is_satisfied
						END,
						'' ORDER BY p.id
					) AS signature
				FROM structures s
				JOIN properties p ON p.type = s.type
				LEFT JOIN property_assignments pa
				ON pa.structure_id = s.id AND pa.property_id = p.id
				WHERE s.type = ?
				GROUP BY s.id
			)
			SELECT
				s1.id AS id1,
				s1.name AS name1,
				s2.id AS id2,
				s2.name AS name2
			FROM signatures s1
			JOIN signatures s2
			ON s1.id < s2.id AND s1.signature = s2.signature
			ORDER BY s1.id, s2.id`
		)
		.all(type)

	const property_ids = db
		.prepare<[StructureType], string>(
			`SELECT id FROM properties WHERE type = ? ORDER BY lower(id)`
		)
		.pluck()
		.all(type)

	const total_unknown_property_pairs = structures_with_unknown_properties.reduce(
		(total, item) => item.count + total,
		0
	)

	const implications = get_normalized_implications(db, type).filter(
		(impl) => !impl.associated_assumptions
	)

	// maps p to the set of all q such that p ===> q is recorded as undecidable
	const undecidable_pairs = new Map<string, Set<string>>()

	for (const { assumptions, conclusion } of get_undecidable_implications(db, type)) {
		// undecidable implications have exactly one assumption
		const [assumption] = assumptions
		let conclusions = undecidable_pairs.get(assumption)
		if (!conclusions) {
			conclusions = new Set()
			undecidable_pairs.set(assumption, conclusions)
		}
		conclusions.add(conclusion)
	}

	const is_witnessed = fetch_witness_check(type)

	const missing_combinations: [string, string][] = []

	for (const p of property_ids) {
		// p ∧ ¬q is contradictory iff q can be deduced from p
		const { deduced_satisfied_properties: deducible_properties } = deduce_properties(
			new Set([p]),
			implications,
			() => ({ proof: null, stop: false })
		)

		for (const q of property_ids) {
			if (p === q) continue
			if (is_witnessed(p, q)) continue
			if (deducible_properties.has(q)) continue
			if (undecidable_pairs.get(p)?.has(q)) continue

			missing_combinations.push([p, q])
		}
	}

	return {
		structures_with_unknown_properties,
		indistinguishable_structure_pairs,
		total_unknown_property_pairs,
		missing_combinations
	}
}
