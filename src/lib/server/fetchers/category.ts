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
import { error } from '@sveltejs/kit'

export function fetch_category(id: string) {
	const category = db
		.prepare<[string], CategoryDefinition>(
			`SELECT objects, morphisms FROM categories
			WHERE id = ?`
		)
		.get(id)

	if (!category) error(404, `Could not find category with ID '${id}'`)

	const universal_constructions = db
		.prepare<[string], UniversalConstruction>(
			`SELECT uca.kind, uca.description
			FROM universal_construction_assignments uca
			INNER JOIN universal_constructions uc
			ON uc.kind = uca.kind
			WHERE uca.category_id = ?
			ORDER BY uc.id`
		)
		.all(id)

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
