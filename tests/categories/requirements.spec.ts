import { test, expect } from '@playwright/test'

test('a requirement has no implication page', async ({ page }) => {
	const response = await page.goto(
		'/category-implication/requirements_category_cartesian_closed'
	)

	expect(response?.status()).toBe(404)
})

test('implication lists show ordinary implications but no requirements', async ({
	page
}) => {
	const ordinary_implication = page.getByRole('listitem').filter({
		hasText: /^\s*cartesian closed\s+⟹\s+finite-product-stable epimorphisms\s*$/
	})

	const requirement = page
		.getByRole('listitem')
		.filter({ hasText: /^\s*cartesian closed\s+⟹\s+finite products\s*$/ })

	await page.goto('/category-implications')
	await expect(ordinary_implication).toBeVisible()
	await expect(requirement).toHaveCount(0)

	await page.goto('/category-property/cartesian_closed')
	await expect(ordinary_implication).toBeVisible()
	await expect(requirement).toHaveCount(0)
})

test('user can follow the definition link of a requirement in a deduced proof', async ({
	page
}) => {
	await page.goto('/category/Setne?proof=exact_filtered_colimits', {
		waitUntil: 'networkidle'
	})

	const popup = page.locator('.popup')

	await expect(popup).toContainText(
		'Assume for contradiction that it has exact filtered colimits. Then it would be finitely complete (by definition), but it is not finitely complete (proof).'
	)

	await popup.getByRole('link', { name: 'definition', exact: true }).click()

	await expect(page).toHaveURL('/category-property/exact_filtered_colimits')

	await expect(
		page.getByRole('heading', { name: 'exact filtered colimits', exact: true })
	).toBeVisible()
})

test('a requirement in an inconsistency proof links to the property page', async ({
	page
}) => {
	await page.goto('/category-search/results?satisfied=CIP&unsatisfied=terminal_object')

	await expect(page.locator('body')).toContainText('the requirements are inconsistent')

	const step = page
		.getByRole('list', { name: 'Inconsistency proof' })
		.getByRole('listitem')
		.filter({ hasText: /^\s*CIP\s+⟹\s+products\s*$/ })

	await expect(step).toBeVisible()

	await expect(step.getByRole('link', { name: 'details' })).toHaveAttribute(
		'href',
		'/category-property/CIP'
	)
})

test('user can see the requirements of a category property', async ({ page }) => {
	const requirements = page
		.locator('strong:has-text("Requires") + span')
		.getByRole('link')

	await page.goto('/category-property/CIP')
	await expect(requirements).toHaveText(['coproducts', 'products', 'zero morphisms'])

	await page.goto('/category-property/CSP')
	await expect(requirements).toHaveText(['coproducts', 'products', 'zero morphisms'])

	await page.goto('/category-property/equalizers_of_cokernel_pairs')
	await expect(requirements).toHaveText(['cokernel pairs'])

	await page.goto('/category-property/coequalizers_of_kernel_pairs')
	await expect(requirements).toHaveText(['kernel pairs'])

	await page.goto('/category-property/complete')
	await expect(requirements).toHaveCount(0)

	await page.goto('/category-property/regular')
	await expect(requirements).toHaveCount(0)
})
