import { test, expect } from '@playwright/test'

// Regression: ISSUE-008 — showcase grids exposed empty background tracks on incomplete rows
// Found by /qa on 2026-08-18
// Report: .gstack/qa-reports/qa-report-127-0-0-1-2026-08-18.md
const cases = [
  { width: 1440, height: 900, expected: { zone: 3, skillhub: 3 } },
  { width: 1046, height: 768, expected: { zone: 3, skillhub: 2 } },
  { width: 768, height: 1024, expected: { zone: 3, skillhub: 2 } },
  { width: 390, height: 844, expected: { zone: 1, skillhub: 1 } }
]

async function gridMetrics(page, route) {
  await page.goto(route)
  await page.locator('.showcase-grid').first().waitFor({ state: 'visible' })
  return page.locator('.showcase-grid').evaluateAll((grids) => grids.map((grid) => {
    const tracks = getComputedStyle(grid).gridTemplateColumns.match(/\d+(?:\.\d+)?px/g) ?? []
    const childCount = [...grid.children].filter((child) => {
      const rect = child.getBoundingClientRect()
      return rect.width > 0 && rect.height > 0
    }).length
    return { childCount, trackCount: tracks.length, hasEmptyTrack: tracks.length > 0 && childCount % tracks.length !== 0 }
  }))
}

for (const viewport of cases) {
  test(`showcase grids have no visible empty tracks at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)

    const zone = await gridMetrics(page, '/tools/mcp-skill-zone')
    expect(zone).toEqual([
      { childCount: 3, trackCount: viewport.expected.zone, hasEmptyTrack: false },
      { childCount: 3, trackCount: viewport.expected.zone, hasEmptyTrack: false }
    ])

    const skillhub = await gridMetrics(page, '/tools/skillhub-picks')
    expect(skillhub).toEqual([{ childCount: 18, trackCount: viewport.expected.skillhub, hasEmptyTrack: false }])
  })
}
