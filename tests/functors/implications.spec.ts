import { test, expect } from '@playwright/test'

test('user can navigate to a functor implication', async ({ page }) => {
	await page.goto('/functor-list')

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
			name: 'Functor implications',
			exact: true
		})
	).toBeVisible()

	await expect(page).toHaveURL('/functor-implications')

	const item = page.locator('li', { hasText: /fully faithful.+conservative/ })

	await expect(item).toBeVisible()

	await item.getByRole('link', { name: 'details' }).click()

	await expect(
		page.getByRole('heading', {
			name: 'Implication details',
			exact: true
		})
	).toBeVisible()

	await expect(page).toHaveURL('/functor-implication/conservative_criterion')
})

test('user can see the details of an implication', async ({ page }) => {
	await page.goto('/functor-implication/conservative_criterion')

	await expect(
		page.getByRole('heading', {
			name: 'Implication details',
			exact: true
		})
	).toBeVisible()

	await expect(page.locator('body')).toContainText(
		'If a functor is fully faithful, then it is conservative.'
	)

	await expect(
		page.getByRole('link', {
			name: 'fully faithful',
			exact: true
		})
	).toBeVisible()

	await expect(
		page.getByRole('link', {
			name: 'conservative',
			exact: true
		})
	).toBeVisible()

	await expect(page.locator('body')).toContainText(/Proof\..+follows that/)
})

test('user can see the assumptions on the domain of an implication', async ({ page }) => {
	await page.goto('/functor-implication/faithful-via-equalizers')

	await expect(page.locator('body')).toContainText(
		'Given a functor whose domain has equalizers, if it is conservative and preserves equalizers, then it is faithful.'
	)

	await expect(page.locator('a[href="/category-property/equalizers"]')).toHaveText(
		'equalizers'
	)
})

test('user can navigate to the dual implication', async ({ page }) => {
	await page.goto('/functor-implication/equivalence_consequences')

	await expect(page.locator('body')).toContainText(
		'If a functor is an equivalence, then it is monadic and preserves injective objects and is a reflector.'
	)

	await page.getByRole('link', { name: 'dual' }).click()

	await expect(page).toHaveURL('/functor-implication/dual_equivalence_consequences')

	await expect(page.locator('body')).toContainText(
		'If a functor is an equivalence, then it is comonadic and is a coreflector and preserves projective objects.'
	)
})

test('user can open the list of deduced implications', async ({ page }) => {
	await page.goto('/functor-implications', { waitUntil: 'networkidle' })

	await expect(page.locator('li', { hasText: /monadic.+right adjoint/ })).toBeVisible()

	await expect(page.locator('li', { hasText: /comonadic.+left adjoint/ })).toHaveCount(
		0
	)

	await page
		.getByRole('button', {
			name: 'Show deduced implications',
			exact: true
		})
		.click()

	await expect(page.locator('li', { hasText: /comonadic.+left adjoint/ })).toBeVisible()
})
