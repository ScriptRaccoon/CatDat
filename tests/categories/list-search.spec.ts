import { test, expect } from '@playwright/test'

test('user can search for a category by its name', async ({ page }) => {
	await page.goto('/category-list', { waitUntil: 'networkidle' })

	const search = page.getByRole('searchbox', { name: 'search filter' })
	const results = page.getByRole('list', { name: 'categories', exact: true })

	const irrelevant_names = [
		'category of rings',
		'category of groups',
		'category of sets'
	]

	for (const name of irrelevant_names) {
		await expect(results.getByRole('link', { name, exact: true })).toBeVisible()
	}

	await search.fill('commutative ring')

	await expect(
		results.getByRole('link', {
			name: 'category of commutative rings',
			exact: true
		})
	).toBeVisible()

	for (const name of irrelevant_names) {
		await expect(results.getByRole('link', { name, exact: true })).not.toBeVisible()
	}
})

test('user can search for a category without its hyphens', async ({ page }) => {
	await page.goto('/category-list', { waitUntil: 'networkidle' })

	const search = page.getByRole('searchbox', { name: 'search filter' })
	const results = page.getByRole('list', { name: 'categories', exact: true })

	// cspell:disable-next-line
	await search.fill('pseudometric')

	await expect(
		results.getByRole('link', {
			name: 'category of pseudo-metric spaces with non-expansive maps',
			exact: true
		})
	).toBeVisible()

	await search.fill('finite dimensional vector spaces')

	await expect(
		results.getByRole('link', {
			name: 'category of finite-dimensional vector spaces',
			exact: true
		})
	).toBeVisible()
})

test('user can search for a category by its keyword', async ({ page }) => {
	await page.goto('/category-list', { waitUntil: 'networkidle' })

	const search = page.getByRole('searchbox', { name: 'search filter' })
	const results = page.getByRole('list', { name: 'categories', exact: true })

	await search.fill('directed graph')

	await expect(
		results.getByRole('link', {
			name: 'category of sets equipped with a binary relation',
			exact: true
		})
	).toBeVisible()

	await expect(
		results.getByRole('link', {
			name: 'category of sets',
			exact: true
		})
	).not.toBeVisible()
})

test('user sees the best matching category first', async ({ page }) => {
	await page.goto('/category-list', { waitUntil: 'networkidle' })

	const search = page.getByRole('searchbox', { name: 'search filter' })
	const results = page.getByRole('list', { name: 'categories', exact: true })

	// cspell:disable-next-line
	await search.fill('topol')

	await expect(results.getByRole('link').first()).toHaveText(
		'category of topological spaces'
	)

	await search.fill('groups')

	await expect(results.getByRole('link').first()).toHaveText('category of groups')

	await search.fill('abelian groups')

	await expect(results.getByRole('link').first()).toHaveText(
		'category of abelian groups'
	)

	await expect(
		results.getByRole('link', {
			name: 'category of finite abelian groups',
			exact: true
		})
	).toBeVisible()
})

test('user can search for a category with words from its name and keywords in any order', async ({
	page
}) => {
	await page.goto('/category-list', { waitUntil: 'networkidle' })

	const search = page.getByRole('searchbox', { name: 'search filter' })
	const results = page.getByRole('list', { name: 'categories', exact: true })

	await search.fill('characteristic 0 fields')

	await expect(results.getByRole('link')).toHaveText([
		'category of fields of characteristic zero'
	])
})

test('user sees a category matching by its keyword before longer names', async ({
	page
}) => {
	await page.goto('/category-list', { waitUntil: 'networkidle' })

	const search = page.getByRole('searchbox', { name: 'search filter' })
	const results = page.getByRole('list', { name: 'categories', exact: true })

	await search.fill('posets')

	await expect(results.getByRole('link').first()).toHaveText(
		'category of partially ordered sets'
	)

	// found later via its keyword "poset of natural numbers"
	await expect(
		results.getByRole('link', {
			name: 'partially ordered set of natural numbers',
			exact: true
		})
	).toBeVisible()

	await search.fill('digraphs')

	await expect(results.getByRole('link').first()).toHaveText(
		'category of sets equipped with a binary relation'
	)

	// same keyword "digraphs", but a longer name
	await expect(
		results.getByRole('link', {
			name: 'category of sets equipped with a reflexive binary relation',
			exact: true
		})
	).toBeVisible()
})

test('user sees only categories with words starting with the query', async ({ page }) => {
	await page.goto('/category-list', { waitUntil: 'networkidle' })

	const search = page.getByRole('searchbox', { name: 'search filter' })
	const results = page.getByRole('list', { name: 'categories', exact: true })

	await search.fill('groups')

	await expect(
		results.getByRole('link', { name: 'category of groups', exact: true })
	).toBeVisible()

	await expect(
		results.getByRole('link', { name: 'category of semigroups', exact: true })
	).not.toBeVisible()
})

test('user can search for a category with typos and incomplete words', async ({
	page
}) => {
	await page.goto('/category-list', { waitUntil: 'networkidle' })

	const search = page.getByRole('searchbox', { name: 'search filter' })
	const results = page.getByRole('list', { name: 'categories', exact: true })

	// cspell:disable-next-line
	await search.fill('topologcal spaces')

	await expect(results.getByRole('link').first()).toHaveText(
		'category of topological spaces'
	)

	// cspell:disable-next-line
	await search.fill('comutative ring')

	await expect(results.getByRole('link').first()).toHaveText(
		'category of commutative rings'
	)

	// cspell:disable-next-line
	await search.fill('hausdorf sp')

	await expect(results.getByRole('link').first()).toHaveText(
		'category of Hausdorff spaces'
	)
})

test('user does not see categories with similar words when the spelling is correct', async ({
	page
}) => {
	await page.goto('/category-list', { waitUntil: 'networkidle' })

	const search = page.getByRole('searchbox', { name: 'search filter' })
	const results = page.getByRole('list', { name: 'categories', exact: true })

	await search.fill('posets')

	await expect(
		results.getByRole('link', {
			name: 'category of partially ordered sets',
			exact: true
		})
	).toBeVisible()

	// keyword "prosets" is only one letter away
	await expect(
		results.getByRole('link', { name: 'category of preordered sets', exact: true })
	).not.toBeVisible()

	await search.fill('discrete')

	await expect(
		results.getByRole('link', { name: 'discrete category of sets', exact: true })
	).toBeVisible()

	await expect(
		results.getByRole('link', { name: 'indiscrete category of sets', exact: true })
	).not.toBeVisible()
})
