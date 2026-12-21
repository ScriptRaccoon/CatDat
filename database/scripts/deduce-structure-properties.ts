/**
 * This file contains all functions that are used to deduce properties
 * for categories and other categorical structures.
 */

import { type Database } from 'better-sqlite3'
import { deduce_properties, refute_properties } from '#shared/deduction.utils.ts'
import { get_client } from '#shared/db.ts'
import {
	get_associated_properties_dicts,
	get_properties_dict,
	get_property_assignments,
	type PropertyMeta
} from './utils/properties'
import { get_contradiction_string, get_proof_string } from './utils/implications'
import { type StructureType, STRUCTURE_TYPES_WITH_DUALS } from '#shared/config.ts'
import {
	get_structure_ancestors,
	get_structures,
	is_dual_structure,
	type StructureMeta
} from './utils/structures'
import {
	get_normalized_implications,
	type NormalizedImplication
} from '#shared/implications.ts'
import { devlog, remove_underscores } from '#shared/utils.ts'
import { get_proof_link } from '#shared/property.utils.ts'

/**
 * Deduce satisfied properties for a given structure from given ones
 * by using a list of normalized implications.
 * Human-readable proofs are generated as well.
 * Returns the number of newly deduced properties.
 * Warning: This mutates the set of satisfied properties.
 */
function deduce_satisfied_properties(
	db: Database,
	structure: StructureMeta,
	implications: NormalizedImplication[],
	satisfied_properties: Set<string>,
	unsatisfied_properties: Set<string>,
	properties_dict: Record<string, PropertyMeta>,
	associated_dicts: Record<string, Record<string, PropertyMeta>>,
	type: StructureType
) {
	const { found, proofs, stop_property } = deduce_properties(
		satisfied_properties,
		implications,
		(implication) => ({
			proof: get_proof_string(
				implication,
				structure,
				properties_dict,
				associated_dicts,
				type
			),
			stop: unsatisfied_properties.has(implication.conclusion)
		}),
		structure.associated_satisfied_properties
	)

	if (stop_property) {
		console.error(
			`❌ Property assignments of ${structure.id} are contradictory: "${stop_property}" can be deduced from its satisfied properties, but is marked as unsatisfied.`
		)
		process.exit(1)
	}

	for (const p of found) satisfied_properties.add(p)

	save_satisfied_properties(db, structure.id, found, proofs, type)

	devlog(`Deduced ${found.size} satisfied properties for ${structure.id}`)

	return found.size
}

/**
 * Deduce unsatisfied properties for a given structure from given ones
 * by using satisfied properties and a list of normalized implications.
 * Human-readable proofs are generated as well.
 * Warning: This mutates the set of unsatisfied properties.
 */
function deduce_unsatisfied_properties(
	db: Database,
	structure: StructureMeta,
	implications: NormalizedImplication[],
	satisfied_properties: Set<string>,
	unsatisfied_properties: Set<string>,
	properties_dict: Record<string, PropertyMeta>,
	associated_dicts: Record<string, Record<string, PropertyMeta>>,
	type: StructureType
) {
	const { found, proofs } = refute_properties<string>(
		satisfied_properties,
		unsatisfied_properties,
		implications,
		(implication, property) => {
			return {
				proof: get_contradiction_string(
					implication,
					structure,
					properties_dict,
					associated_dicts,
					property,
					type
				),
				stop: false
			}
		},
		structure.associated_satisfied_properties
	)

	for (const p of found) unsatisfied_properties.add(p)

	save_unsatisfied_properties(db, structure.id, found, proofs, type)

	devlog(`Deduced ${found.size} unsatisfied properties for ${structure.id}`)
}

/**
 * Saves the deduced satisfied properties to the database
 */
function save_satisfied_properties(
	db: Database,
	structure_id: string,
	found: Set<string>,
	proofs: Partial<Record<string, string>>,
	type: StructureType
) {
	if (found.size === 0) return

	const property_insert = db.prepare(`
		INSERT INTO property_assignments
			(structure_id, property_id, type, is_satisfied, proof, is_deduced)
		VALUES (?, ?, ?, TRUE, ?, TRUE)
	`)

	for (const p of found) {
		property_insert.run(structure_id, p, type, proofs[p])
	}
}

/**
 * Saves the deduced unsatisfied properties to the database
 */
function save_unsatisfied_properties(
	db: Database,
	structure_id: string,
	found: Set<string>,
	proofs: Partial<Record<string, string>>,
	type: StructureType
) {
	if (found.size === 0) return

	const property_insert = db.prepare(`
		INSERT INTO property_assignments
			(structure_id, property_id, type, is_satisfied, proof, is_deduced)
		VALUES (?, ?, ?, FALSE, ?, TRUE)
	`)

	for (const p of found) {
		property_insert.run(structure_id, p, type, proofs[p])
	}
}

