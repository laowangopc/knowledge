import test from 'node:test';
import assert from 'node:assert/strict';
import config from '../docs/.vitepress/config.mjs';
import {readUtf8} from './helpers/content.mjs';

const navigationLinks = items => items.flatMap(item => [item.link, ...navigationLinks(item.items ?? [])]).filter(Boolean);

for (const [slug,marker] of [['openai','OAI-01'],['google-ai','GOO-01'],['provider-migration','MIG-01']]) {
  test(`${slug} 有课程入口、任务边界与验收`,()=>{
    const body=readUtf8(`docs/practice/${slug}.md`);
    assert.equal((body.match(/^# /gm)||[]).length,1);
    assert.ok(body.includes(marker));
    assert.match(body,/2026-09-20/);
    assert.match(body,/\/training\//);
    assert.match(body,/未测试|未做真实|未调用服务/);
    assert.ok(navigationLinks(config.themeConfig.sidebar).includes(`/practice/${slug}`));
    assert.ok(readUtf8('docs/practice/index.md').includes(`/practice/${slug}`));
  });
}
test('跨平台模板下载采用原始 Markdown 链接',()=>{
  assert.match(readUtf8('docs/practice/provider-migration.md'),/download="provider-migration-template.md"/);
  assert.match(readUtf8('docs/public/training/provider-migration-template.md'),/未运行不得填为通过/);
});
test('多模态与检索练习有固定可链接标题',()=>{
  assert.match(readUtf8('docs/training/generative-ai.md'),/## 多模态输入的核验练习/);
  assert.match(readUtf8('docs/training/rag-lab.md'),/## 私有检索与联网搜索的边界/);
});
