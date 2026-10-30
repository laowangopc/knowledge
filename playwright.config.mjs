import { defineConfig } from '@playwright/test'

const localHosts = '127.0.0.1,localhost'
process.env.NO_PROXY = [process.env.NO_PROXY, localHosts].filter(Boolean).join(',')
process.env.no_proxy = [process.env.no_proxy, localHosts].filter(Boolean).join(',')

const standardBrowserChannels = new Set(['chrome', 'chrome-beta', 'chrome-dev', 'chrome-canary', 'msedge', 'msedge-beta', 'msedge-dev', 'msedge-canary'])
const browserChannel = process.env.PLAYWRIGHT_BROWSER_CHANNEL?.trim()
if (browserChannel && !standardBrowserChannels.has(browserChannel)) {
  throw new Error('PLAYWRIGHT_BROWSER_CHANNEL must be a standard Playwright browser channel')
}

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  use: { baseURL: 'http://127.0.0.1:5173', ...(browserChannel ? { channel: browserChannel } : {}) },
  webServer: {
    command: 'npm run docs:dev',
    url: 'http://127.0.0.1:5173',
    reuseExistingServer: false,
    timeout: 120_000
  },
  projects: [
    { name: 'desktop', use: { browserName: 'chromium', viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { browserName: 'chromium', viewport: { width: 390, height: 844 }, isMobile: true } }
  ]
})
