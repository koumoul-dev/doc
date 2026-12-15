import { test, expect } from '@playwright/test'

test('compact layout puts the header and the content on the first page', async ({ page }) => {
  await page.goto('http://localhost:5277/')
  await expect(page.locator('html[data-pagination-done="true"]')).toBeAttached({ timeout: 15_000 })

  await expect(page.locator('.title-page')).toHaveCount(0)
  await expect(page.locator('.toc-page')).toHaveCount(0)

  const pages = page.locator('.a4-page')
  await expect(pages).toHaveCount(2)
  await expect(page.locator('.compact-header')).toHaveCount(1)

  const first = pages.first()
  const header = first.locator('.compact-header')
  await expect(header.locator('h1')).toHaveText("Compte rendu d'atelier")
  await expect(header).toContainText('Version 1.0 du 13/08/2026')
  await expect(header).toContainText('Décisions prises et points à valider.')
  await expect(header.locator('img')).toBeVisible()
  await expect(first.locator('h2').first()).toHaveText('1 - Section 1')
  await expect(first.locator('.page-footer')).toContainText("Compte rendu d'atelier")

  const footerBox = await first.locator('.page-footer').boundingBox()
  const lastBox = await first.locator('.doc-content > *').last().boundingBox()
  expect(lastBox!.y + lastBox!.height).toBeLessThanOrEqual(footerBox!.y + 1)
})
