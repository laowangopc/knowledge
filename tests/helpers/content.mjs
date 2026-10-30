import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'

export const repoRoot = fileURLToPath(new URL('../../', import.meta.url))

export function readUtf8(relativePath) {
  return readFileSync(resolve(repoRoot, relativePath), 'utf8')
}

export function assertHeadings(body, headings) {
  for (const heading of headings) {
    assert.match(body, new RegExp(`^## ${heading}$`, 'm'), `缺少二级标题：${heading}`)
  }
}

export function assertCsvHeader(relativePath, expectedHeader) {
  const firstLine = readUtf8(relativePath).split(/\r?\n/, 1)[0]
  assert.equal(firstLine, expectedHeader)
}
