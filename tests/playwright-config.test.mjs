import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const loadConfig = async (cacheKey) => (await import(`../playwright.config.mjs?${cacheKey}`)).default

test('site smoke defaults to bundled headless Chromium and permits an explicit standard channel', async () => {
  const originalChannel = process.env.PLAYWRIGHT_BROWSER_CHANNEL
  try {
    delete process.env.PLAYWRIGHT_BROWSER_CHANNEL
    const defaultConfig = await loadConfig(`default-${Date.now()}`)
    assert.equal(defaultConfig.use?.headless, undefined)
    assert.equal(defaultConfig.use?.executablePath, undefined)
    assert.equal(defaultConfig.use?.channel, undefined)

    for (const project of defaultConfig.projects) {
      assert.equal(project.use?.headless, undefined)
      assert.equal(project.use?.executablePath, undefined)
      assert.equal(project.use?.channel, undefined)
      assert.equal(project.use?.browserName, 'chromium')
    }

    process.env.PLAYWRIGHT_BROWSER_CHANNEL = 'chrome'
    const overrideConfig = await loadConfig(`chrome-${Date.now()}`)
    assert.equal(overrideConfig.use?.channel, 'chrome')
    assert.equal(overrideConfig.use?.headless, undefined)
    assert.equal(overrideConfig.use?.executablePath, undefined)
  } finally {
    if (originalChannel === undefined) delete process.env.PLAYWRIGHT_BROWSER_CHANNEL
    else process.env.PLAYWRIGHT_BROWSER_CHANNEL = originalChannel
  }
})

test('site smoke rejects executable paths in the channel override', async () => {
  const originalChannel = process.env.PLAYWRIGHT_BROWSER_CHANNEL
  try {
    process.env.PLAYWRIGHT_BROWSER_CHANNEL = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
    await assert.rejects(loadConfig(`invalid-${Date.now()}`), /standard Playwright browser channel/)
  } finally {
    if (originalChannel === undefined) delete process.env.PLAYWRIGHT_BROWSER_CHANNEL
    else process.env.PLAYWRIGHT_BROWSER_CHANNEL = originalChannel
  }
})

test('test:site validates Playwright configuration before running all browser cases', () => {
  const packageJson = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  assert.match(packageJson.scripts['test:site'], /^node --test tests\/playwright-config\.test\.mjs && playwright test tests\/site-smoke\.spec\.mjs$/)
})

test('Playwright result metadata is ignored by Git', () => {
  const ignoredPath = execFileSync('git', ['check-ignore', '--no-index', 'test-results/.last-run.json'], { encoding: 'utf8' }).trim()
  assert.equal(ignoredPath, 'test-results/.last-run.json')
})
