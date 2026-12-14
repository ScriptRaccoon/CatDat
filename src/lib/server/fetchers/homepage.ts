import { error } from '@sveltejs/kit'
import type { ExampleStructure } from '#lib/commons/types.ts'
import { db } from '#lib/server/db.ts'
import { history } from '#shared/history.ts'
import { get_property_url } from '#shared/property.utils.ts'
import { count_witnessed_combinations } from '#lib/server/fetchers/witnesses.ts'
import { STRUCTURE_TYPES } from '#shared/config.ts'

const NUMBER_RECENT = 20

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

const selected_structure_ids = ['Ab_fg', 'Unif', 'CAlg(R)', 'CompHaus', 'Ban'] as const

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

	const special_proof_number = fetch_count(
		`SELECT
			(SELECT COUNT(*) FROM special_object_assignments) +
			(SELECT COUNT(*) FROM special_morphism_assignments)`,
		'proofs of special objects and morphisms'
	)

	const automated_special_proof_number = fetch_count(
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

	const total_proof_number = property_proof_number + special_proof_number

	const total_automated_proof_number =
		automated_property_proof_number + automated_special_proof_number

	const automated_proof_percentage = Math.round(
		100 * (total_automated_proof_number / total_proof_number)
	)

	return {
		structure_number,
		property_number,
		implication_number,
		property_proof_number,
		special_proof_number,
		combination_number,
		total_proof_number,
		total_automated_proof_number,
		automated_proof_percentage
	}
}

export function fetch_example_structures() {
	return example_structure_ids.map(get_structure)
}

export function fetch_selected_structures() {
	return Object.fromEntries(
		selected_structure_ids.map((id) => [id, get_structure(id)])
	) as Record<(typeof selected_structure_ids)[number], ExampleStructure>
}

export function fetch_recently_added() {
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

function fetch_count(query: string, description: string): number {
	const count = db.prepare<never[], number>(query).pluck().get()

	if (count === undefined) error(500, `Could not load number of ${description}`)

	if (count === 0) error(500, `Found no ${description} in the database`)

	return count
}

function get_structure(id: string): ExampleStructure {
	const structure = structure_query.get(id)

	if (!structure) error(500, `Could not find structure "${id}"`)

	return structure
}
