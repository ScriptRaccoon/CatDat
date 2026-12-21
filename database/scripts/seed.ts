import path from 'node:path'
import { get_property_assignments, seed_file, seed_files } from './utils/seed.helpers'
import { get_client } from '#shared/db.ts'
import { STRUCTURE_TYPES, type StructureType, PLURALS } from '#shared/config.ts'
import { capitalize, devlog, encode_url_ID } from '#shared/utils.ts'
import {
	category_yaml_schema,
	config_yaml_schema,
	implications_yaml_schema,
	property_yaml_schema,
	special_morphism_rule_yaml_schema,
	special_object_rule_yaml_schema,
	structure_yaml_schema,
	subcategory_closed_properties_yaml_schema
} from './utils/seed.schemas'
import * as v from 'valibot'
import { check_schema } from './utils/schema'
import { DATA_FOLDER, get_data_folders } from './utils/folders'
import { REQUIREMENT_PROOF } from './utils/implications'
import { record_addition, save_history } from '#shared/history.ts'

const db = get_client({ readonly: false })

seed()

/**
 * Seeds the data recorded in YAML files into the database.
 */
function seed() {
	console.info('\n--- Seed CatDat database ---')

	check_schema()
	clear_all_tables()
	seed_config()

	for (const type of STRUCTURE_TYPES) {
		seed_properties(type)
		seed_implications(type)
		seed_structures(type)
	}

	// universal constructions are category properties and special morphisms
	// are morphism properties, so they are seeded afterwards
	seed_universal_constructions()
	seed_special_morphisms()
	seed_special_morphism_rules()
	seed_special_object_rules()
	seed_special_category_data()

	seed_subcategory_closed_properties()

	save_history()
}

/**
 * Clears all tables in the database. This is done as a first step.
 */
function clear_all_tables() {
	devlog(`\nClear all tables ...`)

	const tx = db.transaction(() => {
		db.pragma('defer_foreign_keys = ON')

		db.prepare(`DELETE FROM special_morphism_rule_assumptions`).run()
		db.prepare(`DELETE FROM special_morphism_rules`).run()
		db.prepare(`DELETE FROM special_morphism_assignments`).run()
		db.prepare(`DELETE FROM special_morphisms`).run()
		db.prepare(`DELETE FROM special_object_rules`).run()
		db.prepare(`DELETE FROM special_object_assignments`).run()
		db.prepare(`DELETE FROM special_objects`).run()
		db.prepare(`DELETE FROM universal_construction_assignments`).run()
		db.prepare(`DELETE FROM universal_constructions`).run()

		db.prepare(`DELETE FROM associated_assumptions`).run()
		db.prepare(`DELETE FROM assumptions`).run()
		db.prepare(`DELETE FROM conclusions`).run()
		db.prepare(`DELETE FROM implications`).run()

		db.prepare(`DELETE FROM property_assignments`).run()
		db.prepare(`DELETE FROM related_properties`).run()
		db.prepare(`DELETE FROM property_keywords`).run()
		db.prepare(`DELETE FROM property_tag_assignments`).run()
		db.prepare(`DELETE FROM property_tags`).run()
		db.prepare(`DELETE FROM properties`).run()

		db.prepare(`DELETE FROM related_structures`).run()
		db.prepare(`DELETE FROM structure_comments`).run()
		db.prepare(`DELETE FROM structure_keywords`).run()
		db.prepare(`DELETE FROM structure_tag_assignments`).run()
		db.prepare(`DELETE FROM structure_tags`).run()
		db.prepare(`DELETE FROM relations`).run()

		db.prepare(`DELETE FROM structures`).run()
		db.prepare(`DELETE FROM associated_structures`).run()
	})

	try {
		tx()
	} catch (err) {
		console.error(`❌ Error clearing data:`, err)
		process.exit(1)
	}
}

/**
 * Seeds the data from the global config file `config.yaml`.
 */
function seed_config() {
	const structure_tag_insert = db.prepare<[string, StructureType]>(
		`INSERT INTO structure_tags (tag, type) VALUES (?, ?)`
	)

	const property_tag_insert = db.prepare<[string, StructureType]>(
		`INSERT INTO property_tags (tag, type) VALUES (?, ?)`
	)

	const relation_insert = db.prepare(
		`INSERT INTO relations (relation, negation, conditional) VALUES (?, ?, ?)`
	)

	const special_object_insert = db.prepare(
		`INSERT INTO special_objects (kind, dual) VALUES (?, ?)`
	)

	function insert_config(config: v.InferOutput<typeof config_yaml_schema>) {
		for (const type of STRUCTURE_TYPES) {
			for (const tag of config.structure_tags) {
				structure_tag_insert.run(tag, type)
			}

			for (const tag of config[`${type}_tags`]) {
				structure_tag_insert.run(tag, type)
			}

			for (const tag of config[`${type}_property_tags`]) {
				property_tag_insert.run(tag, type)
			}
		}

		for (const { relation, negation, conditional } of config.relations) {
			relation_insert.run(relation, negation, conditional)
		}

		for (const { kind, dual } of config.special_objects) {
			special_object_insert.run(kind, dual)
		}
	}

	seed_file(
		db,
		'config',
		path.join(DATA_FOLDER, 'config.yaml'),
		config_yaml_schema,
		insert_config
	)
}

