import { test, expect } from '@playwright/test'

test('user can search for category implications with several properties', async ({
	page
}) => {
	await page.goto('/category-implications', { waitUntil: 'networkidle' })

	const search = page.getByRole('searchbox', { name: 'search filter' })
	const results = page.getByRole('list', { name: 'Implications', exact: true })
	const items = results.getByRole('listitem')

	await search.fill('pullback locally cartesian closed')

	await expect(items.first()).toHaveText(
		/^\s*locally cartesian closed\s+⟹\s+pullbacks\s*$/
	)

	await search.fill('products coproducts')

	await expect(items.first()).toHaveText(
		/^\s*elementary topos\s+∧\s+products\s+⟹\s+coproducts\s*$/
	)

	await expect(
		items.filter({ hasText: /locally cartesian closed.+pullback-stable coproducts/ })
	).toHaveCount(0)
})

test('user can search undecidable category implications', async ({ page }) => {
	await page.goto('/category-implications', { waitUntil: 'networkidle' })

	const search = page.getByRole('searchbox', { name: 'search filter' })
	const results = page.getByRole('list', {
		name: 'Undecidable implications',
		exact: true
	})
	const items = results.getByRole('listitem')

	await search.fill('finitely accessible')

	await expect(items).toHaveCount(1)

	await expect(
		items.filter({ hasText: /^\s*finitely accessible\s+⟹\s+well-copowered\s*$/ })
	).toBeVisible()

	await search.fill('cartesian closed')

	await expect(
		page.getByRole('heading', { name: 'Undecidable implications', exact: true })
	).toHaveCount(0)
})
