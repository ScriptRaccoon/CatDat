import {
	fetch_example_structures,
	fetch_recently_added,
	fetch_selected_structures,
	fetch_stats
} from '#lib/server/fetchers/homepage.ts'
import { render_nested_text } from '#lib/server/text.ts'

export const load = () => {
	return {
		stats: fetch_stats(),
		examples: render_nested_text(fetch_example_structures()),
		selected: render_nested_text(fetch_selected_structures()),
		recent: fetch_recently_added()
	}
}
