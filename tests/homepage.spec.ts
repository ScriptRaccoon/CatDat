import { test, expect } from '@playwright/test'

test('user sees the heading', async ({ page }) => {
	await page.goto('/')

	await expect(
		page.getByRole('heading', {
			name: 'A comprehensive and searchable database of categorical structures and their properties'
		})
	).toBeVisible()
})

const stats_cards = [
	{
		title: 'Categorical structures',
		minimum: 100,
		links: ['category of groups', 'fundamental group functor']
	},
	{
		title: 'Properties',
		minimum: 200,
		links: ['cocomplete', 'fully faithful']
	},
	{
		title: 'Proofs of properties',
		minimum: 20_000,
		links: ['category of finitely generated abelian groups is ℵ₁-coaccessible']
	},
	{
		title: 'Implications',
		minimum: 500,
		links: []
	},
	{
		title: 'Classifications',
		minimum: 500,
		links: ['injective objects in the category of compact Hausdorff spaces']
	},
	{
		title: 'Witnessed combinations',
		minimum: 10_000,
		links: []
	}
]

for (const card_data of stats_cards) {
	test(`user sees the stats card with ${card_data.title.toLowerCase()}`, async ({
		page
	}) => {
		await page.goto('/')

		const card = page.locator('article').filter({
			has: page.locator('.title').getByText(card_data.title, { exact: true })
		})

		await expect(card).toHaveCount(1)

		const number_element = card.locator('.number')

		await expect(number_element).toHaveClass(/done/) // wait for animation to finish

		const number = Number(
			(await number_element
				.locator('span[aria-hidden="true"]')
				.textContent())!.replaceAll(',', '')
		)

		expect(number).toBeGreaterThan(card_data.minimum)

		for (const name of card_data.links) {
			await expect(card.getByRole('link', { name, exact: true })).toBeVisible()
		}
	})
}

const recent_sections = [
	{ title: 'Recently added structures', kind: 'structures' },
	{ title: 'Recently added properties', kind: 'properties' }
]

for (const { title, kind } of recent_sections) {
	test(`user sees five recently added ${kind}`, async ({ page }) => {
		await page.goto('/')

		const section = page.locator('section', {
			has: page.getByRole('heading', { name: title })
		})

		await expect(section).toBeVisible()

		const items = section.locator('li')
		await expect(items).toHaveCount(5)
	})

	test(`user can see more recently added ${kind}`, async ({ page }) => {
		await page.goto('/', { waitUntil: 'networkidle' })

		const section = page.locator('section', {
			has: page.getByRole('heading', { name: title })
		})

		const items = section.locator('li')
		await expect(items).toHaveCount(5)

		const button = section.getByRole('button', { name: 'Show more' })
		await button.click()

		await expect.poll(() => items.count()).toBeGreaterThan(5)
		await expect(button).toBeHidden()
	})

	test(`user can navigate to all recently added ${kind}`, async ({ page }) => {
		for (let index = 0; index < 5; index++) {
			await page.goto('/')

			const section = page.locator('section', {
				has: page.getByRole('heading', { name: title })
			})

			const link = section.getByRole('link').nth(index)
			const name = (await link.textContent())!.trim()

			await link.click()

			await expect(page.getByRole('heading', { name, exact: true })).toBeVisible()
		}
	})
}
