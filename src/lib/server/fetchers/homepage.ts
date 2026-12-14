import { error } from '@sveltejs/kit'
import type { ExampleStructure, StatsExample } from '#lib/commons/types.ts'
import { db } from '#lib/server/db.ts'
import { history } from '#shared/history.ts'
import { get_property_url } from '#shared/property.utils.ts'
import { count_witnessed_combinations } from '#lib/server/fetchers/witnesses.ts'
import { STRUCTURE_TYPES } from '#shared/config.ts'
import {
	get_combination_html,
	get_implication_html
} from '#lib/commons/operator.utils.ts'

const structure_query = db.prepare<[string], ExampleStructure>(
	`SELECT id, type, name, notation FROM structures WHERE id = ?`
)

export function fetch_stats() {
	const structure_number = fetch_count('SELECT COUNT(*) FROM structures', 'structures')

	const property_number = fetch_count('SELECT COUNT(*) FROM properties', 'properties')

	const implication_number = fetch_count(
		'SELECT COUNT(*) FROM implications WHERE is_requirement = FALSE',
		'implications'
	)

	const property_proof_number = fetch_count(
		'SELECT COUNT(*) FROM property_assignments',
		'proofs'
	)

	const automated_property_proof_number = fetch_count(
		'SELECT COUNT(*) FROM property_assignments WHERE is_deduced = TRUE',
		'automated proofs'
	)

	const automated_implication_number = fetch_count(
		'SELECT COUNT(*) FROM implications WHERE is_requirement = FALSE AND is_deduced = TRUE',
		'automated implications'
	)

	const classification_number = fetch_count(
		`SELECT
			(SELECT COUNT(*) FROM special_object_assignments) +
			(SELECT COUNT(*) FROM special_morphism_assignments)`,
		'proofs of special objects and morphisms'
	)

	const automated_classification_number = fetch_count(
		`SELECT
			(SELECT COUNT(*) FROM special_object_assignments WHERE is_deduced = TRUE) +
			(SELECT COUNT(*) FROM special_morphism_assignments WHERE is_deduced = TRUE)`,
		'automated proofs of special objects and morphisms'
	)

	const combination_number = STRUCTURE_TYPES.reduce(
		(total, type) => total + count_witnessed_combinations(type),
		0
	)

	if (combination_number === 0) {
		error(500, 'Found no witnessed combinations in the database')
	}

	const total_proof_number =
		property_proof_number + implication_number + classification_number

	const total_automated_proof_number =
		automated_property_proof_number +
		automated_implication_number +
		automated_classification_number

	const automated_proof_percentage = Math.round(
		100 * (total_automated_proof_number / total_proof_number)
	)

	return {
		structure_number,
		property_number,
		implication_number,
		property_proof_number,
		classification_number,
		combination_number,
		total_proof_number,
		total_automated_proof_number,
		automated_proof_percentage
	}
}

function fetch_count(query: string, description: string): number {
	const count = db.prepare<never[], number>(query).pluck().get()

	if (count === undefined) error(500, `Could not load number of ${description}`)

	if (count === 0) error(500, `Found no ${description} in the database`)

	return count
}

export function fetch_examples() {
	return {
		structures: get_structure_examples(),
		properties: get_property_examples(),
		proofs: get_proof_examples(),
		implications: get_implication_examples(),
		classifications: get_classification_examples(),
		combinations: get_combination_examples()
	}
}

function get_structure_examples(): StatsExample[] {
	const example_structure_ids = [
		'Set',
		'Grp',
		'Man',
		'Met_oo',
		'free_group',
		'pi_1',
		'normed_completion',
		'Ab_tensor'
	]

	return example_structure_ids.map((id) => {
		const structure = get_structure(id)
		return {
			href: `/${structure.type}/${id}`,
			label: structure.notation,
			aria_label: structure.name
		}
	})
}

function get_property_examples(): StatsExample[] {
	return [
		{
			href: '/category-property/cocomplete',
			label: 'cocomplete',
			aria_label: null
		},
		{
			href: '/category-property/Barr-exact',
			label: 'Barr-exact',
			aria_label: null
		},
		{
			href: '/category-property/cartesian_closed',
			label: 'cartesian closed',
			aria_label: null
		},
		{
			href: '/functor-property/left_adjoint',
			label: 'left adjoint',
			aria_label: null
		},
		{
			href: '/functor-property/fully_faithful',
			label: 'fully faithful',
			aria_label: null
		}
	]
}

function get_proof_examples(): StatsExample[] {
	const Ab_fg = get_structure('Ab_fg')
	const Unif = get_structure('Unif')
	const CAlg = get_structure('CAlg(R)')

	return [
		{
			href: '/category/Ab_fg?proof=aleph1-coaccessible',
			label: `${Ab_fg.notation} is ℵ₁-coaccessible`,
			aria_label: `${Ab_fg.name} is ℵ₁-coaccessible`
		},
		{
			href: '/category/Unif?proof=co-Malcev',
			label: `${Unif.notation} is co-Malcev`,
			aria_label: `${Unif.name} is co-Malcev`
		},
		{
			href: '/category/CAlg(R)?proof=product-stable_epimorphisms',
			label: `${CAlg.notation} does not have product-stable epimorphisms`,
			aria_label: `${CAlg.name} does not have product-stable epimorphisms`
		}
	]
}

function get_implication_examples(): StatsExample[] {
	return [
		{
			href: '/category-implication/pullback_implies_Cauchy_complete',
			label: get_implication_html(['pullbacks'], ['Cauchy complete'], false),
			aria_label: null
		},
		{
			href: '/category-implication/regular_balanced_epi-regular',
			label: get_implication_html(['regular', 'balanced'], ['epi-regular'], false),
			aria_label: null
		},
		{
			href: '/functor-implication/reflector_conservative',
			label: get_implication_html(
				['conservative', 'reflector'],
				['equivalence'],
				false
			),
			aria_label: null
		}
	]
}

function get_classification_examples(): StatsExample[] {
	const CompHaus = get_structure('CompHaus')
	const Ban = get_structure('Ban')

	return [
		{
			href: '/category/CompHaus?proof=injective_objects',
			label: `injective objects in ${CompHaus.notation}`,
			aria_label: `injective objects in the ${CompHaus.name}`
		},
		{
			href: '/category/Ban?proof=regular_epimorphism',
			label: `regular epimorphisms in ${Ban.notation}`,
			aria_label: `regular epimorphisms in the ${Ban.name}`
		}
	]
}

function get_combination_examples(): StatsExample[] {
	return [
		{
			href: '/category-search/results?satisfied=subobject_classifier&unsatisfied=initial_object',
			label: get_combination_html('subobject classifier', 'initial object'),
			aria_label: null
		},
		{
			href: '/functor-search/results?satisfied=reflector&unsatisfied=preserves_binary_products',
			label: get_combination_html('reflector', 'preserves binary products'),
			aria_label: null
		}
	]
}

export function fetch_recently_added() {
	const NUMBER_RECENT = 20

	const recent_structures = history.structures
		.slice(-NUMBER_RECENT)
		.reverse()
		.map(({ type, id }) => ({
			href: `/${type}/${id}`,
			label: get_structure(id).name
		}))

	const recent_properties = history.properties
		.slice(-NUMBER_RECENT)
		.reverse()
		.map(({ type, id }) => ({ href: get_property_url(id, type), label: id }))

	return { structures: recent_structures, properties: recent_properties }
}

function get_structure(id: string): ExampleStructure {
	const structure = structure_query.get(id)

	if (!structure) error(500, `Could not find structure "${id}"`)

	return structure
}