/**
 * Assign dual properties to dual structures:
 * If C has property P, then C^op has property P^op (if defined).
 * Warning: This mutates the sets of assigned properties.
 */
function deduce_dual_properties(
	db: Database,
	structure: StructureMeta & { dual: string },
	satisfied: Set<string>,
	unsatisfied: Set<string>,
	undecidable: Set<string>,
	dual_satisfied: Set<string>,
	dual_unsatisfied: Set<string>,
	dual_undecidable: Set<string>,
	properties_dict: Record<string, PropertyMeta>,
	type: StructureType
) {
	const new_satisfied = new Set<string>()

	for (const p of dual_satisfied) {
		const p_dual = properties_dict[p].dual
		if (!p_dual || satisfied.has(p_dual)) continue
		new_satisfied.add(p_dual)
		satisfied.add(p_dual)
	}

	const new_unsatisfied = new Set<string>()

	for (const p of dual_unsatisfied) {
		const p_dual = properties_dict[p].dual
		if (!p_dual || unsatisfied.has(p_dual)) continue
		new_unsatisfied.add(p_dual)
		unsatisfied.add(p_dual)
	}

	const new_undecidable = new Set<string>()

	for (const p of dual_undecidable) {
		const p_dual = properties_dict[p].dual
		if (!p_dual || undecidable.has(p_dual)) continue
		new_undecidable.add(p_dual)
		undecidable.add(p_dual)
	}

	const property_insert = db.prepare(`
		INSERT INTO property_assignments
			(structure_id, property_id, type, is_satisfied, proof, is_deduced)
		VALUES (?, ?, ?, ?, ?, TRUE)
	`)

	const dual_link = `<a href="/${type}/${structure.dual}">dual ${remove_underscores(type)}</a>`

	const get_proof = (template: string, p: string) => {
		const p_dual = properties_dict[p].dual!
		const proof_link = get_proof_link(type, structure.dual, p_dual)
		return `${template} (${proof_link}).`
	}

	for (const p of new_satisfied) {
		const proof = get_proof(`Its ${dual_link} satisfies the dual property`, p)
		property_insert.run(structure.id, p, type, 1, proof)
	}

	devlog(
		`Deduced ${new_satisfied.size} satisfied properties by duality for ${structure.id}`
	)

	for (const q of new_unsatisfied) {
		const proof = get_proof(`Its ${dual_link} does not satisfy the dual property`, q)
		property_insert.run(structure.id, q, type, 0, proof)
	}

	devlog(
		`Deduced ${new_unsatisfied.size} unsatisfied properties by duality for ${structure.id}`
	)

	for (const q of new_undecidable) {
		const proof = get_proof(
			`The dual property is undecidable for its ${dual_link}`,
			q
		)
		property_insert.run(structure.id, q, type, null, proof)
	}

	devlog(
		`Deduced ${new_undecidable.size} undecidable properties by duality for ${structure.id}`
	)
}

/**
 * Clears all the deduced properties. This runs before the deduction starts.
 */
function delete_deduced_properties(db: Database, type: StructureType) {
	db.prepare(
		`DELETE FROM property_assignments WHERE is_deduced = TRUE AND type = ?`
	).run(type)
}

/**
 * Inherits satisfied/unsatisfied properties from parent structures.
 * All properties are inherited from strict parents. Otherwise, the child is
 * only isomorphic or equivalent to a special case of its parent. Therefore,
 * only properties that are invariant under equivalences are inherited.
 */
function inherit_properties_from_parents(db: Database, type: StructureType) {
	type PropertyAssignment = { property_id: string; is_satisfied: 0 | 1 }

	const ancestors_map = get_structure_ancestors(db, type)

	const get_assignments = db.prepare<[string, number], PropertyAssignment>(
		`SELECT pa.property_id, pa.is_satisfied
		FROM property_assignments pa
		INNER JOIN properties p ON p.id = pa.property_id AND p.type = pa.type
		WHERE
			pa.structure_id = ?
			AND pa.is_satisfied IS NOT NULL
			AND (p.invariant_under_equivalences = TRUE OR ? = TRUE)
		ORDER BY pa.id`
	)

	const property_insert = db.prepare(
		`INSERT INTO property_assignments (
			structure_id, property_id, type, is_satisfied,
			proof, is_deduced, is_inherited
		) VALUES (?, ?, ?, ?, ?, TRUE, TRUE)
		ON CONFLICT (structure_id, property_id) DO NOTHING`
	)

	let inherited_count = 0

	for (const [structure_id, ancestors] of ancestors_map) {
		if (ancestors.length === 0) continue

		const parent_id = ancestors[0].id
		const inherited_properties = new Map<string, PropertyAssignment>()

		for (const { id, is_strict } of ancestors) {
			const assignments = get_assignments.all(id, Number(is_strict))

			for (const assignment of assignments) {
				if (!inherited_properties.has(assignment.property_id)) {
					inherited_properties.set(assignment.property_id, assignment)
				}
			}
		}

		for (const [property_id, assignment] of inherited_properties) {
			const parent_link = `<a href="/${type}/${parent_id}">parent ${remove_underscores(type)}</a>`
			const proof_link = get_proof_link(type, parent_id, property_id)
			const verb = assignment.is_satisfied ? 'satisfies' : 'does not satisfy'
			const proof = `Its ${parent_link} ${verb} this property (${proof_link}).`
			const res = property_insert.run(
				structure_id,
				property_id,
				type,
				assignment.is_satisfied,
				proof
			)
			inherited_count += res.changes
		}
	}

	devlog(`Inherited ${inherited_count} properties from parents`)
}

