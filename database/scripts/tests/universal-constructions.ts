import { db } from './db'
import { devlog } from '#shared/utils.ts'

/**
 * Universal constructions together with the universal constructions they make redundant.
 * This is not only about deduction: for example, the initial object is deliberately
 * described even when the coproducts are described.
 */
const REDUNDANCY_CONFIG: { kind: string; redundant_kinds: string[] }[] = [
	{
		kind: 'subobject classifier',
		redundant_kinds: ['regular subobject classifier']
	},
	{
		kind: 'quotient object classifier',
		redundant_kinds: ['regular quotient object classifier']
	},
	{
		kind: 'products',
		redundant_kinds: [
			'countable products',
			'non-empty products',
			'finite products',
			'binary products'
		]
	},
	{
		kind: 'coproducts',
		redundant_kinds: [
			'countable coproducts',
			'non-empty coproducts',
			'finite coproducts',
			'binary coproducts'
		]
	},
	{
		kind: 'countable products',
		redundant_kinds: ['finite products', 'binary products']
	},
	{
		kind: 'countable coproducts',
		redundant_kinds: ['finite coproducts', 'binary coproducts']
	},
	{
		kind: 'non-empty products',
		redundant_kinds: ['binary products']
	},
	{
		kind: 'non-empty coproducts',
		redundant_kinds: ['binary coproducts']
	},
	{
		kind: 'finite products',
		redundant_kinds: ['binary products']
	},
	{
		kind: 'finite coproducts',
		redundant_kinds: ['binary coproducts']
	}
]

/**
 * Tests that no category has an assigned universal construction
 * that is made redundant by another (deduced or assigned) one.
 */
export function test_no_redundant_universal_constructions() {
	const get_categories = db
		.prepare<[string, string], string>(
			`SELECT redundant.category_id
			FROM universal_construction_assignments redundant
			INNER JOIN universal_construction_assignments uca
			ON uca.category_id = redundant.category_id
			WHERE
				uca.kind = ?
				AND redundant.kind = ?
				AND redundant.is_deduced = FALSE`
		)
		.pluck()

	const violations = REDUNDANCY_CONFIG.flatMap(({ kind, redundant_kinds }) =>
		redundant_kinds.flatMap((redundant_kind) =>
			get_categories
				.all(kind, redundant_kind)
				.map(
					(category_id) =>
						`❌ Redundant universal construction: ${category_id} has a description of ${kind}, so its description of ${redundant_kind} is redundant.`
				)
		)
	)

	if (violations.length > 0) {
		throw new Error(violations.join('\n'))
	}

	devlog('✅ Universal constructions are not redundant')
}
