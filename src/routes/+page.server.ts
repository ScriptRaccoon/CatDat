import {
	fetch_examples,
	fetch_recently_added,
	fetch_stats
} from '#lib/server/fetchers/homepage.ts'
import { render_nested_text } from '#lib/server/text.ts'

export const load = () => {
	return {
		stats: fetch_stats(),
		examples: render_nested_text(fetch_examples()),
		recent: fetch_recently_added()
	}
}
