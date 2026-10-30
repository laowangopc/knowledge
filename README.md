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

## 版本与验证边界

本仓库保存当前知识站源码，包含尚未发布生产的后续内容候选。提交 GitHub 不代表网站已部署。

2026-10-31：内容测试 63/63 通过；现有本机依赖环境的构建因无法解析 `@fontsource-variable/geist` 失败，未宣称本轮构建或浏览器验收通过。该依赖已列入 package.json 和锁文件。

不包含运行依赖、生成站点、内部验收资料、飞书原文归档及私密配置。第三方资料的来源和使用边界以文章中的声明为准，本次未授予额外再发布许可。
