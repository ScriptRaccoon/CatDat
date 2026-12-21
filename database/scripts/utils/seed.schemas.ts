import { are_disjoint } from '#shared/utils.ts'
import * as v from 'valibot'

const distinct_strings_schema = v.pipe(
	v.array(v.string()),
	v.check(
		(values) => new Set(values).size === values.length,
		'Values must be pairwise distinct.'
	)
)

export const config_yaml_schema = v.strictObject({
	structure_tags: distinct_strings_schema,
	category_tags: distinct_strings_schema,
	functor_tags: distinct_strings_schema,
	morphism_tags: distinct_strings_schema,
	symmetric_monoidal_category_tags: distinct_strings_schema,

	category_property_tags: distinct_strings_schema,
	functor_property_tags: distinct_strings_schema,
	morphism_property_tags: distinct_strings_schema,
	symmetric_monoidal_category_property_tags: distinct_strings_schema,

	relations: v.array(
		v.strictObject({
			relation: v.string(),
			negation: v.string(),
			conditional: v.string()
		})
	),

	universal_constructions: distinct_strings_schema,

	special_objects: v.array(
		v.strictObject({
			kind: v.string(),
			dual: v.string()
		})
	),

	special_morphisms: distinct_strings_schema
})

export const special_morphism_rule_yaml_schema = v.array(
	v.strictObject({
		assumptions: v.pipe(distinct_strings_schema, v.minLength(1)),
		kind: v.string(),
		description: v.string(),
		proof: v.optional(v.string())
	})
)

export const special_object_rule_yaml_schema = v.array(
	v.strictObject({
		property: v.string(),
		kind: v.string(),
		description: v.string(),
		proof: v.optional(v.string())
	})
)

export const subcategory_closed_properties_yaml_schema = v.array(
	v.strictObject({
		property: v.string(),
		requires_full: v.optional(v.boolean(), false),
		requires_inhabited: v.optional(v.boolean(), false)
	})
)

const property_entry_schema = v.strictObject({
	property: v.string(),
	proof: v.string(),
	check_redundancy: v.optional(v.literal(false))
})

export const structure_yaml_schema = v.pipe(
	v.object({
		id: v.string(),
		name: v.string(),
		notation: v.string(),
		alternative_notation: v.optional(v.string()),
		condition: v.optional(v.string()),
		description: v.string(),
		nlab_link: v.nullable(v.string()),
		keywords: v.optional(distinct_strings_schema),
		tags: v.pipe(distinct_strings_schema, v.minLength(1)),
		related: distinct_strings_schema,
		dual: v.optional(v.string()),
		parent: v.optional(v.string()),
		has_strict_parent: v.optional(v.boolean()),
		associated: v.optional(v.record(v.string(), v.nullable(v.string()))),
		satisfied_properties: v.array(property_entry_schema),
		unsatisfied_properties: v.array(property_entry_schema),
		undecidable_properties: v.optional(v.array(property_entry_schema)),
		comments: v.optional(v.array(v.string()))
	}),
	v.check(
		(structure) =>
			are_disjoint(
				[
					structure.satisfied_properties,
					structure.unsatisfied_properties,
					structure.undecidable_properties ?? []
				],
				(entry) => entry.property
			),
		'Satisfied, unsatisfied, and undecidable properties must be disjoint.'
	),
	v.check(
		(structure) =>
			(structure.parent === undefined) ===
			(structure.has_strict_parent === undefined),
		'"parent" and "has_strict_parent" must be specified together.'
	)
)

export const category_yaml_schema = v.object({
	id: v.string(),
	objects: v.string(),
	morphisms: v.string(),
	universal_constructions: v.record(
		v.string(),
		v.strictObject({ description: v.string() })
	),
	special_objects: v.record(
		v.string(),
		v.strictObject({ description: v.string(), proof: v.string() })
	),
	special_morphisms: v.record(
		v.string(),
		v.strictObject({ description: v.string(), proof: v.string() })
	)
})

export const property_yaml_schema = v.pipe(
	v.strictObject({
		id: v.string(),
		relation: v.string(),
		description: v.string(),
		nlab_link: v.nullable(v.string()),
		dual: v.nullable(v.string()),
		invariant_under_equivalences: v.boolean(),
		keywords: v.optional(distinct_strings_schema),
		requires: v.optional(v.pipe(distinct_strings_schema, v.minLength(1))),
		related: distinct_strings_schema,
		tags: v.pipe(distinct_strings_schema, v.minLength(1))
	}),
	v.check(
		(property) => !property.requires?.includes(property.id),
		'A property must not require itself.'
	),
	v.check(
		(property) =>
			are_disjoint([property.requires ?? [], property.related], (id) => id),
		'Requirements must not be listed as related properties.'
	)
)

export const implications_yaml_schema = v.array(
	v.pipe(
		v.strictObject({
			id: v.string(),
			assumptions: distinct_strings_schema,
			conclusions: v.pipe(distinct_strings_schema, v.minLength(1)),
			associated_assumptions: v.optional(
				v.record(v.string(), distinct_strings_schema)
			),
			proof: v.string(),
			is_equivalence: v.optional(v.literal(true)),
			check_redundancy: v.optional(v.literal(false)),
			is_undecidable: v.optional(v.literal(true))
		}),
		v.check(
			(impl) =>
				impl.assumptions.length > 0 ||
				(impl.associated_assumptions !== undefined &&
					Object.keys(impl.associated_assumptions).length > 0),
			`Implication must have at least one assumption or associated assumptions.`
		),
		v.check(
			(impl) =>
				!impl.is_undecidable ||
				(impl.assumptions.length === 1 &&
					impl.conclusions.length === 1 &&
					!impl.is_equivalence &&
					impl.check_redundancy === undefined &&
					impl.associated_assumptions === undefined),
			`Undecidable implication must have exactly one assumption and one conclusion, and no further fields.`
		)
	)
)
