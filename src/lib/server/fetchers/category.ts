import type {
	CategoryDefinition,
	SpecialMorphismDB,
	UniversalConstruction,
	StructureShort,
	SpecialObjectDB
} from '#lib/commons/types.ts'
import { db } from '#lib/server/db.ts'
import {
	display_special_morphism,
	display_special_object
} from '#lib/server/transforms.ts'
import { find_covering } from '#lib/server/universal-construction-coverings.ts'
import { error } from '@sveltejs/kit'

export function fetch_category(id: string) {
	const category = db
		.prepare<[string], CategoryDefinition>(
			`SELECT objects, morphisms FROM categories
			WHERE id = ?`
		)
		.get(id)

	if (!category) error(404, `Could not find category with ID '${id}'`)

	const universal_constructions = fetch_universal_constructions(id)

	const special_objects = db
		.prepare<[string], SpecialObjectDB>(
			`SELECT so.kind, soa.description, soa.proof, soa.is_deduced
			FROM special_objects so
			LEFT JOIN special_object_assignments soa
			ON soa.kind = so.kind AND soa.category_id = ?
			ORDER BY so.id`
		)
		.all(id)
		.map(display_special_object)

	const special_morphisms = db
		.prepare<[string], SpecialMorphismDB>(
			`SELECT sm.kind, sma.description, sma.proof, sma.is_deduced
			FROM special_morphisms sm
			LEFT JOIN special_morphism_assignments sma
			ON sma.kind = sm.kind AND sma.category_id = ?
			ORDER BY sm.id`
		)
		.all(id)
		.map(display_special_morphism)

	return {
		type: 'category' as const,
		...category,
		universal_constructions,
		special_objects,
		special_morphisms
	}
}

/**
 * Returns the universal constructions that exist in a category, i.e. the
 * corresponding property is satisfied. Those without a description are
 * only included if no other description covers them.
 */
function fetch_universal_constructions(category_id: string) {
	const constructions = db
		.prepare<[string], UniversalConstruction>(
			`SELECT uc.kind, uca.description
			FROM universal_constructions uc
			INNER JOIN property_assignments pa ON pa.property_id = uc.kind
			LEFT JOIN universal_construction_assignments uca
			ON uca.category_id = pa.structure_id AND uca.kind = uc.kind
			WHERE pa.structure_id = ? AND pa.is_satisfied = TRUE
			ORDER BY uc.id`
		)
		.all(category_id)

	const described_kinds = new Set(
		constructions.filter((c) => c.description !== null).map((c) => c.kind)
	)

	return constructions.filter(
		(c) => c.description !== null || !find_covering(c.kind, described_kinds)
	)
}

export function fetch_categories_with_missing_universal_constructions() {
	const categories = db
		.prepare<never[], StructureShort>(
			`SELECT id, name FROM structures
			WHERE type = 'category'
			ORDER BY lower(name)`
		)
		.all()

	return categories
		.map((category) => {
			const constructions = fetch_universal_constructions(category.id)
			const count = constructions.filter((c) => c.description === null).length
			return { ...category, count }
		})
		.filter(({ count }) => count > 0)
}

export function fetch_categories_with_missing_morphisms() {
	return db
		.prepare<never[], StructureShort & { count: number }>(
			`SELECT
				s.id,
				s.name,
				COUNT(*) AS count
			FROM structures s
			JOIN special_morphisms sm
			LEFT JOIN special_morphism_assignments sma
			ON sma.category_id = s.id AND sma.kind = sm.kind
			WHERE s.type = 'category' AND sma.kind IS NULL
			GROUP BY s.id
			ORDER BY lower(s.name)`
		)
		.all()
}

export function fetch_categories_with_missing_special_objects() {
	return db
		.prepare<never[], StructureShort & { count: number }>(
			`SELECT
				s.id,
				s.name,
				COUNT(*) AS count
			FROM structures s
			JOIN special_objects so
			LEFT JOIN special_object_assignments soa
			ON soa.category_id = s.id AND soa.kind = so.kind
			WHERE s.type = 'category' AND soa.kind IS NULL
			GROUP BY s.id
			ORDER BY lower(s.name)`
		)
		.all()
}
