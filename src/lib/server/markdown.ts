import MarkdownIt from 'markdown-it'
import matter from 'gray-matter'
import { MATH_REGEX, render_formula } from './formulas'
import { keep_scroll_on_proof_links } from './text'
import path from 'node:path'
import fs from 'node:fs'
import { THEOREM_ENVIRONMENT_REGEX, to_anchor_id } from '#shared/content.ts'

const md = new MarkdownIt({ html: true })

// add id attribute to each heading
md.renderer.rules.heading_open = (tokens, idx, options, _, self) => {
	const token = tokens[idx + 1]
	const text =
		token?.children
			?.filter((t) => t.type === 'text')
			.map((t) => t.content)
			.join('') ?? ''
	tokens[idx].attrSet('id', to_anchor_id(text))
	return self.renderToken(tokens, idx, options)
}

// open external links and links to static images in new tab
md.renderer.rules.link_open = (tokens, idx, options, _, self) => {
	const token = tokens[idx]

	const href_index = token.attrIndex('href')
	if (href_index >= 0) {
		const href = String(token.attrs?.[href_index]?.[1])

		if (/^(https?:\/\/|\/img\/)/.test(href)) {
			token.attrSet('target', '_blank')
		}
	}

	return self.renderToken(tokens, idx, options)
}

// add structure, classes, and an anchor ID to theorem environments
md.block.ruler.before(
	'fence',
	'theorem_environment',
	(state, start_line, end_line, silent) => {
		const start = state.bMarks[start_line] + state.tShift[start_line]
		const max = state.eMarks[start_line]
		const line = state.src.slice(start, max).trim()

		const title = line.match(THEOREM_ENVIRONMENT_REGEX)?.[1]
		if (!title) return false

		let next_line = start_line + 1

		while (next_line < end_line) {
			const nStart = state.bMarks[next_line] + state.tShift[next_line]
			const nEnd = state.eMarks[next_line]
			const text = state.src.slice(nStart, nEnd).trim()

			if (text === ':::') break
			next_line++
		}

		if (silent) return true

		const open = state.push('html_block', '', 0)
		open.content = `<div class="theorem" id="${to_anchor_id(title)}"><span class="theorem-title">${title}.</span> `

		state.md.block.tokenize(state, start_line + 1, next_line)

		const close = state.push('html_block', '', 0)
		close.content = `</div>`

		state.line = next_line + 1
		return true
	}
)

// add proof environments
md.block.ruler.before(
	'fence',
	'proof_environment',
	(state, start_line, end_line, silent) => {
		const start = state.bMarks[start_line] + state.tShift[start_line]
		const max = state.eMarks[start_line]
		const line = state.src.slice(start, max).trim()

		if (!/^:::\s*Proof$/i.test(line)) return false

		let next_line = start_line + 1

		while (next_line < end_line) {
			const nStart = state.bMarks[next_line] + state.tShift[next_line]
			const nEnd = state.eMarks[next_line]
			const text = state.src.slice(nStart, nEnd).trim()

			if (text === ':::') break
			next_line++
		}

		if (silent) return true

		const open = state.push('html_block', '', 0)
		open.content = `<div class="proof">`

		const token_start = state.tokens.length

		state.md.block.tokenize(state, start_line + 1, next_line)

		const proof_tokens = state.tokens.slice(token_start)

		const first_inline = proof_tokens.find((token) => token.type === 'inline')

		const last_inline = [...proof_tokens].findLast((token) => token.type === 'inline')

		if (first_inline) {
			first_inline.content = `<span class="proof-title">Proof.</span> ${first_inline.content}`
		}

		if (last_inline) {
			last_inline.content += ` <span class="qed">${render_formula('\\square')}</span><span class="qed-clear"></span>`
		}

		const close = state.push('html_block', '', 0)
		close.content = `</div>`

		state.line = next_line + 1
		return true
	}
)

/**
 * Replaces the math formulas in a markdown text with placeholders and
 * returns a dictionary with the rendered formulas. The placeholder of an
 * inline formula also replaces the punctuation directly after it, which
 * is rendered with the formula.
 */
function preprocess_math(content: string) {
	const formulas: Record<string, string> = {}

	const with_placeholders = content.replace(
		MATH_REGEX,
		(_, display_formula, inline_formula, suffix) => {
			const placeholder = `@@MATH-${Object.keys(formulas).length}@@`

			formulas[placeholder] =
				display_formula === undefined
					? render_formula(inline_formula, { displayMode: false }, suffix)
					: render_formula(display_formula, { displayMode: true })

			return placeholder
		}
	)

	return { processed_content: with_placeholders, formulas }
}

/**
 * Replaces the placeholders with the rendered formulas.
 */
function postprocess_math(html: string, formulas: Record<string, string>) {
	for (const [placeholder, rendered] of Object.entries(formulas)) {
		html = html.replaceAll(placeholder, rendered)
	}
	return html
}

/**
 * Replaces SVG placeholders with file contents
 */
function insert_svg(content: string) {
	const regex = /@@@SVG:([^@]+)@@@/g

	return content.replace(regex, (_, src: string) => {
		if (!src.startsWith('/')) return ''

		const svg_path = path.resolve(`static${src}`)
		return fs.readFileSync(svg_path, 'utf8')
	})
}

/**
 * Renders markdown content and formulas of a given string
 */
function render_content<T = Record<string, unknown>>(
	txt: string
): { meta_data: T; html: string } {
	const { data, content } = matter(txt)

	const { processed_content, formulas } = preprocess_math(content)

	const html = keep_scroll_on_proof_links(md.render(processed_content))

	const html_with_formulas = postprocess_math(html, formulas)

	const html_with_svg = insert_svg(html_with_formulas)

	return { meta_data: data as T, html: html_with_svg }
}

type ContentMetaData = {
	title: string
	description: string
}

/**
 * Returns the rendered content of a markdown file
 */
export function get_rendered_content(id: string) {
	const file_path = path.resolve('content', `${id}.md`)

	if (!fs.existsSync(file_path)) return null

	const txt = fs.readFileSync(file_path, 'utf8')

	return render_content<ContentMetaData>(txt)
}

/**
 * Returns the list of metadata of content pages
 */
export function get_content_pages() {
	return fs
		.readdirSync(path.resolve('content'))
		.filter((file) => file.endsWith('.md'))
		.map((file) => {
			const id = path.basename(file, '.md')
			const txt = fs.readFileSync(path.resolve('content', file), 'utf8')
			const data = matter(txt).data as ContentMetaData
			return { ...data, id }
		})
		.sort((p, q) => p.title.localeCompare(q.title, 'en', { sensitivity: 'base' }))
}
