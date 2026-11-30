import { type StructureType, STRUCTURE_TYPES_WITH_DUALS } from '#shared/config.ts'
import {
	are_equal_sets,
	parse_nested_json_set,
	parse_json_set,
	devlog,
	remove_underscores
} from '#shared/utils.ts'
import { get_client } from '#shared/db.ts'
import { REQUIREMENT_PROOF } from './utils/implications'

const db = get_client({ readonly: false })

/**
 * Clears all deduced implications. This is done before the deduction starts.
 */
export function clear_deduced_implications(type: StructureType) {
	console.info(`\n--- Deduce ${remove_underscores(type)} implications ---`)
	db.prepare(`DELETE FROM implications WHERE is_deduced = TRUE AND type = ?`).run(type)
}

/**
 * Dualizes all implications by dualizing the involved properties
 * (in case they have a dual). For example, if P ===> Q holds,
 * then P^op ===> Q^op holds as well. Likewise, the dual of an
 * undecidable implication is undecidable, and the dual of a
 * requirement is a requirement.
 */
export function create_dualized_implications(type: StructureType) {
	const structure_associations = db
		.prepare<[StructureType], { label: string; target_type: StructureType }>(
			`SELECT label, target_type
			FROM structure_associations WHERE source_type = ?`
		)
		.all(type)

	const implications_query = db.prepare<
		[StructureType],
		{
			id: string
			is_equivalence: 0 | 1
			is_undecidable: 0 | 1
			is_requirement: 0 | 1
			assumptions: string
			conclusions: string
			dual_assumptions: string
			dual_conclusions: string
			dual_associated_assumptions: string
		}
	>(
		`SELECT
			i.id,
			i.is_equivalence,
			i.is_undecidable,
			i.is_requirement,
			i.assumptions,
			i.conclusions,
			(
				SELECT json_group_array(p.dual_property_id)
				FROM assumptions a
				LEFT JOIN properties p
				ON p.id = a.property_id AND p.type = i.type
				WHERE a.implication_id = i.id
			) AS dual_assumptions,
			(
				SELECT json_group_array(p.dual_property_id)
				FROM conclusions c
				LEFT JOIN properties p
				ON p.id = c.property_id AND p.type = i.type
				WHERE c.implication_id = i.id
			) AS dual_conclusions,
			(
				SELECT json_group_object(label, properties)
				FROM (
					SELECT
						aa.label,
						json_group_array(p.dual_property_id) AS properties
					FROM associated_assumptions aa
					INNER JOIN properties p
					ON p.id = aa.property_id AND p.type = aa.property_type
					WHERE aa.implication_id = i.id
					GROUP BY aa.label
				)
			) AS dual_associated_assumptions
		FROM implications_view i
		WHERE i.type = ? AND i.is_deduced = FALSE`
	)

	const implications = implications_query.all(type)

	const implication_insert = db.prepare(`
		INSERT INTO implications
			(
				id, type, is_equivalence, is_undecidable, is_requirement,
				proof, is_deduced, check_redundancy, dual_implication_id
			)
		VALUES (?, ?, ?, ?, ?, ?, TRUE, ?, ?)	
	`)

	const dual_update = db.prepare(`
		UPDATE implications SET dual_implication_id = ? WHERE id = ?	
	`)

	const assumption_insert = db.prepare(`
		INSERT INTO assumptions (implication_id, property_id, type)
		VALUES (?, ?, ?)
	`)

	const conclusion_insert = db.prepare(`
		INSERT INTO conclusions (implication_id, property_id, type)
		VALUES (?, ?, ?)
	`)

	const associated_assumption_insert = db.prepare(`
		INSERT INTO associated_assumptions
			(implication_id, label, property_id, type, property_type)
		VALUES (?, ?, ?, ?, ?)
	`)

	const insert_duals = db.transaction(() => {
		let count = 0

		for (const impl of implications) {
			const dual_id = `dual_${impl.id}`

			const assumptions = parse_json_set<string>(impl.assumptions)
			const dual_assumptions = parse_json_set<string | null>(impl.dual_assumptions)
			const conclusions = parse_json_set<string>(impl.conclusions)
			const dual_conclusions = parse_json_set<string | null>(impl.dual_conclusions)
			const dual_associated_assumptions = parse_nested_json_set<string | null>(
				impl.dual_associated_assumptions
			)

			if (dual_assumptions.has(null)) continue
			if (dual_conclusions.has(null)) continue

			if (
				Object.values(dual_associated_assumptions).some((set) => set?.has(null))
			) {
				continue
			}

			if (
				are_equal_sets(assumptions, dual_assumptions) &&
				are_equal_sets(conclusions, dual_conclusions)
			) {
				continue
			}

			count++

			const dual_link = `<a href="/${type}-implication/${impl.id}">dual implication</a>`

			const proof = impl.is_requirement
				? REQUIREMENT_PROOF
				: impl.is_undecidable
					? `This follows from the undecidability of the ${dual_link}.`
					: `This follows from the ${dual_link}.`

			implication_insert.run(
				dual_id,
				type,
				impl.is_equivalence,
				impl.is_undecidable,
				impl.is_requirement,
				proof,
				impl.is_requirement ? 0 : 1,
				impl.id
			)

			dual_update.run(dual_id, impl.id)

			for (const assumption of dual_assumptions) {
				assumption_insert.run(dual_id, assumption, type)
			}

			for (const conclusion of dual_conclusions) {
				conclusion_insert.run(dual_id, conclusion, type)
			}

			for (const { label, target_type } of structure_associations) {
				for (const assumption of dual_associated_assumptions[label] ?? []) {
					associated_assumption_insert.run(
						dual_id,
						label,
						assumption,
						type,
						target_type
					)
				}
			}
		}

		devlog(`Deduced ${count} ${remove_underscores(type)} implications by duality`)
	})

	insert_duals()
}

/**
 * Creates all trivial implications of the form "self-dual + P ===> P^op".
 */
export function create_self_dual_implications(type: StructureType) {
	if (!STRUCTURE_TYPES_WITH_DUALS.includes(type)) return

	const relevant_props = db
		.prepare<[StructureType], { id: string; dual: string }>(
			`SELECT
				id,
				dual_property_id AS dual
			FROM properties
			WHERE
				type = ?
				AND dual_property_id IS NOT NULL
				AND id != dual_property_id
				AND invariant_under_equivalences = TRUE`
		)
		.all(type)

	const implication_insert = db.prepare(`
		INSERT INTO implications
			(id, type, proof, is_deduced)
		VALUES (?, ?, 'This holds by self-duality.', TRUE)	
	`)

	const assumption_insert = db.prepare(`
		INSERT INTO assumptions
			(implication_id, property_id, type)
		VALUES (?, ?, ?)
	`)

	const conclusion_insert = db.prepare(`
		INSERT INTO conclusions
			(implication_id, property_id, type)
		VALUES (?, ?, ?)
	`)

	for (const p of relevant_props) {
		const implication_id = `self-dual_${p.id}_${type}`
		implication_insert.run(implication_id, type)
		assumption_insert.run(implication_id, p.id, type)
		assumption_insert.run(implication_id, 'self-dual', type)
		conclusion_insert.run(implication_id, p.dual, type)
	}

	devlog(
		`Deduced ${relevant_props.length} ${remove_underscores(type)} implications by self-duality`
	)
}
