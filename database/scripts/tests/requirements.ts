import { db } from './db'
import { type StructureType } from '#shared/config.ts'
import { capitalize, devlog, remove_underscores } from '#shared/utils.ts'

/**
 * Tests that no property lists one of its requirements, including the dualized
 * ones, as a related property, since the property page shows them already.
 */
export function test_requirements_not_related(type: StructureType) {
	const overlaps = db
		.prepare<[StructureType], { property_id: string; requirement: string }>(
			`SELECT DISTINCT r.property_id, r.related_property_id AS requirement
			FROM related_properties r
			INNER JOIN assumptions a
			ON a.property_id = r.property_id AND a.type = r.type
			INNER JOIN implications i
			ON i.id = a.implication_id AND i.is_requirement = TRUE
			INNER JOIN conclusions c
			ON c.implication_id = i.id AND c.property_id = r.related_property_id
			WHERE r.type = ?
			ORDER BY lower(r.property_id), lower(r.related_property_id)`
		)
		.all(type)

	if (overlaps.length) {
		const lines = overlaps.map(
			({ property_id, requirement }) =>
				`❌ Property ${property_id} lists its requirement ${requirement} as related`
		)
		throw new Error(lines.join('\n'))
	}

	devlog(
		`✅ ${capitalize(remove_underscores(type))} properties do not list their requirements as related`
	)
}
