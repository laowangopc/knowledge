import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import config from '../docs/.vitepress/config.mjs'
import { knowledgeTopics, topicLabel, articleLocation } from '../docs/.vitepress/knowledge-system.mjs'

const docs = fileURLToPath(new URL('../docs/', import.meta.url))
const read = path => readFileSync(join(docs, path), 'utf8')
const flatten = items => items.flatMap(item => [item, ...flatten(item.items ?? [])])
const articleFile = link => link.endsWith('/') ? link.slice(1) + 'index.md' : link.slice(1) + '.md'
const walk = path => readdirSync(path, {withFileTypes:true}).flatMap(entry => entry.isDirectory()
  ? (['.vitepress', 'public', 'superpowers'].includes(entry.name) ? [] : walk(join(path,entry.name)))
  : [join(path, entry.name)])

test('only eight topic headings are numbered; article and subgroup labels have no inherited sequence', () => {
  assert.equal(knowledgeTopics.length, 8)
  assert.deepEqual(config.themeConfig.sidebar.map(item => item.text), knowledgeTopics.map(topicLabel))
  for (const topic of config.themeConfig.sidebar) {
    assert.match(topic.text, /^0[1-8] /)
    for (const item of flatten(topic.items)) assert.doesNotMatch(item.text, /^\d+[.、\s-]/)
  }
})

test('every public article has one canonical location and no article disappears into a fallback bucket', () => {
  const links = flatten(config.themeConfig.sidebar).filter(item => item.link).map(item => item.link)
  assert.equal(links.length, new Set(links).size, 'duplicate canonical locations')
  const files = walk(docs).filter(path => path.endsWith('.md')).map(path => relative(docs,path).replaceAll('\\','/'))
  const expected = files.filter(path => !['index.md','about.md','system/index.md'].includes(path))
  assert.deepEqual(links.map(articleFile).sort(), expected.sort())
  assert.equal(articleLocation('/unknown/new'), undefined)
})

test('topic titles agree across sidebar, home cards and system overview', () => {
  for (const topic of knowledgeTopics) {
    assert.equal(read('system/' + topic.slug + '.md').match(/^# (.+)$/m)[1].trim(), topicLabel(topic))
    assert.ok(read('index.md').includes(topicLabel(topic)), topic.slug + ' home')
    assert.ok(read('system/index.md').includes(topicLabel(topic)), topic.slug + ' overview')
    for (const group of topic.groups) assert.ok(read('system/index.md').includes(group.title), group.title)
  }
})

test('article short titles match their main heading, and location trails show their actual topic and group', () => {
  for (const topic of knowledgeTopics) for (const group of topic.groups) for (const article of group.articles) {
    const content = read(articleFile(article.link))
    if (!article.link.endsWith('/')) {
      const shortTitle = content.match(/^# (.+)$/m)[1].trim().split(/[:：]/)[0]
      assert.equal(article.text, shortTitle, article.link)
    }
    const trail = content.match(/<nav class="reading-context"[\s\S]*?<\/nav>/)?.[0]
    assert.ok(trail, article.link)
    assert.ok(trail.includes(topicLabel(topic)), article.link + ' topic')
    assert.ok(trail.includes(group.title), article.link + ' group')
    if (topic.slug !== 'learning') assert.ok(!trail.includes('配套支线'), article.link + ' must not keep the old learning label')
    assert.equal(articleLocation(article.link)?.topic.slug, topic.slug)
  }
})

test('governance and agent subjects are no longer filed as general learning resources', () => {
  for (const path of ['/applications/evaluation-risk','/practice/quality','/practice/security','/practice/delivery','/practice/collaboration','/practice/api-reliability','/practice/provider-migration']) {
    assert.equal(articleLocation(path)?.topic.slug, 'governance', path)
  }
  for (const path of ['/tools/mcp-catalog','/tools/skill-by-role','/tools/skillhub-picks','/agent/mcp-tool-skill','/practice/long-running-agents']) {
    assert.equal(articleLocation(path)?.topic.slug, 'agents', path)
  }
})

test('the learning chapter still contains all eleven training pages in their existing order', () => {
  const training = knowledgeTopics[7].groups.find(group => group.title === 'AI 培训与实操')
  assert.deepEqual(training.articles.map(item => item.link), [
    '/training/', '/training/readiness', '/training/foundations', '/training/generative-ai',
    '/training/rag-lab', '/training/agent-lab', '/training/evaluation-safety-lab',
    '/training/operations-lab', '/training/capstone', '/training/assessment', '/training/open-learning-map'
  ])
})
