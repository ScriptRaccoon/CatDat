import { db } from './db'
import { get_property_assignments_by_deduction } from '../utils/properties'
import { STRUCTURE_TYPES, type StructureType } from '#shared/config.ts'
import {
	get_normalized_implications,
	type NormalizedImplication
} from '#shared/implications.ts'
import { deduce_properties, refute_properties } from '#shared/deduction.utils.ts'
import { stringify_implication } from '../utils/implications'
import { get_structure_ancestors, get_structures } from '../utils/structures'
import { capitalize, devlog, remove_underscores } from '#shared/utils.ts'

/**
 * Tests that there are no redundant (structure, property)-assignments,
 * except for those marked with check_redundancy: false.
 * All redundancies are collected before an error is thrown.
 */
export function test_no_redundant_assignments() {
	const errors: string[] = []

	for (const type of STRUCTURE_TYPES) {
		errors.push(...get_redundant_assignment_errors(type))
	}

	if (errors.length > 0) {
		const hint = [
			'',
			'Remove each redundant assignment from its YAML file.',
			'Only keep it if there is a good reason, e.g. the proof is insightful or',
			'establishes a result used later, and then mark it with check_redundancy: false.'
		]
		throw new Error([...errors, ...hint].join('\n'))
	}
}

/**
 * Checks for redundant (structure, property)-assignments and returns
 * one error message per structure and kind (satisfied or unsatisfied).
 */
function get_redundant_assignment_errors(type: StructureType): string[] {
	const implications = get_normalized_implications(db, type)

	// like the deduction, satisfied properties are not deduced from requirements
	const implications_without_requirements = implications.filter(
		(impl) => !impl.is_requirement
	)

	const structures = get_structures(db, type)

	const assignments = get_property_assignments_by_deduction(db, structures, type)
	const ignore_dict = get_ignored_redundant_assignments(type)
	const inherited_dict = get_inherited_assignments(type)

	const ignore_count = Object.keys(ignore_dict).reduce(
		(count, id) => count + ignore_dict[id].size,
		0
	)

	const errors: string[] = []

	for (const structure of structures) {
		const redundant_satisfied_property = get_redundant_satisfied_property(
			assignments[structure.id].satisfied.non_deduced,
			implications_without_requirements,
			ignore_dict[structure.id],
			inherited_dict[structure.id]?.satisfied,
			structure.associated_satisfied_properties
		)

		if (redundant_satisfied_property) {
			errors.push(
				`❌ Redundant satisfied property for ${structure.id}: "${redundant_satisfied_property}" is implied by others.`
			)
		}

		const all_satisfied_properties = new Set([
			...assignments[structure.id].satisfied.non_deduced,
			...assignments[structure.id].satisfied.deduced
		])

		const redundant_unsatisfied_property = get_redundant_unsatisfied_property(
			all_satisfied_properties,
			assignments[structure.id].unsatisfied.non_deduced,
			implications,
			ignore_dict[structure.id],
			inherited_dict[structure.id]?.unsatisfied,
			structure.associated_satisfied_properties
		)

		if (redundant_unsatisfied_property) {
			errors.push(
				`❌ Redundant unsatisfied property for ${structure.id}: "${redundant_unsatisfied_property}" is implied by others.`
			)
		}
	}

	if (errors.length === 0) {
		devlog(
			`✅ ${capitalize(remove_underscores(type))} property assignments are not redundant (${ignore_count} ignored)`
		)
	}

	return errors
}

/**
 * From a given set of properties, returns a property that is inherited
 * from the parent structure or can be deduced from the other properties
 * in this set and the inherited ones, based on a list of normalized implications.
 * If no such property exists, null is returned.
 */
