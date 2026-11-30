import { test, expect } from '@playwright/test'

test('user can navigate to a category implication', async ({ page }) => {
	await page.goto('/')

	const nav = page.getByRole('navigation')
	await expect(nav).toBeVisible()

	await nav
		.getByRole('link', {
			name: 'Implications',
			exact: true
		})
		.click()

	await expect(
		page.getByRole('heading', {
			name: 'Category implications',
			exact: true
		})
	).toBeVisible()

	await expect(page).toHaveURL('/category-implications')

	const item = page.locator('li', { hasText: /locally cartesian closed.+pullbacks/ })

	await expect(item).toBeVisible()

	await item.getByRole('link', { name: 'details' }).click()

	await expect(
		page.getByRole('heading', {
			name: 'Implication details',
			exact: true
		})
	).toBeVisible()

	await expect(page).toHaveURL('/category-implication/pullbacks_are_local_products')
})

test('user can see the details of an implication', async ({ page }) => {
	await page.goto('/category-implication/pullbacks_are_local_products')

	await expect(
		page.getByRole('heading', {
			name: 'Implication details',
			exact: true
		})
	).toBeVisible()

	await expect(page.locator('body')).toContainText(
		'If a category is locally cartesian closed, then it has pullbacks.'
	)

	await expect(
		page.getByRole('link', {
			name: 'locally cartesian closed',
			exact: true
		})
	).toBeVisible()

	await expect(
		page.getByRole('link', {
			name: 'pullbacks',
			exact: true
		})
	).toBeVisible()

	await expect(page.locator('body')).toContainText(
		'Proof. Pullbacks are binary products in slice categories.'
	)
})

test('user can view an undecidable category implication', async ({ page }) => {
	await page.goto('/category-implication/accessible_well-copowered_undecidable')

	await expect(page.locator('body')).toContainText(
		'Claim. The following implication is undecidable in ZFC: If a category is accessible, then it is well-copowered.'
	)

	await expect(page.locator('body')).toContainText('Proof. If Vopěnka')
})

test('user can navigate to the dual implication', async ({ page }) => {
	await page.goto('/category-implication/abelian_implies_regular')

	await expect(page.locator('body')).toContainText(
		'If a category is abelian, then it has pullback-stable regular epimorphisms.'
	)

	await page.getByRole('link', { name: 'dual' }).click()

	await expect(page).toHaveURL('/category-implication/dual_abelian_implies_regular')

	await expect(page.locator('body')).toContainText(
		'If a category is abelian, then it has pushout-stable regular monomorphisms.'
	)

	// the proof already links to the original implication
	await expect(page.locator('body')).not.toContainText('This implication has a dual')
})

test('user can open the list of deduced implications', async ({ page }) => {
	await page.goto('/category-implications', { waitUntil: 'networkidle' })

	await expect(
		page.locator('li', { hasText: /finitely accessible.+ℵ₁-accessible/ })
	).toBeVisible()

	await expect(
		page.locator('li', { hasText: /finitely coaccessible.+ℵ₁-coaccessible/ })
	).toHaveCount(0)

	await page
		.getByRole('button', {
			name: 'Show deduced implications',
			exact: true
		})
		.click()

	await expect(
		page.locator('li', { hasText: /finitely coaccessible.+ℵ₁-coaccessible/ })
	).toBeVisible()
})

test('user can see undecidable category implications', async ({ page }) => {
	await page.goto('/category-implications')

	const items = page
		.getByRole('list', { name: 'Undecidable implications' })
		.getByRole('listitem')

	await expect(
		items.filter({ hasText: /^\s*accessible\s+⟹\s+well-copowered\s*$/ })
	).toBeVisible()

	await expect(
		items.filter({ hasText: /^\s*coaccessible\s+⟹\s+well-powered\s*$/ })
	).toBeVisible()
})

test('user can search undecidable category implications', async ({ page }) => {
	await page.goto('/category-implications', { waitUntil: 'networkidle' })

	await page.getByRole('searchbox').fill('finitely accessible')

	const items = page
		.getByRole('list', { name: 'Undecidable implications' })
		.getByRole('listitem')

	await expect(items).toHaveCount(1)

	await expect(
		items.filter({ hasText: /^\s*finitely accessible\s+⟹\s+well-copowered\s*$/ })
	).toBeVisible()

	await page.getByRole('searchbox').fill('cartesian closed')

	await expect(
		page.getByRole('heading', { name: 'Undecidable implications', exact: true })
	).toHaveCount(0)
})
