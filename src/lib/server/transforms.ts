import type {
	PropertyDB,
	PropertyDisplay,
	PropertyAssignmentDB,
	PropertyAssignmentDisplay,
	ImplicationDB,
	ImplicationDisplay,
	SpecialMorphismDB,
	SpecialMorphism,
	StructureDetails,
	SpecialObjectDB,
	SpecialObject
} from '#lib/commons/types.ts'
import { add_math, parse_nested_json_set, strip_math } from '#shared/utils.ts'

export function display_property(property: PropertyDB): PropertyDisplay {
	return {
		id: property.id,
		relation: property.relation,
		description: property.description,
		dual_property_id: property.dual_property_id,
		nlab_link: property.nlab_link,
		invariant_under_equivalences: Boolean(property.invariant_under_equivalences)
	}
}

export function display_property_assignment(
	property: PropertyAssignmentDB
): PropertyAssignmentDisplay {
	return {
		id: property.id,
		proof: property.proof,
		is_deduced: Boolean(property.is_deduced),
		is_inherited: Boolean(property.is_inherited),
		relation: property.relation
	}
}

export function display_implication(implication: ImplicationDB): ImplicationDisplay {
	return {
		id: implication.id,
		is_equivalence: Boolean(implication.is_equivalence),
		is_deduced: Boolean(implication.is_deduced),
		is_undecidable: Boolean(implication.is_undecidable),
		is_requirement: Boolean(implication.is_requirement),
		proof: implication.proof,
		dual_implication_id: implication.dual_implication_id,
		assumptions: JSON.parse(implication.assumptions),
		conclusions: JSON.parse(implication.conclusions),
		associated_assumptions: parse_nested_json_set(implication.associated_assumptions)
	}
}

export function display_special_morphism(morphism: SpecialMorphismDB): SpecialMorphism {
	return {
		kind: morphism.kind,
		description: morphism.description,
		proof: morphism.proof,
		is_deduced: Boolean(morphism.is_deduced)
	}
}

export function display_special_object(object: SpecialObjectDB): SpecialObject {
	return {
		kind: object.kind,
		description: object.description,
		proof: object.proof,
		is_deduced: Boolean(object.is_deduced)
	}
}

export function adjust_functor_notation(functor: StructureDetails) {
	const domain = functor.associated_structures.find((s) => s.label == 'domain')
	const codomain = functor.associated_structures.find((s) => s.label == 'codomain')
	if (!domain || !codomain) return

	functor.structure.notation = add_math(
		`${strip_math(functor.structure.notation)}: ${strip_math(domain.notation)} \\to ${strip_math(codomain.notation)}`
	)

	const { notation, condition } = functor.structure
	functor.structure.notation_with_condition = condition
		? `${notation} (${condition})`
		: notation

	if (functor.structure.alternative_notation) {
		functor.structure.alternative_notation = add_math(
			`${strip_math(functor.structure.alternative_notation)}: ${strip_math(domain.notation)} \\to ${strip_math(codomain.notation)}`
		)
	}
}
