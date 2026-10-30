import { test, expect } from '@playwright/test'

// Regression test for: ISSUE-004 through ISSUE-007 homepage hero and tablet navigation layout defects,
// plus ISSUE-009 path card title alignment reported by the user on 2026-08-18.
// Added after QA discovery on 2026-08-18
const cases = [
  { width: 1307, height: 768 },
  { width: 1160, height: 768 },
  { width: 1046, height: 768 },
  { width: 901, height: 900 },
  { width: 900, height: 1100 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 }
]

for (const viewport of cases) {
  test(`homepage hero geometry remains stable at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')

    const title = page.locator('.home-hero__title')
    const copy = page.locator('.home-hero__copy')
    const figure = page.locator('.home-hero__media')
    const image = figure.locator('img')
    const caption = figure.locator('figcaption')

    await expect(title).toBeVisible()
    await expect(image).toBeVisible()
    await expect(title.locator('.hero-inline-visual')).toHaveCount(0)
    await expect.poll(() => image.evaluate((element) => element.naturalWidth)).toBeGreaterThan(0)

    const geometry = await page.evaluate(() => {
      const title = document.querySelector('.home-hero__title')
      const copy = document.querySelector('.home-hero__copy')
      const figure = document.querySelector('.home-hero__media')
      const image = figure?.querySelector('img')
      const caption = figure?.querySelector('figcaption')
      if (!(title && copy && figure && image && caption)) throw new Error('homepage hero is incomplete')

      const rect = (element) => {
        const value = element.getBoundingClientRect()
        return { x: value.x, y: value.y, width: value.width, height: value.height, right: value.right, bottom: value.bottom }
      }
      const titleStyle = getComputedStyle(title)
      const pathRows = new Map()
      for (const card of document.querySelectorAll('.path-accordion > a')) {
        const cardTop = Math.round(card.getBoundingClientRect().top)
        const cardTitle = card.querySelector('strong')
        if (!cardTitle) continue
        const titleTop = cardTitle.getBoundingClientRect().top
        const row = pathRows.get(cardTop) ?? []
        row.push(titleTop)
        pathRows.set(cardTop, row)
      }
      return {
        titleLines: title.getBoundingClientRect().height / Number.parseFloat(titleStyle.lineHeight),
        copy: rect(copy),
        figure: rect(figure),
        image: rect(image),
        caption: rect(caption),
        naturalRatio: image.naturalWidth / image.naturalHeight,
        captionPosition: getComputedStyle(caption).position,
        pathTitleRows: [...pathRows.values()],
        pageOverflows: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
      }
    })

    expect(geometry.titleLines).toBeLessThanOrEqual(3.1)
    expect(geometry.pageOverflows).toBeFalsy()
    // The responsive card may keep a thin frame, but must never recreate the former 68–95px letterbox.
    expect(Math.abs(geometry.image.y - geometry.figure.y)).toBeLessThanOrEqual(12)
    expect(Math.abs(geometry.image.height - geometry.image.width / geometry.naturalRatio)).toBeLessThanOrEqual(2)
    expect(geometry.captionPosition).toBe('static')
    expect(geometry.caption.y).toBeGreaterThanOrEqual(geometry.image.bottom - 1)
    for (const row of geometry.pathTitleRows) {
      expect(Math.max(...row) - Math.min(...row)).toBeLessThanOrEqual(1)
    }

    if (viewport.width <= 900) {
      expect(geometry.figure.y).toBeGreaterThan(geometry.copy.bottom)
    } else {
      expect(geometry.figure.x).toBeGreaterThan(geometry.copy.right)
    }

    const menu = page.locator('.VPNavBarMenu')
    const hamburger = page.locator('.VPNavBarHamburger')
    if (viewport.width <= 1160) {
      await expect(menu).toBeHidden()
      await expect(hamburger).toBeVisible()
      await hamburger.click()
      const navScreen = page.locator('.VPNavScreen')
      await expect(navScreen).toBeVisible()
      await expect(navScreen.locator('a')).toHaveCount(10)
    } else {
      await expect(menu).toBeVisible()
      await expect(hamburger).toBeHidden()
    }
  })
}
