import { db } from '#lib/server/db.ts'
import type { StructureType } from '#lib/commons/types.ts'

/**
 * Returns a function that decides whether the combination p ∧ ¬q
 * is witnessed by a structure of the given type in the database or its dual.
 */
export function fetch_witness_check(type: StructureType) {
	const dual_property_ids = new Map(
		db
			.prepare<[StructureType], { id: string; dual_property_id: string | null }>(
				`SELECT id, dual_property_id FROM properties WHERE type = ?`
			)
			.all(type)
			.map(({ id, dual_property_id }) => [id, dual_property_id])
	)

	const assignments = db
		.prepare<
			[StructureType],
			{ structure_id: string; property_id: string; is_satisfied: 0 | 1 }
		>(
			`SELECT structure_id, property_id, is_satisfied
			FROM property_assignments
			WHERE type = ? AND is_satisfied IS NOT NULL`
		)
		.all(type)

	const assignments_by_structure: Record<
		string,
		{ satisfied: string[]; unsatisfied: string[] }
	> = {}

	for (const { structure_id, property_id, is_satisfied } of assignments) {
		assignments_by_structure[structure_id] ??= { satisfied: [], unsatisfied: [] }
		const { satisfied, unsatisfied } = assignments_by_structure[structure_id]
		if (is_satisfied) satisfied.push(property_id)
		else unsatisfied.push(property_id)
	}

	// maps p to the set of all q such that some structure witnesses p ∧ ¬q
	const witnessed_pairs = new Map<string, Set<string>>()

	for (const { satisfied, unsatisfied } of Object.values(assignments_by_structure)) {
		for (const p of satisfied) {
			let refuted_conclusions = witnessed_pairs.get(p)
			if (!refuted_conclusions) {
				refuted_conclusions = new Set()
				witnessed_pairs.set(p, refuted_conclusions)
			}
			for (const q of unsatisfied) refuted_conclusions.add(q)
		}
	}

	const is_directly_witnessed = (p: string, q: string) =>
		witnessed_pairs.get(p)?.has(q) ?? false

	return function is_witnessed(p: string, q: string) {
		if (is_directly_witnessed(p, q)) return true
		const dual_p = dual_property_ids.get(p)
		const dual_q = dual_property_ids.get(q)
		return !!dual_p && !!dual_q && is_directly_witnessed(dual_p, dual_q)
	}
}

/**
 * Counts the combinations p ∧ ¬q that are witnessed by a structure
 * of the given type in the database or its dual.
 */
export function count_witnessed_combinations(type: StructureType) {
	const property_ids = db
		.prepare<[StructureType], string>(`SELECT id FROM properties WHERE type = ?`)
		.pluck()
		.all(type)

	const is_witnessed = fetch_witness_check(type)

	let count = 0

	for (const p of property_ids) {
		for (const q of property_ids) {
			if (is_witnessed(p, q)) count++
		}
	}

	return count
}
