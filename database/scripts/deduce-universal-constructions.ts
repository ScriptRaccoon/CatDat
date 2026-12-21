import { get_client } from '#shared/db.ts'
import { devlog } from '#shared/utils.ts'
import { get_structure_parent_map } from './utils/structures'

const db = get_client({ readonly: false })

export function deduce_universal_constructions() {
	console.info('\n--- Deduce universal constructions ---')
	clear_deduced_universal_constructions()
	inherit_universal_constructions_from_parents()
	deduce_universal_constructions_of_dual_categories()
}

/**
 * Clears deduced universal constructions
 */
function clear_deduced_universal_constructions() {
	db.prepare(
		`DELETE FROM universal_construction_assignments WHERE is_deduced = TRUE`
	).run()
}

/**
 * Inherit universal construction assignments from parent categories
 */
function inherit_universal_constructions_from_parents() {
	type UniversalConstruction = { kind: string; description: string }

	const parent_map = get_structure_parent_map(db, 'category')

	const get_parent_universal_constructions = db.prepare<
		[string],
		UniversalConstruction
	>(
		`SELECT kind, description FROM universal_construction_assignments
		WHERE category_id = ? AND is_deduced = FALSE`
	)

	const insert_universal_construction = db.prepare(
		`INSERT INTO universal_construction_assignments (
			category_id, kind, description, is_deduced
		) VALUES (?, ?, ?, TRUE)
		ON CONFLICT (category_id, kind) DO NOTHING`
	)

	let inherited_count = 0

	for (const [category_id, parent_id] of parent_map) {
		const inherited_universal_constructions = new Map<string, UniversalConstruction>()
		let current_id = parent_id

		while (current_id) {
			const parent_entries = get_parent_universal_constructions.all(current_id)

			for (const entry of parent_entries) {
				if (!inherited_universal_constructions.has(entry.kind)) {
					inherited_universal_constructions.set(entry.kind, entry)
				}
			}

			current_id = parent_map.get(current_id) ?? null
		}

		for (const [kind, entry] of inherited_universal_constructions) {
			const res = insert_universal_construction.run(
				category_id,
				kind,
				entry.description
			)
			inherited_count += res.changes
		}
	}

	devlog(`Inherited ${inherited_count} universal constructions from parents`)
}

/**
 * Deduce universal constructions in dual categories.
 * For example, initial objects in C describe the terminal objects in C^op.
 */
function deduce_universal_constructions_of_dual_categories() {
	const res = db
		.prepare(
			`INSERT INTO universal_construction_assignments (
                category_id,
                kind,
                description,
                is_deduced
            )
            SELECT
                s.dual_structure_id,
                p.dual_property_id,
                uca.description,
                TRUE
            FROM structures s
            INNER JOIN universal_construction_assignments uca ON uca.category_id = s.id
            INNER JOIN properties p ON p.id = uca.kind AND p.type = 'category'
            WHERE s.type = 'category'
                AND s.dual_structure_id IS NOT NULL
                AND p.dual_property_id IS NOT NULL`
		)
		.run()

	devlog(`Deduced ${res.changes} universal constructions by duality`)
}
