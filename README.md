# 维知 Wiki

面向 AI 产品、方案、售前及其他非算法人员的静态 AI 知识站。

项目编号：PRJ-202608-003。历史名称：智识中枢 AI 知识库。

网站：https://wiki.weizhihub.cn/

## 本地使用

需要 Node.js 与 npm。在仓库根目录依次运行：

```sh
npm ci
npm run docs:dev
```

构建：`npm run docs:build`；内容测试：`npm run test:training`。

构建产物默认输出到 `docs/.vitepress/dist`（与 Vercel 一致）。如需输出到其他目录，设置环境变量 `WIKI_OUT_DIR`，建议使用绝对路径（相对路径以 `docs/` 为基准），例如：`WIKI_OUT_DIR=/srv/wiki/site npm run docs:build`。

## 版本与验证边界

本仓库保存当前知识站源码，包含尚未发布生产的后续内容候选。提交 GitHub 不代表网站已部署。

2026-12-02：`npm ci` 后内容测试 63/63 通过，`npm run docs:build` 构建通过；站点冒烟与视觉回归测试（desktop + mobile）86/86 通过。`@playwright/test` 已升级到 1.65.2。

浏览器测试需要与当前 Playwright 版本匹配的 Chromium，首次运行前执行 `npx playwright install chromium`。

不包含运行依赖、生成站点、内部验收资料、飞书原文归档及私密配置。第三方资料的来源和使用边界以文章中的声明为准，本次未授予额外再发布许可。
