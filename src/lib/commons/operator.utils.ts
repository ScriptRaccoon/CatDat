const OPERATORS = {
	and: {
		symbol: '∧',
		label: 'and'
	},
	not: {
		symbol: '¬',
		label: 'not'
	},
	implies: {
		symbol: '⟹',
		label: 'implies'
	},
	equivalent: {
		symbol: '⟺',
		label: 'is equivalent to'
	},
	indistinguishable: {
		symbol: '≈',
		label: 'is indistinguishable from'
	}
}

/**
 * Returns the HTML of an operator, for example in an implication, which is
 * styled in app.css.
 */
export function get_operator_html(operator: keyof typeof OPERATORS) {
	const { symbol, label } = OPERATORS[operator]
	return `<span class="operator" role="img" aria-label="${label}">${symbol}</span>`
}

/**
 * Returns the HTML of an implication formula, such as "p ∧ q ⟹ r".
 */
export function get_implication_html(
	assumptions: string[],
	conclusions: string[],
	is_equivalence: boolean
) {
	const and = ` ${get_operator_html('and')} `
	const arrow = get_operator_html(is_equivalence ? 'equivalent' : 'implies')
	return `${assumptions.join(and)} ${arrow} ${conclusions.join(and)}`
}

/**
 * Returns the HTML of a combination of properties p ∧ ¬q.
 */
export function get_combination_html(satisfied: string, unsatisfied: string) {
	return `${satisfied} ${get_operator_html('and')} ${get_operator_html('not')}${unsatisfied}`
}
