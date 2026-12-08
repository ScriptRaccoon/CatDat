import type {
	AssignmentStatus,
	PropertyAssignmentDisplay,
	PropertyLookupItem,
	PropertyShort,
	StructureLookupItem,
	StructureShort
} from '#lib/commons/types.ts'
import type { Attachment } from 'svelte/attachments'

export function get_device_type() {
	const w = window.innerWidth
	if (w < 640) return 'mobile'
	if (w < 1024) return 'tablet'
	return 'desktop'
}

export function to_property_lookup_item(
	property: PropertyAssignmentDisplay | PropertyShort,
	status: AssignmentStatus
): PropertyLookupItem {
	const has_proof = 'proof' in property
	return {
		id: property.id,
		relation: property.relation,
		proof: has_proof ? property.proof : null,
		is_deduced: has_proof ? property.is_deduced : false,
		status
	}
}

export function to_structure_lookup_item(
	structure: StructureShort,
	status: AssignmentStatus
): StructureLookupItem {
	return { id: structure.id, name: structure.name, status }
}

export const resize_textarea: Attachment = (textarea) => {
	if (!(textarea instanceof HTMLTextAreaElement)) return

	textarea.style.height = `${textarea.scrollHeight}px`
	textarea.style.overflowY = 'hidden'

	const adjust = () => {
		textarea.style.height = 'auto'
		textarea.style.height = `${textarea.scrollHeight}px`
	}

	textarea.addEventListener('input', adjust)

	return () => {
		textarea.removeEventListener('input', adjust)
	}
}
