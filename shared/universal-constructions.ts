/**
 * Maps a universal construction to the lists of universal constructions
 * whose descriptions together already describe it. For example, finite products
 * are described by a terminal object and binary products. This is not the same as
 * deduction: for example, the terminal object is deliberately described even when
 * the products are described, and exponentials do not describe binary products.
 */
const COVERINGS: Record<string, string[][]> = {
	'products': [['terminal object', 'non-empty products']],
	'coproducts': [['initial object', 'non-empty coproducts']],
	'countable products': [['products'], ['terminal object', 'non-empty products']],
	'countable coproducts': [['coproducts'], ['initial object', 'non-empty coproducts']],
	'non-empty products': [['products']],
	'non-empty coproducts': [['coproducts']],
	'finite products': [
		['products'],
		['countable products'],
		['terminal object', 'non-empty products'],
		['terminal object', 'binary products']
	],
	'finite coproducts': [
		['coproducts'],
		['countable coproducts'],
		['initial object', 'non-empty coproducts'],
		['initial object', 'binary coproducts']
	],
	'binary products': [
		['products'],
		['countable products'],
		['non-empty products'],
		['finite products']
	],
	'binary coproducts': [
		['coproducts'],
		['countable coproducts'],
		['non-empty coproducts'],
		['finite coproducts']
	],
	'regular subobject classifier': [['subobject classifier']],
	'regular quotient object classifier': [['quotient object classifier']]
}

/**
 * Returns the universal constructions whose descriptions already describe the given one,
 * or null if there are none among the described ones.
 */
export function find_covering(kind: string, described_kinds: Set<string>) {
	const coverings = COVERINGS[kind] ?? []
	return (
		coverings.find((covering) => covering.every((k) => described_kinds.has(k))) ??
		null
	)
}
