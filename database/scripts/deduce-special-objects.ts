import { get_client } from '#shared/db.ts'
import { devlog } from '#shared/utils.ts'
import { get_proof_link } from '#shared/property.utils.ts'
import { get_structure_parent_map } from './utils/structures'

const db = get_client({ readonly: false })

export function deduce_special_objects() {
	console.info('\n--- Deduce special objects ---')

	const deduction = db.transaction(() => {
		clear_deduced_special_objects()
		inherit_special_objects_from_parents()
		deduce_special_objects_of_dual_categories()
	})

	deduction()
}

/**
 * Clears deduced special objects
 */
function clear_deduced_special_objects() {
	db.prepare(
		`DELETE FROM special_object_assignments
		WHERE is_deduced = TRUE`
	).run()
}

/**
 * Inherit special object assignments from parent categories
 */
function inherit_special_objects_from_parents() {
	type SpecialObject = { kind: string; description: string; proof: string }

	const parent_map = get_structure_parent_map(db, 'category')

	const get_parent_special_objects = db.prepare<[string], SpecialObject>(
		`SELECT kind, description, proof
		FROM special_object_assignments
		WHERE category_id = ? AND is_deduced = FALSE`
	)

	const insert_special_object = db.prepare(
		`INSERT INTO special_object_assignments (
			category_id, kind, description, proof, is_deduced
		) VALUES (?, ?, ?, ?, TRUE)
		ON CONFLICT (category_id, kind) DO NOTHING`
	)

	let inherited_count = 0

	for (const [category_id, parent_id] of parent_map) {
		if (!parent_id) continue

		const inherited_objects = new Map<string, SpecialObject>()
		let current_id: string | null = parent_id

		while (current_id) {
			const parent_entries = get_parent_special_objects.all(current_id)

			for (const entry of parent_entries) {
				if (!inherited_objects.has(entry.kind)) {
					inherited_objects.set(entry.kind, entry)
				}
			}

			current_id = parent_map.get(current_id) ?? null
		}

		for (const [kind, entry] of inherited_objects) {
			const parent_link = `<a href="/category/${parent_id}">parent category</a>`
			const proof_link = get_proof_link('category', parent_id, kind)
			const proof = `This follows from the ${parent_link} (${proof_link}).`
			const res = insert_special_object.run(
				category_id,
				kind,
				entry.description,
				proof
			)
			inherited_count += res.changes
		}
	}

	devlog(`Inherited ${inherited_count} special objects from parents`)
}

/**
 * Deduce special objects in dual categories.
 * For example, projective objects in C describe injective objects in C^op.
 * We ignore duplicate assignments here because of overlaps
 * with previous deductions.
 */
function deduce_special_objects_of_dual_categories() {
	type DualSpecialObject = {
		category_id: string
		dual_category_id: string
		kind: string
		dual_kind: string
		description: string
	}

	const dual_special_objects = db
		.prepare<[], DualSpecialObject>(
			`SELECT
				s.id AS category_id,
				s.dual_structure_id AS dual_category_id,
				soa.kind,
				so.dual AS dual_kind,
				soa.description
			FROM structures s
			INNER JOIN special_object_assignments soa ON soa.category_id = s.id
			INNER JOIN special_objects so ON so.kind = soa.kind
			WHERE s.type = 'category' AND s.dual_structure_id IS NOT NULL`
		)
		.all()

	const insert_special_object = db.prepare(
		`INSERT INTO special_object_assignments (
			category_id, kind, description, proof, is_deduced
		) VALUES (?, ?, ?, ?, TRUE)
		ON CONFLICT (category_id, kind) DO NOTHING`
	)

	let count = 0

	for (const entry of dual_special_objects) {
		const dual_link = `<a href="/category/${entry.category_id}">dual category</a>`
		const proof_link = get_proof_link('category', entry.category_id, entry.kind)
		const proof = `This follows from the ${dual_link} (${proof_link}).`
		const res = insert_special_object.run(
			entry.dual_category_id,
			entry.dual_kind,
			entry.description,
			proof
		)
		count += res.changes
	}

	devlog(`Deduced ${count} special objects by duality`)
}
