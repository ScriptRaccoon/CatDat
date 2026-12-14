export function is_string_array(arr: unknown): arr is string[] {
	return Array.isArray(arr) && arr.every((el) => typeof el === 'string')
}

export function is_object(obj: unknown): obj is Record<string, unknown> {
	return obj != null && obj.constructor.name === 'Object'
}

/**
 * Recursively sorts arrays of strings and the keys of objects alphabetically.
 */
export function deep_sort(data: unknown): unknown {
	const { compare } = new Intl.Collator('en')
	if (is_string_array(data)) return data.toSorted(compare)
	if (Array.isArray(data)) return data.map(deep_sort)
	if (is_object(data)) {
		return Object.fromEntries(
			Object.entries(data)
				.toSorted(([a], [b]) => compare(a, b))
				.map(([key, value]) => [key, deep_sort(value)])
		)
	}
	return data
}

export function are_equal_sets<T>(a: Set<T>, b: Set<T>) {
	return a.size === b.size && [...a].every((el) => b.has(el))
}

export function are_equal_lists(a: string[], b: string[]) {
	return a.length === b.length && a.every((value, i) => value === b[i])
}

export function is_subset<T>(a: Set<T>, b: Set<T>, options?: { exception: T }) {
	for (const x of a) {
		if (x !== options?.exception && !b.has(x)) return false
	}
	return true
}

export function are_disjoint<T, S>(lists: T[][], transform: (x: T) => S) {
	for (let i = 0; i < lists.length; i++) {
		const a = lists[i].map(transform)
		for (let j = i + 1; j < lists.length; j++) {
			const b = lists[j].map(transform)
			if (a.some((x) => b.includes(x))) return false
		}
	}
	return true
}

export const sleep = (delay: number) => new Promise<void>((res) => setTimeout(res, delay))

export function capitalize(txt: string) {
	return txt[0].toUpperCase() + txt.slice(1)
}

export function pluralize(count: number, forms: { one: string; other: string }) {
	const word = count === 1 ? forms.one : forms.other
	return word.replace('{count}', String(count))
}

export function remove_underscores(txt: string) {
	return txt.replaceAll('_', ' ')
}

/**
 * Formats a row except the given column as JSON, shortening long texts
 */
export function format_row(row: Record<string, unknown>, excluded_column: string) {
	const entries = Object.entries(row)
		.filter(([column]) => column !== excluded_column)
		.map(([column, value]) =>
			typeof value === 'string' && value.length > 40
				? [column, value.slice(0, 40) + '…']
				: [column, value]
		)
	return JSON.stringify(Object.fromEntries(entries), null, '\t')
}

export function parse_json_set<T>(json: string): Set<T> {
	return new Set(JSON.parse(json))
}

export function parse_nested_json_set<T>(json: string): Partial<Record<string, Set<T>>> {
	const obj = JSON.parse(json)
	const result: Partial<Record<string, Set<T>>> = {}
	for (const key in obj) {
		result[key] = parse_json_set(obj[key])
	}
	return result
}

export function to_placeholders(arr: string[]): string {
	return `(${arr.map(() => '?').join(', ')})`
}

export function strip_math(s: string) {
	return s.replaceAll('$', '')
}

export function add_math(s: string) {
	return `$${s}$`
}

export function devlog(msg: string) {
	if (!process.env.CI) console.info(msg)
}

/**
 * Pairs [original, encoded] of the replacements in URL IDs.
 */
const URL_ID_REPLACEMENTS: [string, string][] = [
	[' ', '_'],
	['ℵ₀', 'aleph0'],
	['ℵ₁', 'aleph1'],
	['ℵ₂', 'aleph2']
]

/**
 * Encodes an ID (of a property, special object, special morphism, ...) for use in a URL.
 */
export function encode_url_ID(id: string): string {
	let encoded = id
	for (const [original, replacement] of URL_ID_REPLACEMENTS) {
		encoded = encoded.replaceAll(original, replacement)
	}
	return encoded
}

/**
 * Decodes an ID that was encoded with encode_url_ID.
 */
export function decode_url_ID(str: string): string {
	let decoded = str
	for (const [original, replacement] of URL_ID_REPLACEMENTS) {
		decoded = decoded.replaceAll(replacement, original)
	}
	return decoded
}
