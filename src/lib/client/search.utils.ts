/**
 * Transforms to lowercase and removes accents and apostrophes, so that e.g.
 * "Malcev" matches "Mal'cev" and ℵ₁ becomes ℵ1
 */
function normalize(text: string) {
	return text
		.toLowerCase()
		.normalize('NFKD')
		.replace(/[\p{M}'’]/gu, '')
}

/**
 * Splits a text into segments: substrings separated by whitespace.
 * e.g. "category of fields" → ["category", "of", "fields"]
 */
export function get_segments(text: string) {
	return normalize(text).split(/\s+/).filter(Boolean)
}

/**
 * Splits a segment into words: the maximal runs of Unicode letters and digits.
 * e.g. "pseudo-metric" → ["pseudo", "metric"]
 */
function get_segment_words(segment: string) {
	return segment.split(/[^\p{L}\p{N}]+/u).filter(Boolean)
}

/**
 * Given a term (i.e., either a name or a keyword of an item),
 * returns the words in all segments of the term.
 * If a segment has multiple words, the compound word is added
 * as well, e.g. "pseudo-metric" yields "pseudo", "metric", "pseudometric".
 */
export function get_term_words(term: string): string[] {
	const segments = get_segments(term)
	const term_words: string[] = []
	for (const segment of segments) {
		const segment_words = get_segment_words(segment)
		term_words.push(...segment_words)
		if (segment_words.length > 1) {
			const compound = segment_words.join('')
			term_words.push(compound)
		}
	}
	return term_words
}

/**
 * Removes all dashes from a string.
 */
export function remove_dashes(text: string) {
	return text.replace(/\p{Pd}/gu, '')
}

/**
 * Returns the singular of a word with a plural "s": "families" becomes
 * "family" and "coproducts" becomes "coproduct", while "class" and "radius"
 * stay as they are. This is a simplified version of the "S stemmer" from
 * D. Harman, How effective is suffixing?, J. Amer. Soc. Inform. Sci. 42
 * (1991), 7–15.
 */
function get_singular(word: string) {
	if (word.length < 4) return word
	if (/[^ae]ies$/.test(word)) return word.slice(0, -3) + 'y'
	if (/[^us]s$/.test(word)) return word.slice(0, -1)
	return word
}

/**
 * Checks if a word starts with a segment, possibly in singular form.
 */
export function is_exact_match(word: string, segment: string): boolean {
	return (
		word.startsWith(segment) || get_singular(word).startsWith(get_singular(segment))
	)
}

/**
 * Returns the edit distance of two words if it is at most the given maximum,
 * and otherwise a larger number. The algorithm is explained at
 * https://en.wikipedia.org/wiki/Levenshtein_distance#Computation
 */
function get_edit_distance(a: string, b: string, max: number) {
	if (Math.abs(a.length - b.length) > max) return max + 1

	// distances[i][j] = edit distance of a[0...i-1] and b[0...j-1]
	const distances: number[][] = Array.from({ length: a.length + 1 }, () => [])

	for (let i = 0; i <= a.length; i++) distances[i][0] = i // delete all letters

	for (let j = 0; j <= b.length; j++) distances[0][j] = j // insert all letters

	for (let i = 1; i <= a.length; i++) {
		for (let j = 1; j <= b.length; j++) {
			distances[i][j] = Math.min(
				distances[i - 1][j] + 1, // delete the letter of a
				distances[i][j - 1] + 1, // insert the letter of b
				distances[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1) // replace or keep the letter
			)
		}
		if (Math.min(...distances[i]) > max) return max + 1
	}

	return distances[a.length][b.length]
}

/**
 * Checks if a word approximately matches a segment,
 * i.e. that their edit distance is not too large. We exclude
 * short segments, since otherwise too many words would match.
 */
export function is_approximate_match(word: string, segment: string) {
	const max_distance = segment.length <= 7 ? 1 : 2
	return (
		segment.length >= 4 &&
		get_edit_distance(segment, word, max_distance) <= max_distance
	)
}
