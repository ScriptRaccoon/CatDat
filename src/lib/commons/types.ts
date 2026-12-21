import type { StructureType } from '#shared/config.ts'

export type { StructureType }

type Replace<T, R extends Partial<Record<keyof T, any>>> = Omit<T, keyof R> & R

export type AssignmentStatus = 'satisfied' | 'unsatisfied' | 'undecidable' | 'unknown'

export type StructureShort = {
	id: string
	name: string
}

export type SelectionItem = {
	id: string
	label: string
}

export type StructureShortDictionary = Partial<Record<StructureType, StructureShort[]>>

export type StructureLookupItem = StructureShort & { status: AssignmentStatus }

export type RelatedStructure = StructureShort & { notation: string }

export type ExampleStructure = StructureShort & { notation: string; type: StructureType }

export type StatsExample = {
	href: string
	label: string
	aria_label: string | null
}

export type AssociatedStructure = RelatedStructure & {
	label: string
	type: StructureType
}

export type StructureDisplay = {
	id: string
	name: string
	notation: string
	alternative_notation: string | null
	condition: string | null
	notation_with_condition: string
	description: string
	nlab_link: string | null
	dual_structure_id: string | null
	dual_structure_name: string | null
	dual_structure_notation: string | null
	parent_structure_id: string | null
	parent_name: string | null
	parent_notation: string | null
}

export type TargetTypes = Record<string, StructureType>

export type CommentObject = { id: number; comment: string }

export type PropertyDB = {
	id: string
	relation: string
	description: string
	dual_property_id: string | null
	nlab_link: string | null
	invariant_under_equivalences: 0 | 1
}

export type PropertyDisplay = Replace<
	PropertyDB,
	{ invariant_under_equivalences: boolean }
>

export type PropertyShort = Pick<PropertyDB, 'id' | 'relation'>

export type PropertyLookupItem = PropertyShort & {
	proof: string | null
	is_deduced: boolean
	status: AssignmentStatus
}

export type GroupedPropertyShort = Pick<
	PropertyDB,
	'id' | 'relation' | 'dual_property_id'
>

export type PropertyAssignmentDB = {
	id: string
	proof: string
	relation: string
	is_deduced: 0 | 1
	is_inherited: 0 | 1
	is_satisfied: 0 | 1 | null
}

export type PropertyAssignmentDisplay = {
	id: string
	proof: string
	relation: string
	is_deduced: boolean
	is_inherited: boolean
}

export type CategoryDefinition = {
	objects: string
	morphisms: string
}

export type UniversalConstruction = {
	kind: string
	// description is null when the category has this construction, but it has not been described
	description: string | null
}

export type SpecialObjectDB = {
	kind: string
	// description, proof, and is_deduced are null when the objects of this type have not been determined
	description: string | null
	proof: string | null
	is_deduced: 0 | 1 | null
}

export type SpecialObject = Replace<SpecialObjectDB, { is_deduced: boolean }>

export type SpecialMorphismDB = {
	kind: string
	// description, proof, and is_deduced are null when the morphisms of this type have not been determined
	description: string | null
	proof: string | null
	is_deduced: 0 | 1 | null
}

export type SpecialMorphism = Replace<SpecialMorphismDB, { is_deduced: boolean }>

export type ImplicationDB = {
	id: string
	is_equivalence: 0 | 1
	is_deduced: 0 | 1
	is_undecidable?: 0 | 1
	is_requirement: 0 | 1
	proof: string
	dual_implication_id?: string | null
	assumptions: string
	conclusions: string
	associated_assumptions: string
}

export type ImplicationDisplay = Replace<
	ImplicationDB,
	{
		is_equivalence: boolean
		is_deduced: boolean
		is_undecidable: boolean
		is_requirement: boolean
		assumptions: string[]
		conclusions: string[]
		associated_assumptions: Partial<Record<string, Set<string>>>
	}
>

export type ImplicationShort = Pick<
	ImplicationDisplay,
	| 'id'
	| 'assumptions'
	| 'conclusions'
	| 'is_equivalence'
	| 'associated_assumptions'
	| 'is_requirement'
>

export type SearchResults = {
	contradiction: ImplicationShort[] | null
	satisfied_properties: string[]
	unsatisfied_properties: string[]
	dual_satisfied_properties: (string | null)[]
	dual_unsatisfied_properties: (string | null)[]
	dual_search_available: boolean
	found_structures: StructureShort[]
	type: StructureType
}

export type ComparisonResult = {
	structures: RelatedStructure[]
	comparison_table: string[][]
	type: StructureType
}

export type StructureDetails = {
	type: StructureType
	structure: StructureDisplay
	associated_structures: AssociatedStructure[]
	related_structures: RelatedStructure[]
	structures_based_on: StructureShortDictionary
	children: RelatedStructure[]
	tags: string[]
	satisfied_properties: PropertyAssignmentDisplay[]
	unsatisfied_properties: PropertyAssignmentDisplay[]
	unknown_properties: PropertyShort[]
	undecidable_properties: PropertyAssignmentDisplay[]
	property_keywords: Record<string, string[]>
	indistinguishable_structures: StructureShort[]
	comments: CommentObject[]
}

export type CategorySpecificDisplay = {
	objects: string
	morphisms: string
	universal_constructions: UniversalConstruction[]
	special_objects: SpecialObject[]
	special_morphisms: SpecialMorphism[]
}
