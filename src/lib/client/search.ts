import {
	get_segments,
	get_term_words,
	is_approximate_match,
	is_exact_match,
	remove_dashes
} from './search.utils.ts'

/**
 * Maps an item to its names and keywords, its *terms*.
 */
type GetSearchTerms<T> = (item: T) => { names: string[]; keywords: string[] }

/**
 * A search function returns a list of filtered and sorted items
 * from a query string.
 */
type SearchFunction<T> = (query: string) => T[]

/**
 * Splits the query into segments, separated by whitespace,
 * e.g. "category of finite sets" → "category", "of", "finite", "sets",
 * and returns for each segment the words of the vocabulary (built below)
 * it matches. If a segment matches no word exactly, it likely has a typo,
 * and the approximate matches are returned instead.
 */
function get_matched_words_per_segment(
	query: string,
	vocabulary: string[]
): Set<string>[] {
	return get_segments(query).map((segment_with_dashes) => {
		const segment = remove_dashes(segment_with_dashes)
		let matched_words = vocabulary.filter((word) => is_exact_match(word, segment))
		if (matched_words.length === 0) {
			matched_words = vocabulary.filter((word) =>
				is_approximate_match(word, segment)
			)
		}
		return new Set(matched_words)
	})
}

/**
 * Checks if every query segment, given by the set of words it matches,
 * matches at least one word in some term of an item.
 */
function every_segment_matches(
	matched_words_per_segment: Set<string>[],
	words_per_term: string[][]
): boolean {
	return matched_words_per_segment.every((matched_words) =>
		words_per_term.some((words) => words.some((word) => matched_words.has(word)))
	)
}

/**
 * Computes the fraction of the words of a term that are matched by some
 * query segment, represented by the set of words it matches.
 * We compute this for every term and take the maximum, since a good match
 * for one term of an item is sufficient.
 * Uninformative words (computed below) are not considered; these are words
 * that appear too often across all items.
 */
function get_match_coverage(
	words_per_term: string[][],
	matched_words_per_segment: Set<string>[],
	uninformative_words: Set<string>
): number {
	const is_matched = (word: string) =>
		matched_words_per_segment.some((matched_words) => matched_words.has(word))

	const informative_words_per_term = words_per_term.map((words) =>
		words.filter((word) => !uninformative_words.has(word))
	)

	return Math.max(
		...informative_words_per_term.map((words) =>
			words.length === 0 ? 0 : words.filter(is_matched).length / words.length
		)
	)
}

/**
 * Returns the words that appear in the names of more than half of the items,
 * which are thus discarded from the coverage computation.
 */
function get_uninformative_words(name_words_per_item: string[][]): Set<string> {
	const limit = name_words_per_item.length / 2
	const counts = new Map<string, number>()
	for (const words of name_words_per_item) {
		for (const word of new Set(words)) {
			counts.set(word, (counts.get(word) ?? 0) + 1)
		}
	}
	return new Set([...counts].filter(([, count]) => count > limit).map(([word]) => word))
}

/**
 * Creates the search function for the given items.
 */
export function create_search<T>(
	items: readonly T[],
	get_search_terms: GetSearchTerms<T>
): SearchFunction<T> {
	/**
	 * The doubly nested list of words across all items and their terms.
	 * words_per_term_and_item[i][j] = list of words in term j of item i
	 */
	let words_per_term_and_item: string[][][] = []

	/**
	 * The nested list of words (appearing in names only) across all items.
	 * name_words_per_item[i] = list of name words in item i
	 */
	let name_words_per_item: string[][] = []

	/**
	 * Set of words that appear too often across all items.
	 */
	let uninformative_words = new Set<string>()

	/**
	 * List of all distinct words that appear in some of the items.
	 */
	let vocabulary: string[] = []

	/**
	 * Whether the word lists have been created.
	 */
	let initialized = false

	/**
	 * Returns the doubly nested list of words across all items and their terms.
	 */
	function create_words_per_term_and_item(): string[][][] {
		return items.map((item) => {
			const { names, keywords } = get_search_terms(item)
			const terms = [...names, ...keywords]
			return terms.map(get_term_words)
		})
	}

	/**
	 * Creates various word lists from the given items, used for filtering and sorting.
	 */
	function initialize() {
		words_per_term_and_item = create_words_per_term_and_item()
		name_words_per_item = items.map((item) =>
			get_search_terms(item).names.flatMap(get_term_words)
		)
		uninformative_words = get_uninformative_words(name_words_per_item)
		vocabulary = [...new Set(words_per_term_and_item.flat(2))]
		initialized = true
	}

	return (query: string) => {
		if (!query.trim()) return [...items]

		if (!initialized) initialize()

		const matched_words_per_segment = get_matched_words_per_segment(query, vocabulary)

		return (
			items
				// save indices, which we use to access item data
				.map((item, index) => ({ item, index }))
				// filter for (precise or approximate) matches
				.filter(({ index }) =>
					every_segment_matches(
						matched_words_per_segment,
						words_per_term_and_item[index]
					)
				)
				// compute coverage
				.map(({ item, index }) => ({
					item,
					coverage: get_match_coverage(
						words_per_term_and_item[index],
						matched_words_per_segment,
						uninformative_words
					),
					name_coverage: get_match_coverage(
						[name_words_per_item[index]],
						matched_words_per_segment,
						uninformative_words
					)
				}))
				// sort for best coverage
				.sort(
					(a, b) => b.coverage - a.coverage || b.name_coverage - a.name_coverage
				)
				// extract item
				.map(({ item }) => item)
		)
	}
}
