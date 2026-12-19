import { db } from './db'
import { devlog } from '#shared/utils.ts'

/**
 * Pairs of universal constructions where the first one makes the second one redundant.
 */
const REDUNDANCY_CONFIG = [
	{
		kind: 'subobject classifier',
		redundant_kind: 'regular subobject classifier'
	},
	{
		kind: 'quotient object classifier',
		redundant_kind: 'regular quotient object classifier'
	},
	{
		kind: 'products',
		redundant_kind: 'finite products'
	},
	{
		kind: 'coproducts',
		redundant_kind: 'finite coproducts'
	},
	{
		kind: 'products',
		redundant_kind: 'binary products'
	},
	{
		kind: 'coproducts',
		redundant_kind: 'binary coproducts'
	},
	{
		kind: 'finite products',
		redundant_kind: 'binary products'
	},
	{
		kind: 'finite coproducts',
		redundant_kind: 'binary coproducts'
	}
]

/**
 * Tests that no category has an assigned universal construction
 * that is made redundant by another (deduced or assigned) one.
 */
export function test_no_redundant_universal_constructions() {
	const get_categories = db.prepare<[string, string], { category_id: string }>(
		`SELECT redundant.category_id
		FROM universal_construction_assignments redundant
		INNER JOIN universal_construction_assignments uca
		ON uca.category_id = redundant.category_id
		WHERE
			uca.kind = ?
			AND redundant.kind = ?
			AND redundant.is_deduced = FALSE`
	)

	const violations = REDUNDANCY_CONFIG.flatMap(({ kind, redundant_kind }) =>
		get_categories
			.all(kind, redundant_kind)
			.map(
				({ category_id }) =>
					`❌ Redundant universal construction: ${category_id} has a description of ${kind}, so its description of ${redundant_kind} is redundant.`
			)
	)

	if (violations.length > 0) {
		throw new Error(violations.join('\n'))
	}

	devlog('✅ Universal constructions are not redundant')
}
