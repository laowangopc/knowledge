# 小程序版改造清单

依据 2026-10-31 对仓库的校验整理，用于把维知 Wiki 内容迁移到微信小程序（或抖音小程序）时逐项处理。网站本身不需要按此清单修改。平台规则会变，动手前以微信公众平台、抖音开放平台的当前规则为准。

## 1. 外链（小程序内无法打开）

全站正文约 120 个站外链接（含 39 个 GitHub 仓库）。个人主体小程序不支持 web-view，企业主体也只能打开已配置业务域名的页面。

处理方式：保留文字说明，链接改为“复制链接”按钮或直接删除；纯资源导航页不进入小程序。

| 页面 | 外链数 | 建议 |
|---|---|---|
| `references.md` | 68 | 不上小程序，或只保留书目名称 |
| `training/open-learning-map.md` | 28 | 不上小程序，或改成复制链接 |
| `ecosystem/opensource.md` | 27 | 不上小程序，或改成复制链接 |
| `practice/google-ai.md` | 6 | 见第 2 节 |
| `agent/platforms.md` | 6 | 改成复制链接 |
| `practice/openai.md`、`practice/claude.md` | 各 5 | 见第 2 节 |
| 其余 34 页 | 1–4 | 多为“来源”链接，改成文末复制链接 |

## 2. 境外 AI 服务相关页面（审核风险）

以 OpenAI、Claude、Google 产品为主题的页面，过审风险最高，建议首版不上或改写为“通用方法 + 国内可用工具”：

- `practice/openai.md`、`practice/claude.md`、`practice/claude-code.md`、`practice/google-ai.md`
- `practice/provider-migration.md`、`practice/long-running-agents.md`、`practice/api-reliability.md`

只在来源处引用境外资料的页面（如 `agent/*`、`training/*`），保留方法内容，去掉或弱化外链即可。

## 3. 个人联系方式与引流

- `about.md` 第 41、45 行：个人微信号、QQ 号。小程序内建议删除，改为“公众号/客服消息”等平台内渠道。
- `.vitepress/config.mjs` 导航“在线咨询”（weizhihub.cn/consult）：小程序内无法跳转，改为平台内客服。
- 抖音端：视频、评论、主页不直接提微信或微信小程序，考虑抖音小程序或视频号路线。

## 4. 版权与商用许可（挂广告即属商用）

| 页面 | 问题 | 处理 |
|---|---|---|
| `cases/fde-patterns.md` | 主要依据 Datawhale FDE100 案例，案例页未找到许可声明 | 核实许可或联系 Datawhale；不能确认可商用前不上小程序，或改写为不依赖其案例细节的原创内容 |
| `training/open-learning-map.md` | 列出 MIT OCW 等 CC BY-NC-SA 资源 | 现为只链接、不复制，可保留；不要把这些课程内容搬进带广告页面 |

## 5. 建议标为“进阶/选读”的页面

对非算法读者偏深，小程序首版可不上，网站上加“进阶”标记：

- `models/search-csp-games.md`
- `knowledge/logic-reasoning.md`
- `vision/dic.md`、`vision/piv.md`
- `models/deep-learning.md` 中 RNN/LSTM/ConvLSTM 段落

## 6. 技术迁移

- 页面形态：VitePress 站点不能直接放入小程序，需把 Markdown 转为小程序原生页面（富文本组件渲染或构建时转 JSON）。
- 图片：17 个页面引用 SVG/PNG/WebP 图，SVG 建议统一转 PNG/WebP。
- 下载模板：正文约 100 处链接到 `/training/*.csv|md|mjs` 模板，小程序内改为页面内展示或复制文本。
- 首页动画（GSAP）、本地搜索：需在小程序里重做或去掉。
- 备案与类目：小程序需 ICP 备案；类目选择注意个人主体对资讯、教育类的限制。

## 7. 定期复核

厂商相关页面的核验日期多为 2026-09-20，建议每季度复核一次，并更新页面中的核验日期。
