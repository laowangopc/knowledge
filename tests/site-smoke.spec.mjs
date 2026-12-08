import { test, expect } from '@playwright/test'

const routes = [
  '/', '/training/', '/training/readiness', '/training/foundations', '/training/generative-ai',
  '/training/rag-lab', '/training/agent-lab', '/training/evaluation-safety-lab',
  '/training/operations-lab', '/training/capstone', '/training/assessment',
  '/training/open-learning-map', '/foundation/aima-framework',
  '/applications/solution-patterns', '/applications/evaluation-risk',
  '/knowledge/graph-basics', '/knowledge/logic-reasoning', '/knowledge/kg-applications',
  '/market/positioning', '/vision/dic', '/vision/piv', '/vision/quantitative-ai',
  '/tools/mcp-catalog', '/tools/skill-by-role', '/tools/skillhub-picks', '/ecosystem/opensource',
  '/models/ml-basics', '/models/deep-learning', '/models/llm-training'
]

test('homepage keeps a focused hero and reduced-motion fallback', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('维知 Wiki')
  const brandLogo = page.locator('.VPNavBarTitle .logo')
  await expect(brandLogo).toHaveAttribute('src', /weizhi-mark-v1\.png$/)
  await expect(brandLogo).toBeVisible()
  const logoBounds = await brandLogo.evaluate((element) => {
    const { width, height } = element.getBoundingClientRect()
    return { width, height }
  })
  expect(logoBounds.width).toBeGreaterThanOrEqual(34)
  expect(logoBounds.height).toBeGreaterThanOrEqual(34)
  expect(Math.abs(logoBounds.width - logoBounds.height)).toBeLessThanOrEqual(1)
  const hero = page.locator('.home-hero')
  const title = hero.getByRole('heading', { level: 1 })
  await expect(title).toHaveText(/把 AI 需求.*变成可验证的工程结果/)
  await expect(hero.locator('.hero-actions a')).toHaveCount(2)
  await expect(page.locator('.path-accordion a')).toHaveCount(4)

  const titleLines = await title.evaluate((element) => {
    const style = getComputedStyle(element)
    return element.getBoundingClientRect().height / Number.parseFloat(style.lineHeight)
  })
  expect(titleLines).toBeLessThanOrEqual(3.1)

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.reload()
  const marqueeAnimation = await page.locator('.source-marquee__track').evaluate((element) => getComputedStyle(element).animationName)
  expect(marqueeAnimation).toBe('none')
})

test('homepage exposes stable media metadata and visible keyboard focus', async ({ page }) => {
  await page.goto('/')

  const heroImage = page.locator('.home-hero__media img')
  await expect(heroImage).toHaveAttribute('width', '1536')
  await expect(heroImage).toHaveAttribute('height', '1024')
  await expect(heroImage).toHaveAttribute('fetchpriority', 'high')
  await expect(heroImage).toHaveAttribute('decoding', 'async')

  const articleImage = page.locator('.visual-figure img').first()
  await expect(articleImage).toHaveAttribute('width', '1200')
  await expect(articleImage).toHaveAttribute('height', '640')
  await expect(articleImage).toHaveAttribute('loading', 'lazy')
  await expect(articleImage).toHaveAttribute('decoding', 'async')

  const primaryAction = page.locator('.hero-actions a').first()
  await primaryAction.focus()
  const focusStyle = await primaryAction.evaluate((element) => {
    const style = getComputedStyle(element)
    return { outlineStyle: style.outlineStyle, outlineWidth: style.outlineWidth }
  })
  expect(focusStyle.outlineStyle).not.toBe('none')
  expect(Number.parseFloat(focusStyle.outlineWidth)).toBeGreaterThanOrEqual(2)

  const sectionHeading = page.getByRole('heading', { name: '一条主线' })
  const scrollMarginTop = await sectionHeading.evaluate((element) => Number.parseFloat(getComputedStyle(element).scrollMarginTop))
  expect(scrollMarginTop).toBeGreaterThanOrEqual(80)

  const marqueeAnimation = await page.locator('.source-marquee__track').evaluate((element) => getComputedStyle(element).animationName)
  expect(marqueeAnimation).toBe('none')
  await expect(page.locator('meta[name="theme-color"]')).toHaveCount(2)
})

for (const route of routes) {
  test(`${route} loads without overflow or broken images`, async ({ page }) => {
    const consoleIssues = []
    page.on('console', (message) => {
      if (message.type() === 'error' || message.type() === 'warning') {
        consoleIssues.push({ type: message.type(), text: message.text() })
      }
    })
    const response = await page.goto(route)
    expect(response?.ok()).toBeTruthy()
    await expect(page.locator('h1')).toBeVisible()
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1)
    expect(overflow).toBeFalsy()
    const contentImages = page.locator('.vp-doc img')
    for (let index = 0; index < await contentImages.count(); index += 1) {
      const image = contentImages.nth(index)
      await image.scrollIntoViewIfNeeded()
      await expect.poll(() => image.evaluate((element) => element.complete && element.naturalWidth > 0)).toBeTruthy()
    }
    // Images outside the article body may still be loading; poll so a slow load is not reported as broken.
    await expect.poll(() => page.locator('img').evaluateAll((images) => images.filter((image) => !image.complete || image.naturalWidth === 0).length)).toBe(0)
    const contentImageIssues = await contentImages.evaluateAll((images) => images.map((image) => ({
      src: image.getAttribute('src'),
      hasAlt: image.hasAttribute('alt'),
      hasDimensions: image.hasAttribute('width') && image.hasAttribute('height'),
      hasLoadingHint: image.getAttribute('loading') === 'lazy' || image.getAttribute('fetchpriority') === 'high'
    })).filter((image) => !image.hasAlt || !image.hasDimensions || !image.hasLoadingHint))
    expect(contentImageIssues).toEqual([])
    expect(consoleIssues).toEqual([])
  })
}

test('local search finds the Harness engineering module', async ({ page }) => {
  await page.goto('/training/')
  await page.getByRole('button', { name: /搜索|Search/ }).click()
  const input = page.locator('.VPLocalSearchBox input')
  await input.fill('Harness 工程参考')
  await expect(page.locator('.VPLocalSearchBox')).toContainText('开放学习地图')
})
