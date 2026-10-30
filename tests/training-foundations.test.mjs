import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { readUtf8, assertHeadings } from './helpers/content.mjs'

const moduleHeadings = ['本页解决什么', '学习目标', '先修要求', '预计时间', '核心知识', '实操任务', '必交产物', '验收标准', '常见错误', '延伸学习']

test('培训总览提供四条路线和完成标准', () => {
  const body = readUtf8('docs/training/index.md')
  for (const route of ['零基础认知路线', '产品与解决方案路线', '开发实操路线', '上线运维路线']) {
    assert.match(body, new RegExp(route))
  }
  assert.match(body, /70 分/)
  assert.match(body, /安全与人工接管.*6/)
  assert.match(body, /才判定结业通过/)
  assert.doesNotMatch(body, /:href=/)
})

test('四条路线的每一步都可点击且所有内部目标存在', () => {
  const body = readUtf8('docs/training/index.md')
  const expectedRoutes = new Map([
    ['零基础认知路线', ['/training/readiness', '/training/foundations', '/training/generative-ai', '/training/rag-lab', '/training/agent-lab', '/training/evaluation-safety-lab', '/training/capstone', '/training/assessment']],
    ['产品与解决方案路线', ['/training/readiness', '/training/foundations', '/training/generative-ai', '/training/rag-lab', '/training/agent-lab', '/training/evaluation-safety-lab', '/training/capstone', '/training/assessment']],
    ['开发实操路线', ['/training/readiness', '/training/foundations', '/training/generative-ai', '/practice/', '/training/rag-lab', '/training/agent-lab', '/training/evaluation-safety-lab', '/training/operations-lab', '/training/capstone', '/training/assessment']],
    ['上线运维路线', ['/training/readiness', '/training/foundations', '/training/generative-ai', '/training/rag-lab', '/training/agent-lab', '/training/evaluation-safety-lab', '/training/operations-lab', '/training/capstone', '/training/assessment']]
  ])

  const sourceForRoute = (route) => {
    const clean = route.replace(/\/$/, '')
    if (route.endsWith('/')) return path.join('docs', clean, 'index.md')
    return path.join('docs', `${clean}.md`)
  }

  for (const [routeName, expectedTargets] of expectedRoutes) {
    const row = body.split(/\r?\n/).find((line) => line.startsWith(`| ${routeName} |`))
    assert.ok(row, `missing route row: ${routeName}`)
    const actualTargets = [...row.matchAll(/\[[^\]]+\]\((\/[^)]+)\)/g)].map((match) => match[1])
    assert.deepEqual(actualTargets, expectedTargets)
    assert.equal(actualTargets.at(-1), '/training/assessment', `${routeName} must end at assessment`)
    if (routeName === '开发实操路线') assert.ok(actualTargets.includes('/training/capstone'))
    for (const target of actualTargets) assert.ok(existsSync(sourceForRoute(target)), `missing source for ${target}`)
  }
})

test('四条路线的强制依赖均在目标模块之前', () => {
  const body = readUtf8('docs/training/index.md')
  const routeNames = ['零基础认知路线', '产品与解决方案路线', '开发实操路线', '上线运维路线']
  const hardDependencies = new Map([
    ['/training/foundations', ['/training/readiness']],
    ['/training/generative-ai', ['/training/foundations']],
    ['/training/rag-lab', ['/training/generative-ai']],
    ['/training/agent-lab', ['/training/generative-ai']],
    ['/training/evaluation-safety-lab', ['/training/rag-lab', '/training/agent-lab']],
    ['/training/operations-lab', ['/training/generative-ai', '/training/rag-lab', '/training/evaluation-safety-lab']],
    ['/training/capstone', ['/training/foundations']],
    ['/training/assessment', ['/training/capstone']]
  ])
  const routeCapstoneDependencies = new Map([
    ['零基础认知路线', ['/training/evaluation-safety-lab']],
    ['产品与解决方案路线', ['/training/evaluation-safety-lab']],
    ['开发实操路线', ['/training/operations-lab']],
    ['上线运维路线', ['/training/operations-lab']]
  ])

  for (const routeName of routeNames) {
    const row = body.split(/\r?\n/).find((line) => line.startsWith(`| ${routeName} |`)) ?? ''
    const targets = [...row.matchAll(/\[[^\]]+\]\((\/[^)]+)\)/g)].map((match) => match[1])
    for (const [module, dependencies] of hardDependencies) {
      const modulePosition = targets.indexOf(module)
      if (modulePosition === -1) continue
      for (const dependency of dependencies) {
        const dependencyPosition = targets.indexOf(dependency)
        assert.ok(dependencyPosition >= 0, `${routeName}: ${module} requires missing ${dependency}`)
        assert.ok(dependencyPosition < modulePosition, `${routeName}: ${dependency} must precede ${module}`)
      }
    }
    const capstonePosition = targets.indexOf('/training/capstone')
    for (const dependency of routeCapstoneDependencies.get(routeName) ?? []) {
      const dependencyPosition = targets.indexOf(dependency)
      assert.ok(dependencyPosition >= 0, `${routeName}: capstone requires missing ${dependency}`)
      assert.ok(dependencyPosition < capstonePosition, `${routeName}: ${dependency} must precede capstone`)
    }
  }
})