function get_redundant_satisfied_property(
	satisfied_properties: Set<string>,
	implications: NormalizedImplication[],
	ignored: Set<string> = new Set(),
	inherited_properties: Set<string> = new Set(),
	associated_satisfied_properties?: Partial<Record<string, Set<string>>>
) {
	for (const p of [...satisfied_properties]) {
		if (ignored.has(p)) continue

		if (inherited_properties.has(p)) return p

		satisfied_properties.delete(p)

		const { deduced_satisfied_properties } = deduce_properties(
			new Set([...satisfied_properties, ...inherited_properties]),
			implications,
			(implication) => ({
				proof: stringify_implication(implication),
				stop: implication.conclusion === p
			}),
			associated_satisfied_properties
		)

		if (deduced_satisfied_properties.has(p)) return p

		satisfied_properties.add(p)
	}

	return null
}

/**
 * From a given set of satisfied and unsatisfied properties,
 * returns a unsatisfied property that is inherited from the parent structure
 * or can be deduced from these and the inherited ones,
 * based on a list of normalized implications.
 * If no such property exists, null is returned.
 */
function get_redundant_unsatisfied_property(
	satisfied_properties: Set<string>,
	unsatisfied_properties: Set<string>,
	implications: NormalizedImplication[],
	ignored: Set<string> = new Set(),
	inherited_properties: Set<string> = new Set(),
	associated_satisfied_properties?: Partial<Record<string, Set<string>>>
) {
	for (const p of [...unsatisfied_properties]) {
		if (ignored.has(p)) continue

		if (inherited_properties.has(p)) return p

		unsatisfied_properties.delete(p)

		const { deduced_unsatisfied_properties } = refute_properties(
			satisfied_properties,
			new Set([...unsatisfied_properties, ...inherited_properties]),
			implications,
			(implication, property) => ({
				proof: stringify_implication(implication),
				stop: property === p
			}),
			associated_satisfied_properties
		)

		if (deduced_unsatisfied_properties.has(p)) return p

		unsatisfied_properties.add(p)
	}
	return null
}

/**
 * Returns a dictionary mapping a structure to the set of its assigned
 * properties (satisfied or unsatisfied) that should not be checked
 * by the redundancy check script.
 */
function get_ignored_redundant_assignments(type: StructureType) {
	const rows = db
		.prepare<[StructureType], { structure_id: string; property_id: string }>(
			`SELECT structure_id, property_id
			FROM property_assignments
			WHERE check_redundancy = FALSE AND type = ?`
		)
		.all(type)

	const grouped: Record<string, Set<string>> = {}

	for (const { structure_id, property_id } of rows) {
		grouped[structure_id] ??= new Set()
		grouped[structure_id].add(property_id)
	}

	return grouped
}

/**
 * Returns a dictionary mapping a structure to the satisfied and unsatisfied
 * properties assigned to any of its ancestors. Deduced properties are excluded,
 * since the deduction runs for the children anyway, with the same rules.
 * Like in the deduction, all properties are inherited from strict ancestors,
 * but only those that are invariant under equivalences from the other ones.
 */
function get_inherited_assignments(type: StructureType) {
	const ancestors_map = get_structure_ancestors(db, type)

	const get_assignments = db.prepare<
		[string, number],
		{ property_id: string; is_satisfied: 0 | 1 }
	>(
		`SELECT pa.property_id, pa.is_satisfied
		FROM property_assignments pa
		INNER JOIN properties p ON p.id = pa.property_id AND p.type = pa.type
		WHERE
			pa.structure_id = ?
			AND pa.is_deduced = FALSE
			AND pa.is_satisfied IS NOT NULL
			AND (p.invariant_under_equivalences = TRUE OR ? = TRUE)`
	)

	const inherited: Record<
		string,
		{ satisfied: Set<string>; unsatisfied: Set<string> }
	> = {}

	for (const [structure_id, ancestors] of ancestors_map) {
		if (ancestors.length === 0) continue

		const properties = {
			satisfied: new Set<string>(),
			unsatisfied: new Set<string>()
		}

		for (const { id, is_strict } of ancestors) {
			const assignments = get_assignments.all(id, Number(is_strict))

			for (const { property_id, is_satisfied } of assignments) {
				properties[is_satisfied ? 'satisfied' : 'unsatisfied'].add(property_id)
			}
		}

		inherited[structure_id] = properties
	}

	return inherited
}
