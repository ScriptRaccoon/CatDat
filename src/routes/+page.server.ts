import { error } from '@sveltejs/kit'
import type { StructureType } from '#lib/commons/types.ts'
import { db } from '#lib/server/db.ts'
import { render_nested_text } from '#lib/server/text.ts'
import { history } from '#shared/history.ts'
import { get_property_url } from '#shared/property.utils.ts'
import { count_witnessed_combinations } from '#lib/server/fetchers/witnesses.ts'
import { STRUCTURE_TYPES } from '#shared/config.ts'

const NUMBER_RECENT = 20

export const load = () => {
	const structure_number = db
		.prepare<never[], number>('SELECT COUNT(*) FROM structures')
		.pluck()
		.get()!

	if (!structure_number) {
		error(500, 'Could not load number of structures')
	}

	const property_number = db
		.prepare<never[], number>('SELECT COUNT(*) FROM properties')
		.pluck()
		.get()!

	if (!property_number) {
		error(500, 'Could not load number of properties')
	}

	const implication_number = db
		.prepare<never[], number>(
			'SELECT COUNT(*) FROM implications WHERE is_requirement = FALSE'
		)
		.pluck()
		.get()!

	if (!implication_number) {
		error(500, 'Could not load number of implications')
	}

	const property_proof_number = db
		.prepare<never[], number>('SELECT COUNT(*) FROM property_assignments')
		.pluck()
		.get()!

	if (!property_proof_number) {
		error(500, 'Could not load number of proofs')
	}

	const automated_property_proof_number = db
		.prepare<never[], number>(
			`SELECT COUNT(*) FROM property_assignments WHERE is_deduced = TRUE`
		)
		.pluck()
		.get()!

	if (!automated_property_proof_number) {
		error(500, 'Could not load number of automated proofs')
	}

	const special_proof_number = db
		.prepare<never[], number>(
			`SELECT
				(SELECT COUNT(*) FROM special_object_assignments) +
				(SELECT COUNT(*) FROM special_morphism_assignments)`
		)
		.pluck()
		.get()!

	if (!special_proof_number) {
		error(500, 'Could not load number of proofs of special objects and morphisms')
	}

	const automated_special_proof_number = db
		.prepare<never[], number>(
			`SELECT
				(SELECT COUNT(*) FROM special_object_assignments WHERE is_deduced = TRUE) +
				(SELECT COUNT(*) FROM special_morphism_assignments WHERE is_deduced = TRUE)`
		)
		.pluck()
		.get()!

	if (!automated_special_proof_number) {
		error(
			500,
			'Could not load number of automated proofs of special objects and morphisms'
		)
	}

	const combination_number = STRUCTURE_TYPES.reduce(
		(total, type) => total + count_witnessed_combinations(type),
		0
	)

	if (!combination_number) {
		error(500, 'Could not load number of witnessed combinations')
	}

	const structure_query = db.prepare<
		[string],
		{ id: string; type: StructureType; name: string; notation: string }
	>(`SELECT id, type, name, notation FROM structures WHERE id = ?`)

	const get_structure = (id: string) => structure_query.get(id)!

	const example_structure_ids = [
		'Set',
		'Grp',
		'Man',
		'Delta',
		'Met_oo',
		'free_group',
		'pi_1',
		'normed_completion',
		'Ab_tensor'
	]

	const example_structures = render_nested_text(
		example_structure_ids.map(get_structure)
	)

	const selected_structures = render_nested_text({
		Haus: get_structure('Haus'),
		FinAb: get_structure('FinAb'),
		CompHaus: get_structure('CompHaus'),
		Ban: get_structure('Ban')
	})

	const structure_name_query = db
		.prepare<[string, StructureType], string>(
			`SELECT name FROM structures WHERE id = ? AND type = ?`
		)
		.pluck()

	const recent_structures = history.structures
		.slice(-NUMBER_RECENT)
		.reverse()
		.map(({ type, id }) => ({
			href: `/${type}/${id}`,
			label: structure_name_query.get(id, type)!
		}))

	const recent_properties = history.properties
		.slice(-NUMBER_RECENT)
		.reverse()
		.map(({ type, id }) => ({ href: get_property_url(id, type), label: id }))

	const total_proof_number = property_proof_number + special_proof_number

	const total_automated_proof_number =
		automated_property_proof_number + automated_special_proof_number

	const automated_proof_percentage = Math.round(
		100 * (total_automated_proof_number / total_proof_number)
	)

	return {
		stats: {
			structure_number,
			property_number,
			implication_number,
			property_proof_number,
			special_proof_number,
			combination_number,
			total_proof_number,
			total_automated_proof_number,
			automated_proof_percentage
		},
		example_structures,
		selected_structures,
		recent_structures,
		recent_properties
	}
}
