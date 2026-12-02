import { test, expect } from '@playwright/test'
import { get_property_list } from '../utils'

test('user can view category details', async ({ page }) => {
	await page.goto('/category/CRing')

	await expect(
		page.getByRole('heading', {
			name: 'category of commutative rings',
			exact: true
		})
	).toBeVisible()

	const body = page.locator('body')

	await expect(body).toContainText('Objects commutative rings')
	await expect(body).toContainText('Morphisms ring homomorphisms')
	await expect(page.getByRole('link', { name: 'nLab link' })).toBeVisible()

	await expect(
		get_property_list(page, 'Satisfied properties', 'Deduced properties')
	).toContainText('is cocomplete')
	await expect(
		get_property_list(page, 'Satisfied properties', 'Deduced properties')
	).toContainText('is locally finitely presentable')
	await expect(
		get_property_list(page, 'Unsatisfied properties', 'Deduced properties')
	).toContainText('is not additive')
	await expect(
		get_property_list(page, 'Unsatisfied properties', 'Properties from parent')
	).toContainText('is not coregular')

	const constructions = page.locator('section', {
		has: page.getByRole('heading', { name: 'Universal constructions', exact: true })
	})
	await expect(constructions).toContainText('terminal object: zero ring')
	await expect(constructions).toContainText('coproducts: tensor products')
	await expect(body).toContainText('regular epimorphisms: surjective morphisms')
})

test('user sees no unknown properties for the category of sets', async ({ page }) => {
	await page.goto('/category/Set')

	await expect(
		page.getByRole('list', { name: 'Unknown properties', exact: true })
	).toHaveCount(0)
})

// this can be changed as soon as all properties have been decided for Sh(X)
test('user may see unknown properties', async ({ page }) => {
	await page.goto('/category/Sh(X)')

	await expect(
		page.getByRole('heading', {
			name: 'category of sheaves',
			exact: true
		})
	).toBeVisible()

	const link = page
		.getByRole('list', { name: 'Unknown properties', exact: true })
		.getByRole('listitem')
		.first()

	await expect(link).toBeVisible()
})

test('user may see undecidable properties', async ({ page }) => {
	await page.goto('/category/FreeAb')

	await expect(
		page.getByRole('heading', {
			name: 'category of free abelian groups',
			exact: true
		})
	).toBeVisible()

	const link = page
		.getByRole('list', { name: 'Undecidable properties', exact: true })
		.getByRole('link', {
			name: 'accessible',
			exact: true
		})

	await expect(link).toBeVisible()
})

test('user may see properties that cannot be determined in a family of categories', async ({
	page
}) => {
	await page.goto('/category/BG')

	await expect(
		page.getByRole('heading', {
			name: 'delooping of a group',
			exact: true
		})
	).toBeVisible()

	const link = page
		.getByRole('list', { name: 'Undecidable properties', exact: true })
		.getByRole('link', {
			name: 'finite',
			exact: true
		})

	await expect(link).toBeVisible()
})

test('user sees the properties from the parent category separately', async ({ page }) => {
	await page.goto('/category/Ab', { waitUntil: 'networkidle' })

	await expect(
		get_property_list(page, 'Satisfied properties', 'Properties from parent')
	).toContainText('is abelian')

	await expect(
		get_property_list(page, 'Satisfied properties', 'Deduced properties')
	).not.toContainText('is abelian')
})

test('user sees no properties from a parent for a category without parent', async ({
	page
}) => {
	await page.goto('/category/Set')

	await expect(page.getByText('Properties from parent')).toHaveCount(0)
})

test('user can view projective and injective objects', async ({ page }) => {
	await page.goto('/category/Set')

	const body = page.locator('body')

	await expect(body).toContainText('projective objects: every object')
	await expect(body).toContainText('injective objects: every inhabited set')
})

test('user can view projective and injective objects of a dual category', async ({
	page
}) => {
	await page.goto('/category/Set_op')

	const body = page.locator('body')

	await expect(body).toContainText('injective objects: every object')
	await expect(body).toContainText('projective objects: every inhabited set')
})
