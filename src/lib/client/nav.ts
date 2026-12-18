import type { StructureType } from '#lib/commons/types.ts'
import {
	faArrowsSplitUpAndLeft,
	faChartBar,
	faDatabase,
	faList,
	faSearch,
	type IconDefinition
} from '@fortawesome/free-solid-svg-icons'
import { capitalize } from '#shared/utils.ts'
import { PLURALS } from '#shared/config.ts'

type NavItem = {
	href: string
	text: string
	nested?: string[]
	icon: IconDefinition
}

type FooterLink = {
	href: string
	text: string
}

export function get_navigation_links(type: StructureType): NavItem[] {
	return [
		{
			href: `/${type}-list`,
			text: capitalize(PLURALS[type]),
			nested: [`/${type}/`, `/${type}-list/`],
			icon: faDatabase
		},
		{
			href: `/${type}-properties`,
			text: `Properties`,
			nested: [`/${type}-property/`, `/${type}-properties/`],
			icon: faList
		},
		{
			href: `/${type}-implications`,
			text: `Implications`,
			nested: [`/${type}-implication`],
			icon: faArrowsSplitUpAndLeft
		},
		{
			href: `/${type}-comparison`,
			text: `Compare`,
			icon: faChartBar,
			nested: [`/${type}-comparison`]
		},
		{
			href: `/${type}-search`,
			text: `Search`,
			icon: faSearch,
			nested: [`/${type}-search/results`]
		}
	]
}

export function get_footer_links(): FooterLink[] {
	return [
		{
			href: '/content/contribute',
			text: 'Contribute'
		},
		{
			href: '/settings',
			text: 'Settings'
		},
		{
			href: '/missing',
			text: 'Missing data'
		},
		{
			href: '/content/conventions',
			text: 'Conventions'
		},
		{
			href: '/content/foundations',
			text: 'Foundations'
		},
		{
			href: '/download',
			text: 'Download'
		}
	]
}
