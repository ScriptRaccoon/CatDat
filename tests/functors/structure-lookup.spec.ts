import { test, expect } from '@playwright/test'

test('user can look up a functor on a property page', async ({ page }) => {
	await page.goto('/functor-property/monadic', { waitUntil: 'networkidle' })

	const lookup = page.getByRole('searchbox', { name: 'look up a functor' })
	const results = page.getByRole('list', { name: 'Functor lookup results' })

	await lookup.fill('functor for groups')

	const items = results.getByRole('listitem')

	for (const text of [
		'abelianization functor for groups (unsatisfied)',
		'forgetful functor for groups (satisfied)'
	]) {
		await expect(items.filter({ hasText: text })).toHaveCount(1)
	}
})

test('user can look up a functor by its keyword on a property page', async ({ page }) => {
	await page.goto('/functor-property/monadic', { waitUntil: 'networkidle' })

	const lookup = page.getByRole('searchbox', { name: 'look up a functor' })
	const results = page.getByRole('list', { name: 'Functor lookup results' })

	await lookup.fill('underlying set functor')

	const items = results.getByRole('listitem')

	await expect(items).toHaveCount(4)

	for (const text of [
		'forgetful functor for groups (satisfied)',
		'forgetful functor for rings (satisfied)',
		'forgetful functor for topological spaces (unsatisfied)',
		'forgetful functor for vector spaces (satisfied)'
	]) {
		await expect(items.filter({ hasText: text })).toHaveCount(1)
	}
})
