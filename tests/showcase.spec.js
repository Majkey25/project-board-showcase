// Run with Playwright and its browser installed: playwright test tests/showcase.spec.js
const { test, expect } = require('playwright/test')
const { resolve } = require('node:path')

const pageUrl = 'https://showcase.test/project-board-showcase/'
test.use({ reducedMotion: 'reduce', colorScheme: 'light' })
test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => {
    const url = route.request().url()
    if (!url.startsWith(pageUrl)) return route.abort()
    const file = url.slice(pageUrl.length) || 'index.html'
    if (!/^(index\.html|assets\/[\w-]+\.(webp|png|svg))$/.test(file)) return route.abort()
    return route.fulfill({ path: resolve(__dirname, '..', file) })
  })
})

test('theme buttons follow the current system scheme unless a preview scheme is chosen', async ({ page }) => {
  await page.goto(pageUrl + '#themes')
  const original = page.getByRole('button', { name: 'Original' })
  const preview = page.getByRole('dialog').getByRole('img')
  await page.emulateMedia({ colorScheme: 'dark' })
  await original.press('Enter')
  await expect(preview).toHaveAccessibleName('The board in the Original theme, dark')
  await page.keyboard.press('Escape')
  await expect(original).toBeFocused()

  const scheme = page.getByRole('combobox', { name: 'Preview scheme' })
  await scheme.selectOption('light')
  await original.press('Space')
  await expect(preview).toHaveAccessibleName('The board in the Original theme, light')
  await expect(preview).toHaveAttribute('src', 'assets/theme-original-light.webp')
})

test('the previous theme disappears before the next image arrives', async ({ page }) => {
  await page.goto(pageUrl + '#themes')
  const image = page.locator('dialog img')
  await page.getByRole('button', { name: 'Matrix' }).click()
  await image.evaluate(img => img.decode())
  await page.keyboard.press('Escape')

  let visibleWhileLoading
  await page.route('**/theme-minimal-light.webp', async route => {
    visibleWhileLoading = await image.isVisible()
    await route.fallback()
  })
  await page.getByRole('button', { name: 'Minimal' }).click()
  await image.evaluate(img => img.decode())
  expect(visibleWhileLoading).toBe(false)
  await expect(image).toBeVisible()
})

test('crossing the spectrum loads only the selected strip at full size', async ({ page }) => {
  await page.goto(pageUrl + '#themes')
  const spectrum = page.locator('.spectrum.ready')
  await spectrum.scrollIntoViewIfNeeded()
  const { width, height } = await spectrum.boundingBox()
  const requests = []
  page.on('request', request => {
    if (request.url().includes('/theme-')) requests.push(request.url().split('/').pop())
  })
  await spectrum.hover({ position: { x: width / 28, y: height / 2 } })
  await spectrum.click({ position: { x: width * 3 / 28, y: height / 2 } })
  const preview = page.getByRole('dialog').getByRole('img')
  await preview.evaluate(image => image.decode())
  await expect(preview).toHaveAccessibleName('The board in the Matrix theme, dark')
  expect(requests).toEqual(['theme-matrix-dark.webp'])
})

test('narrow screens fit the header and screenshot galleries', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto(pageUrl)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  expect(await page.locator('.brand').evaluate(link => link.scrollWidth <= link.clientWidth)).toBe(true)
})

test('landscape viewer keeps the whole caption on screen', async ({ page }) => {
  await page.setViewportSize({ width: 568, height: 320 })
  await page.goto(pageUrl + '#f-automations')
  await page.getByRole('link', { name: 'Quick actions and automations, full size' }).click()
  const dialog = page.getByRole('dialog')
  await dialog.getByRole('img').evaluate(image => image.decode())
  await expect(dialog.getByRole('paragraph')).toBeInViewport({ ratio: 1 })
})
