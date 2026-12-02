import { test, expect } from '@playwright/test'
import { get_property_list } from '../utils'

test('user can distinguish manual and generated proofs of properties of a category', async ({
	page
}) => {
	await page.goto('/category/Grp', { waitUntil: 'networkidle' })

	const popup = page.locator('.popup')

	await get_property_list(page, 'Satisfied properties', 'Assigned properties')
		.getByRole('listitem')
		.filter({ hasText: 'is mono-regular' })
		.getByRole('button', { name: 'Show proof', exact: true })
		.click()

	await expect(popup).toHaveAccessibleName(/is mono-regular/)
	await expect(popup).toContainText('Proof.')
	await expect(popup).not.toContainText('Proof (generated).')

	await get_property_list(page, 'Satisfied properties', 'Deduced properties')
		.getByRole('listitem')
		.filter({ hasText: 'is balanced' })
		.getByRole('button', { name: 'Show generated proof', exact: true })
		.click()

	await expect(popup).toHaveAccessibleName(/is balanced/)
	await expect(popup).toContainText('Proof (generated).')
})

test('user can distinguish manual and generated proofs of special morphisms', async ({
	page
}) => {
	await page.goto('/category/Set', { waitUntil: 'networkidle' })

	const special_morphisms = page.locator('section', {
		has: page.getByRole('heading', { name: 'Special morphisms', exact: true })
	})

	const popup = page.locator('.popup')

	await special_morphisms
		.getByRole('listitem')
		.filter({ hasText: /^\s*epimorphisms:/ })
		.getByRole('button', { name: 'Show proof', exact: true })
		.click()

	await expect(popup).toHaveAccessibleName(/^Epimorphisms in/)
	await expect(popup).toContainText('Proof.')
	await expect(popup).not.toContainText('Proof (generated).')

	await special_morphisms
		.getByRole('listitem')
		.filter({ hasText: 'regular epimorphisms:' })
		.getByRole('button', { name: 'Show generated proof', exact: true })
		.click()

	await expect(popup).toHaveAccessibleName(/^Regular epimorphisms in/)
	await expect(popup).toContainText('Proof (generated).')
})

test('user can distinguish manual and generated proofs of special objects', async ({
	page
}) => {
	await page.goto('/category/Set', { waitUntil: 'networkidle' })

	const special_objects = page.locator('section', {
		has: page.getByRole('heading', { name: 'Special objects', exact: true })
	})

	const popup = page.locator('.popup')

	await special_objects
		.getByRole('listitem')
		.filter({ hasText: 'injective objects:' })
		.getByRole('button', { name: 'Show proof', exact: true })
		.click()

	await expect(popup).toHaveAccessibleName(/^Injective objects in/)
	await expect(popup).toContainText('Proof.')
	await expect(popup).not.toContainText('Proof (generated).')

	await special_objects
		.getByRole('listitem')
		.filter({ hasText: 'projective objects:' })
		.getByRole('button', { name: 'Show generated proof', exact: true })
		.click()

	await expect(popup).toHaveAccessibleName(/^Projective objects in/)
	await expect(popup).toContainText('Proof (generated).')
})

test('user can see that a proof reached by a proof link is generated', async ({
	page
}) => {
	await page.goto('/category/Ring?proof=one-sorted_finitary_algebraic', {
		waitUntil: 'networkidle'
	})

	const popup = page.locator('.popup')

	await expect(popup).toContainText('Proof (generated).')

	await popup.getByRole('link', { name: 'proof', exact: true }).click()

	await expect(page).toHaveURL('/category/Alg(R)?proof=one-sorted_finitary_algebraic')
	await expect(popup).toContainText('Proof.')
	await expect(popup).not.toContainText('Proof (generated).')
})