/**
 * Seeds all structures from YAML files of a given type,
 * including their property assignments.
 */
function seed_structures(type: StructureType) {
	const structure_associations = db
		.prepare<
			[StructureType],
			{ label: string; target_type: StructureType; required: 0 | 1 }
		>(
			`SELECT label, target_type, required
			FROM structure_associations WHERE source_type = ?`
		)
		.all(type)

	const structure_insert = db.prepare(
		`INSERT INTO structures (
			id, type, name, notation, alternative_notation, condition,
			description, nlab_link, dual_structure_id,
			parent_structure_id, has_strict_parent
		)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
	)

	const tag_insert = db.prepare(
		`INSERT INTO structure_tag_assignments (structure_id, tag, type)
		VALUES (?, ?, ?)`
	)

	const comment_insert = db.prepare(
		`INSERT INTO structure_comments (structure_id, comment)
		VALUES (?, ?)`
	)

	const keyword_insert = db.prepare(
		`INSERT INTO structure_keywords (structure_id, keyword)
		VALUES (?, ?)`
	)

	const related_insert = db.prepare(
		`INSERT INTO related_structures (structure_id, related_structure_id, type)
		VALUES (?, ?, ?)`
	)

	const property_assignment_insert = db.prepare(
		`INSERT INTO property_assignments (
			structure_id, property_id, type, is_satisfied,
			proof, check_redundancy
		) VALUES (?, ?, ?, ?, ?, ?)`
	)

	const associated_structure_insert = db.prepare(
		`INSERT INTO associated_structures (
			label, source_type, target_type,
			source_structure_id, target_structure_id
		) VALUES (?, ?, ?, ?, ?)`
	)

	function insert_structure(structure: v.InferOutput<typeof structure_yaml_schema>) {
		structure_insert.run(
			structure.id,
			type,
			structure.name,
			structure.notation,
			structure.alternative_notation || null,
			structure.condition || null,
			structure.description,
			structure.nlab_link,
			structure.dual || null,
			structure.parent || null,
			Number(structure.has_strict_parent ?? false)
		)

		record_addition('structures', type, structure.id)

		for (const { label, target_type, required } of structure_associations) {
			if (required && !structure.associated?.[label]) {
				console.error(
					`❌ ${capitalize(type)} "${structure.id}" has no ${label.toString()}`
				)
				process.exit(1)
			}

			if (structure.associated?.[label]) {
				associated_structure_insert.run(
					label,
					type,
					target_type,
					structure.id,
					structure.associated?.[label]
				)
			}
		}

		for (const tag of structure.tags) {
			tag_insert.run(structure.id, tag, type)
		}

		for (const comment of structure.comments ?? []) {
			comment_insert.run(structure.id, comment)
		}

		for (const keyword of structure.keywords ?? []) {
			keyword_insert.run(structure.id, keyword)
		}

		for (const related of structure.related) {
			related_insert.run(structure.id, related, type)
		}

		const property_assignments = get_property_assignments(structure)

		for (const entry of property_assignments) {
			property_assignment_insert.run(
				structure.id,
				entry.property,
				type,
				entry.is_satisfied,
				entry.proof,
				entry.check_redundancy === false ? 0 : 1
			)
		}
	}

	seed_files(
		db,
		PLURALS[type],
		get_data_folders(type).structures,
		structure_yaml_schema,
		insert_structure
	)
}

/**
 * Inserts data of categories that is specific to categories.
 */
function seed_special_category_data() {
	const category_insert = db.prepare(
		`INSERT INTO categories (
	        id, objects, morphisms
		) VALUES (?, ?, ?)`
	)

	const universal_construction_insert = db.prepare(
		`INSERT INTO universal_construction_assignments (
			category_id, kind, description
		) VALUES (?, ?, ?)`
	)

	const special_object_insert = db.prepare(
		`INSERT INTO special_object_assignments (
			category_id, kind, description, proof
		) VALUES (?, ?, ?, ?)`
	)

	const special_morphism_insert = db.prepare(
		`INSERT INTO special_morphism_assignments (
			category_id, kind, description, proof
		) VALUES (?, ?, ?, ?)`
	)

	function insert_category(category: v.InferOutput<typeof category_yaml_schema>) {
		category_insert.run(category.id, category.objects, category.morphisms)

		for (const [kind, entry] of Object.entries(category.universal_constructions)) {
			universal_construction_insert.run(category.id, kind, entry.description)
		}

		for (const [kind, entry] of Object.entries(category.special_objects)) {
			special_object_insert.run(category.id, kind, entry.description, entry.proof)
		}

		for (const [kind, entry] of Object.entries(category.special_morphisms)) {
			special_morphism_insert.run(category.id, kind, entry.description, entry.proof)
		}
	}

	seed_files(
		db,
		'special category data',
		get_data_folders('category').structures,
		category_yaml_schema,
		insert_category
	)
}

/**
 * Seeds the category properties that are inherited by every subcategory.
 */
function seed_subcategory_closed_properties() {
	const property_insert = db.prepare(
		`INSERT INTO subcategory_closed_properties
			(property_id, requires_full, requires_inhabited)
		VALUES (?, ?, ?)`
	)

	function insert_properties(
		properties: v.InferOutput<typeof subcategory_closed_properties_yaml_schema>
	) {
		for (const { property, requires_full, requires_inhabited } of properties) {
			property_insert.run(
				property,
				Number(requires_full),
				Number(requires_inhabited)
			)
		}
	}

	seed_file(
		db,
		'subcategory-closed properties',
		path.join(DATA_FOLDER, 'subcategory-closed-properties.yaml'),
		subcategory_closed_properties_yaml_schema,
		insert_properties
	)
}

/**
 * Seeds all properties of a given type from YAML files.
 */
function seed_properties(type: StructureType) {
	const property_insert = db.prepare(`
		INSERT INTO properties (
			id, type, relation, description,
			nlab_link, dual_property_id,
			invariant_under_equivalences
		) VALUES (?, ?, ?, ?, ?, ?, ?)`)

	const related_insert = db.prepare(
		`INSERT INTO related_properties
			(property_id, related_property_id, type)
		VALUES (?, ?, ?)`
	)

	const tag_insert = db.prepare(
		`INSERT INTO property_tag_assignments
			(property_id, tag, type)
		VALUES (?, ?, ?)`
	)

	const keyword_insert = db.prepare(
		`INSERT INTO property_keywords
			(property_id, type, keyword)
		VALUES (?, ?, ?)`
	)

	const requirement_insert = db.prepare(
		`INSERT INTO implications
			(id, type, proof, is_requirement, check_redundancy)
		VALUES (?, ?, ?, TRUE, FALSE)`
	)

	const assumption_insert = db.prepare(
		`INSERT INTO assumptions
			(implication_id, property_id, type)
		VALUES (?, ?, ?)`
	)

	const conclusion_insert = db.prepare(
		`INSERT INTO conclusions
			(implication_id, property_id, type)
		VALUES (?, ?, ?)`
	)

	function insert_property(property: v.InferOutput<typeof property_yaml_schema>) {
		property_insert.run(
			property.id,
			type,
			property.relation,
			property.description,
			property.nlab_link,
			property.dual,
			Number(property.invariant_under_equivalences)
		)

		record_addition('properties', type, property.id)

		for (const related of property.related) {
			related_insert.run(property.id, related, type)
		}

		for (const tag of property.tags) {
			tag_insert.run(property.id, tag, type)
		}

		for (const keyword of property.keywords ?? []) {
			keyword_insert.run(property.id, type, keyword)
		}

		if (property.requires) {
			const impl_id = `requirements_${type}_${encode_url_ID(property.id)}`
			requirement_insert.run(impl_id, type, REQUIREMENT_PROOF)
			assumption_insert.run(impl_id, property.id, type)

			for (const requirement of property.requires) {
				conclusion_insert.run(impl_id, requirement, type)
			}
		}
	}

	seed_files(
		db,
		`properties of ${PLURALS[type]}`,
		get_data_folders(type).properties,
		property_yaml_schema,
		insert_property
	)
}

/**
 * Seeds all implications of a given type from YAML files.
 */
function seed_implications(type: StructureType) {
	const structure_associations = db
		.prepare<[StructureType], { label: string; target_type: StructureType }>(
			`SELECT label, target_type
			FROM structure_associations WHERE source_type = ?`
		)
		.all(type)

	const implication_insert = db.prepare(
		`INSERT INTO implications (
	        id, type, proof, is_equivalence, check_redundancy, is_undecidable
		) VALUES (?, ?, ?, ?, ?, ?)`
	)

	const assumption_insert = db.prepare(
		`INSERT INTO assumptions (
			implication_id, property_id, type
		) VALUES (?, ?, ?)`
	)

	const conclusion_insert = db.prepare(
		`INSERT INTO conclusions (
			implication_id, property_id, type
		) VALUES (?, ?, ?)`
	)

	const associated_assumption_insert = db.prepare(
		`INSERT INTO associated_assumptions (
			implication_id, label, property_id, type, property_type
		) VALUES (?, ?, ?, ?, ?)`
	)

	function insert_implications(
		implications: v.InferOutput<typeof implications_yaml_schema>
	) {
		for (const impl of implications) {
			implication_insert.run(
				impl.id,
				type,
				impl.proof,
				impl.is_equivalence ? 1 : 0,
				impl.check_redundancy === false ? 0 : 1,
				impl.is_undecidable ? 1 : 0
			)

			for (const assumption of impl.assumptions) {
				assumption_insert.run(impl.id, assumption, type)
			}

			for (const conclusion of impl.conclusions) {
				conclusion_insert.run(impl.id, conclusion, type)
			}

			if (!impl.associated_assumptions) continue

			for (const { label, target_type } of structure_associations) {
				for (const assumption of impl.associated_assumptions[label] ?? []) {
					associated_assumption_insert.run(
						impl.id,
						label,
						assumption,
						type,
						target_type
					)
				}
			}
		}
	}

	seed_files(
		db,
		`${type} implications`,
		get_data_folders(type).implications,
		implications_yaml_schema,
		insert_implications
	)
}

/**
 * Seeds the kinds of universal constructions from the global config file `config.yaml`.
 */
function seed_universal_constructions() {
	const universal_construction_insert = db.prepare(
		`INSERT INTO universal_constructions (kind) VALUES (?)`
	)

	function insert_universal_constructions(
		config: v.InferOutput<typeof config_yaml_schema>
	) {
		for (const kind of config.universal_constructions) {
			universal_construction_insert.run(kind)
		}
	}

	seed_file(
		db,
		'universal constructions',
		path.join(DATA_FOLDER, 'config.yaml'),
		config_yaml_schema,
		insert_universal_constructions
	)
}

/**
 * Seeds the kinds of special morphisms from the global config file `config.yaml`.
 */
function seed_special_morphisms() {
	const special_morphism_insert = db.prepare(
		`INSERT INTO special_morphisms (kind) VALUES (?)`
	)

	function insert_special_morphisms(config: v.InferOutput<typeof config_yaml_schema>) {
		for (const kind of config.special_morphisms) {
			special_morphism_insert.run(kind)
		}
	}

	seed_file(
		db,
		'special morphisms',
		path.join(DATA_FOLDER, 'config.yaml'),
		config_yaml_schema,
		insert_special_morphisms
	)
}

/**
 * Seeds special morphism deduction rules from a YAML file.
 */
function seed_special_morphism_rules() {
	const rule_insert = db.prepare<[string, string, string | null], { id: number }>(
		`INSERT INTO special_morphism_rules
			(kind, description, proof)
		VALUES (?, ?, ?)
		RETURNING id`
	)

	const assumption_insert = db.prepare(
		`INSERT INTO special_morphism_rule_assumptions
			(rule_id, property_id)
		VALUES (?, ?)`
	)

	function insert_rules(
		rules: v.InferOutput<typeof special_morphism_rule_yaml_schema>
	) {
		for (const rule of rules) {
			const { assumptions, kind, description, proof } = rule
			const inserted_rule = rule_insert.get(kind, description, proof ?? null)
			if (!inserted_rule) throw new Error(`Failed to insert rule for ${kind}`)

			for (const assumption of assumptions) {
				assumption_insert.run(inserted_rule.id, assumption)
			}
		}
	}

	seed_file(
		db,
		'special morphism rules',
		path.join(DATA_FOLDER, 'special-morphism-rules.yaml'),
		special_morphism_rule_yaml_schema,
		insert_rules
	)
}

/**
 * Seeds special object deduction rules from a YAML file.
 */
function seed_special_object_rules() {
	const rule_insert = db.prepare(
		`INSERT INTO special_object_rules
			(property_id, kind, description, proof)
		VALUES (?, ?, ?, ?)`
	)

	function insert_rules(rules: v.InferOutput<typeof special_object_rule_yaml_schema>) {
		for (const { property, kind, description, proof } of rules) {
			rule_insert.run(property, kind, description, proof ?? null)
		}
	}

	seed_file(
		db,
		'special object rules',
		path.join(DATA_FOLDER, 'special-object-rules.yaml'),
		special_object_rule_yaml_schema,
		insert_rules
	)
}
