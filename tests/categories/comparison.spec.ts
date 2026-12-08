import { test, expect } from '@playwright/test'

test('user can navigate to compare page', async ({ page }) => {
	await page.goto('/')

	const nav = page.getByRole('navigation')
	await expect(nav).toBeVisible()

	await nav
		.getByRole('link', {
			name: 'Compare',
			exact: true
		})
		.click()

	await expect(
		page.getByRole('heading', {
			name: 'Compare categories',
			exact: true
		})
	).toBeVisible()

	await expect(page).toHaveURL('/category-comparison')
})

test('user can select categories for comparison', async ({ page }) => {
	await page.goto('/category-comparison', { waitUntil: 'networkidle' })

	await expect(
		page.getByRole('heading', {
			name: 'Compare categories',
			exact: true
		})
	).toBeVisible()

	const textbox = page.getByRole('combobox', { name: 'Category' })

	for (const category of ['category of rings', 'category of commutative rings']) {
		await expect(textbox).toHaveValue('')
		await textbox.fill(category)
		await textbox.focus()
		await page.waitForTimeout(500)
		await textbox.press('Enter')

		await expect(textbox).toHaveValue('')

		await expect(
			page.getByRole('button', {
				name: category,
				exact: true
			})
		).toBeVisible()
	}

	await page
		.getByRole('button', {
			name: 'Compare',
			exact: true
		})
		.click()

	await expect(page).toHaveURL('/category-comparison/Ring/CRing')

	await expect(
		page.getByRole('heading', {
			name: 'Comparison of categories',
			exact: true
		})
	).toBeVisible()
})

test('user sees the categories of a visited comparison on the compare page', async ({
	page
}) => {
	await page.goto('/category-comparison/Ring/CRing', { waitUntil: 'networkidle' })

	await page.goto('/', { waitUntil: 'networkidle' })

	await page.goto('/category-comparison', { waitUntil: 'networkidle' })

	for (const category of ['category of rings', 'category of commutative rings']) {
		await expect(
			page.getByRole('button', { name: category, exact: true })
		).toBeVisible()
	}
})

test('user can view comparison table', async ({ page }) => {
	await page.goto('/category-comparison/Ring/CRing')

	await expect(
		page.getByRole('heading', {
			name: 'Comparison of categories',
			exact: true
		})
	).toBeVisible()

	const body = page.locator('body')
	await expect(body).toContainText('category of rings')
	await expect(body).toContainText('category of commutative rings')

	const table = page.getByRole('table')
	await expect(table).toBeVisible()

	const table_excerpt = [
		['abelian', 'no', 'no'],
		['generator', 'yes', 'yes'],
		['cocomplete', 'yes', 'yes'],
		['coextensive', 'no', 'yes']
	]

	for (const [prop, value_1, value_2] of table_excerpt) {
		const row = table.locator('tbody tr', {
			has: page.getByRole('link', { name: prop, exact: true })
		})
		await expect(row).toBeVisible()
		await expect(row.locator('td').nth(1)).toHaveAttribute('aria-label', value_1)
		await expect(row.locator('td').nth(2)).toHaveAttribute('aria-label', value_2)
	}
})

test('user can show only the differences', async ({ page }) => {
	await page.goto('/category-comparison/Ring/CRing', { waitUntil: 'networkidle' })

	const table = page.getByRole('table')
	const abelian_link = table.getByRole('link', { name: 'abelian', exact: true })
	const coextensive_link = table.getByRole('link', { name: 'coextensive', exact: true })

	await expect(abelian_link).toBeVisible()
	await expect(coextensive_link).toBeVisible()

	await page.getByRole('button', { name: 'Show only differences', exact: true }).click()

	await expect(abelian_link).toBeHidden()
	await expect(coextensive_link).toBeVisible()

	await page.getByRole('button', { name: 'Show all properties', exact: true }).click()

	await expect(abelian_link).toBeVisible()
})

test('comparison table distinguishes unknown and undecidable values', async ({
	page
}) => {
	await page.goto('/category-comparison/FreeAb/Met_c')

	const row = page.getByRole('table').locator('tbody tr', {
		has: page.getByRole('link', { name: 'accessible', exact: true })
	})

	await expect(row.locator('td').nth(1)).toHaveAttribute('aria-label', 'undecidable')
	await expect(row.locator('td').nth(2)).toHaveAttribute('aria-label', 'unknown')
})