/**
 * Ensures that when a property is deduced for a structure (e.g. a functor),
 * it can be used right away in the deductions for all structures of the same type
 * that are associated with it (e.g. its adjoints). For this, they share
 * the same set of satisfied properties instead of having their own copies.
 * Warning: This mutates the structures.
 */
function link_associated_structures_of_same_type(
	structures: StructureMeta[],
	assigned_properties: Record<string, { satisfied: Set<string> }>,
	type: StructureType
) {
	for (const structure of structures) {
		for (const [label, associated] of Object.entries(
			structure.associated_structures ?? {}
		)) {
			if (associated?.type !== type) continue
			structure.associated_satisfied_properties ??= {}
			structure.associated_satisfied_properties[label] =
				assigned_properties[associated.id].satisfied
		}
	}
}

/**
 * Main function: Deduce properties of structures from given ones
 * by using the stored implications.
 */
export function deduce_properties_for_structures(type: StructureType) {
	console.info(`\n--- Deduce ${remove_underscores(type)} properties ---`)

	const db = get_client({ readonly: false })

	delete_deduced_properties(db, type)
	inherit_properties_from_parents(db, type)

	const implications = get_normalized_implications(db, type)

	// a requirement of a property is part of its definition, so every proof
	// of the property establishes it first; it is only used to deduce unsatisfied properties
	const implications_without_requirements = implications.filter(
		(impl) => !impl.is_requirement
	)
	const structures = get_structures(db, type)
	const properties_dict = get_properties_dict(db, type)
	const associated_dicts = get_associated_properties_dicts(db, type)
	const get_assigned_properties = get_property_assignments(db, structures, type)

	link_associated_structures_of_same_type(structures, get_assigned_properties, type)

	const deduction = db.transaction(() => {
		// the satisfied properties of a structure may depend on the deduced
		// properties of an associated structure of the same type (e.g. an adjoint),
		// so we repeat until nothing new is found
		let has_new_properties = true

		while (has_new_properties) {
			has_new_properties = false

			for (const structure of structures) {
				const assigned = get_assigned_properties[structure.id]

				const found_count = deduce_satisfied_properties(
					db,
					structure,
					implications_without_requirements,
					assigned.satisfied,
					assigned.unsatisfied,
					properties_dict,
					associated_dicts,
					type
				)

				if (found_count > 0) has_new_properties = true
			}
		}

		for (const structure of structures) {
			const assigned = get_assigned_properties[structure.id]

			deduce_unsatisfied_properties(
				db,
				structure,
				implications,
				assigned.satisfied,
				assigned.unsatisfied,
				properties_dict,
				associated_dicts,
				type
			)
		}
	})

	deduction()

	if (!STRUCTURE_TYPES_WITH_DUALS.includes(type)) return

	const dual_deduction = db.transaction(() => {
		for (const structure of structures) {
			if (!is_dual_structure(structure)) continue

			const assigned = get_assigned_properties[structure.id]
			const dual_assigned = get_assigned_properties[structure.dual]

			deduce_dual_properties(
				db,
				structure,
				assigned.satisfied,
				assigned.unsatisfied,
				assigned.undecidable,
				dual_assigned.satisfied,
				dual_assigned.unsatisfied,
				dual_assigned.undecidable,
				properties_dict,
				type
			)

			deduce_satisfied_properties(
				db,
				structure,
				implications_without_requirements,
				assigned.satisfied,
				assigned.unsatisfied,
				properties_dict,
				associated_dicts,
				type
			)

			deduce_unsatisfied_properties(
				db,
				structure,
				implications,
				assigned.satisfied,
				assigned.unsatisfied,
				properties_dict,
				associated_dicts,
				type
			)
		}
	})

	dual_deduction()
}