test('计划与设计的四条路线与站点闭环保持一致', () => {
  const index = readUtf8('docs/training/index.md')
  const plan = readUtf8('docs/superpowers/plans/2026-08-16-ai-training-system.md')
  const design = readUtf8('docs/superpowers/specs/2026-08-16-ai-training-system-design.md')
  const routeNames = ['零基础认知路线', '产品与解决方案路线', '开发实操路线', '上线运维路线']
  const routeTargets = (body, routeName) => {
    const row = body.split(/\r?\n/).find((line) => line.startsWith(`| ${routeName} |`)) ?? ''
    return [...row.matchAll(/\[[^\]]+\]\((\/[^)]+)\)/g)].map((match) => match[1])
  }

  for (const [indexPosition, routeName] of routeNames.entries()) {
    assert.deepEqual(routeTargets(plan, routeName), routeTargets(index, routeName), `${routeName} differs between plan and index`)
    const sectionNumber = `5.${indexPosition + 1}`
    const section = design.match(new RegExp(`### ${sectionNumber} ${routeName}([\\s\\S]*?)(?=\\n### |\\n## )`))?.[1] ?? ''
    const designTargets = [...section.matchAll(/\[[^\]]+\]\((\/[^)]+)\)/g)].map((match) => match[1])
    assert.deepEqual(designTargets, routeTargets(index, routeName), `${routeName} differs between design and index`)
  }
})

test('课程清单和下载链接均为静态链接且目标文件存在', () => {
  const body = readUtf8('docs/training/index.md')
  const expectedTrainingTargets = [
    '/training/readiness', '/training/foundations', '/training/generative-ai', '/training/rag-lab',
    '/training/agent-lab', '/training/evaluation-safety-lab', '/training/operations-lab',
    '/training/capstone', '/training/assessment', '/training/open-learning-map'
  ]
  for (const target of expectedTrainingTargets) {
    assert.match(body, new RegExp(`\\[[^\\]]+\\]\\(${target.replaceAll('/', '\\/')}\\)`))
    assert.ok(existsSync(path.join('docs', `${target}.md`)), `missing source for ${target}`)
  }

  const trainingPages = readdirSync('docs/training').filter((name) => name.endsWith('.md'))
  for (const page of trainingPages) {
    const pageBody = readUtf8(path.join('docs/training', page))
    for (const match of pageBody.matchAll(/href="\/training\/([^"#]+\.(?:csv|md))"/g)) {
      assert.ok(existsSync(path.join('docs/public/training', match[1])), `${page} links to missing ${match[1]}`)
    }
  }
})

test('入学诊断输出四种推荐结果', () => {
  const body = readUtf8('docs/training/readiness.md')
  assert.equal([...body.matchAll(/^\| \d+ \|/gm)].length, 12)
  assert.match(body, /不上传结果/)
  assert.match(body, /不在此页填写客户信息、账号凭据或任何敏感材料/)
  for (const result of ['A：零基础认知', 'B：产品与解决方案', 'C：开发实操', 'D：上线运维']) {
    assert.match(body, new RegExp(result))
  }
})

test('基础模块遵守统一结构和非算法边界', () => {
  const body = readUtf8('docs/training/foundations.md')
  assertHeadings(body, moduleHeadings)
  assert.match(body, /不做公式推导/)
  for (const concept of ['训练集', '测试集', '过拟合', '向量', 'Transformer', 'NLP']) {
    assert.match(body, new RegExp(concept))
  }
})

test('培训入口将学习计划模板作为原始 Markdown 下载', () => {
  const body = readUtf8('docs/training/index.md')
  assert.match(body, /<a href="\/training\/learning-plan-template\.md" download="learning-plan-template\.md">下载学习计划模板<\/a>/)
  assert.match(readUtf8('docs/public/training/learning-plan-template.md'), /仅在本地填写，不要填入密钥、客户隐私或未授权材料/)
})
