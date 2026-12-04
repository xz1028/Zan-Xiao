# ZX · 肖赞的个人网站

肖赞（Zan Xiao）的 AI × 电气工程个人主页，用于整理研究方向、项目、论文、经历与联系方式。网站在开源项目基础上逐步定制，保留巨大 ZX、工程线框与黑白视觉；来源和许可集中记录在 [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) 与 [LICENSE](LICENSE)。

源代码仓库：[xz1028/Zan-Xiao](https://github.com/xz1028/Zan-Xiao)。正式网站：[zanxiao.top](https://zanxiao.top)，部署于腾讯云。更新流程见[维护说明](docs/maintenance.md)。

## 本地运行

使用 Node.js 24.11.0、pnpm 12.4.2 和现有锁文件，不需要升级依赖。腾讯云构建配置在 `edgeone.json`，GitHub CI 使用相同 Node 版本；不使用会触发平台额外下载的 `.nvmrc`。

```bash
pnpm install --frozen-lockfile
cp .env.example .env.local
pnpm dev
```

打开 <http://localhost:3000>。复制的 `.env.example` 将 `NEXT_PUBLIC_APP_URL` 设置为本地地址；腾讯云生产环境应设置为 `https://zanxiao.top`，保存后重新构建部署。未配置该变量时回落正式域名，避免生成 localhost 的规范链接和站点地图。`src/config/site.ts` 统一生成站点 URL 与域名。若采用自定义开发域名，需与 `next.config.ts` 的 `allowedDevOrigins` 一致。

技术栈为 Next.js 16.3.5（App Router）、React 19、TypeScript、Tailwind CSS v4、MDX、Motion 和 Vitest。

## 公开页面与语言

公开页面使用 `/zh` 或 `/en` 语言前缀：

| 中文              | 英文              | 内容                     |
| ----------------- | ----------------- | ------------------------ |
| `/zh`             | `/en`             | 首页、完整项目与经历概览 |
| `/zh/research`    | `/en/research`    | 研究方向与论文           |
| `/zh/career`      | `/en/career`      | 经历与职业方向           |
| `/zh/contact`     | `/en/contact`     | 直接联系方式与英文 CV    |
| `/zh/blog`        | `/en/blog`        | 文章列表与搜索           |
| `/zh/blog/<slug>` | `/en/blog/<slug>` | 对应语言的文章正文       |

无语言前缀入口根据已保存选择、浏览器语言和英文兜底选择语言。现有未启用的演示、赞助、评价与作品集不作为公开导航内容。媒体与作品集本轮只做规划，见 [docs/media-options.md](docs/media-options.md) 和 [docs/portfolio-plan.md](docs/portfolio-plan.md)。

## 内容维护

| 内容                                       | 当前入口                                                       |
| ------------------------------------------ | -------------------------------------------------------------- |
| 技术栈分组与稳定技能 ID                    | `src/i18n/toolkit.ts`（名称在 `src/i18n/content.ts`）          |
| 界面中英文文案                             | `src/i18n/dictionaries.ts`                                     |
| 当前双语正文、项目、论文、经历、教育、技能 | `src/i18n/content.ts`                                          |
| 双语文章标题、摘要和正文                   | `src/i18n/posts.ts`                                            |
| 语言路由与偏好                             | `src/i18n/`、`src/proxy.ts`                                    |
| 个人基本信息与机器可读内容的基础数据       | `src/features/portfolio/data/user.ts`                          |
| 真实社交账号                               | `src/features/portfolio/data/social-links.ts`                  |
| 站点 origin、源码仓库、许可链接            | `src/config/site.ts`                                           |
| 当前页面结构与共享界面                     | `src/app/[locale]/`、`src/components/localized/`               |
| ZX 几何                                    | `src/features/portfolio/components/anx-mark-solid-geometry.ts` |

`src/features/doc/content/blog/*.mdx` 和其他旧数据入口仍服务部分既有内容工具；修改它们不等于修改当前双语页面正文。维护时先查看当前页面的实际 import，避免两套数据不同步。未确认日期、指标、链接与论文状态应留空或明确标记，不能补造。

2026-12-04：首页按 About & Education、Selected projects、Publications、Research and intern experience、Tech stack、SELECTED AWARDS & HONORS、LEADERSHIP & EXTRA-CURRICULAR ACTIVITIES、Let's connect 排列，展示全部 8 个 CV 项目与 5 项活动。首页及主导航暂不展示笔记，原文章链接保留。

论文状态以用户 2026-12-04 提供的新 About 为准：EPSR 文章标记为已发表，未补造日期或 DOI。下载的原 PDF 仍保留原有“修改后重投”表述，待用户提供更新文件后替换。

英文简历已替换为 `public/ZX-CV.pdf`，与用户提供的更新版 PDF 字节一致。所有活动下载入口已更新，旧 DOCX 已从工作树移除；基础版 Git 历史保留。下载配置见 `src/config/contact.ts`。

调整 ZX 几何后，执行 `node scripts/generate-zx-icons.mjs` 可重新生成 favicon、Apple touch icon、应用图标与 maskable 图标。脚本读取同一 `GLYPH_PATH` 并用项目已有的 sharp 栅格化，OG 路由直接导入该几何。

## 配置与验证

`.env.example` 提供本地 origin，并将可选统计、反馈、广告及外部接口配置留空。仅启用实际需要且已经配置的功能；不要提交 `.env.local` 或密钥。

```bash
pnpm test:run
pnpm lint
pnpm format:check
pnpm build
pnpm check-types
```

类型检查放在构建之后：Next.js 构建会生成本项目依赖的路由类型。生产构建成功并不代表已经部署，也不代表远程 CI 已执行。

## 迭代记录

- 阶段 A 基线：`68f9523c76049035764a0bd5437f40ce50885d4f`；该阶段实际验证为 58 项测试与生产构建通过。
- B1–B8：双语、三主题、内容与论文状态、巨大 ZX、公开品牌、PDF 与联系、可用性、动效已分主题提交。具体版本和验收证据见 [实际阶段记录](docs/iteration-results.md)。
- 设计与实施范围见 [设计说明](docs/superpowers/specs/2026-12-03-zx-ai-ee-design.md)、[实施计划](docs/superpowers/plans/2026-12-03-zx-implementation.md) 和 [阶段规划](docs/iteration-plan.md)。CI 配置覆盖 main 推送和 PR；本地检查与远端实际运行结果分开记录。

## 偏好与渲染

语言 URL 优先，其次为保存的选择与浏览器语言。选择写入 localStorage 和 Cookie；Cookie 不可用时，无前缀跳转后的客户端恢复仍可读取本地选择。localStorage 不可用时保留 URL 和浏览器语言回退。

共享根布局为 HTML lang 读取 Proxy 传入的语言头，因此公开 HTML 使用按请求服务端渲染。字典正文直接存在于服务端响应中；本轮没有把它标成静态生成。

三主题复用 next-themes，默认 system。Motion 全局遵循系统减少动画偏好，滚动 reveal 只应用到屏幕外内容；没有 JavaScript 时正文直接可见。未配置的外部统计不参与首页渲染，字体沿用本地可用资源。

首屏短句由 `src/components/localized/auto-intro.tsx` 自动向上轮播，每段停留 1.5 秒，文案位于双语字典的 `hero.stories`。不需要点击数字或滚动页面，没有固定滚动区域。鼠标停在文字上、手动暂停、离开可见区域或切换后台标签时暂停；减少动画偏好或无 JavaScript 时按普通文档流呈现全部短句。巨大 ZX 的几何与交互动效保持。

每个内容栏目标题右侧都有独立的展开/收起按钮，默认全部展开。收起时保留标题、编号和锚点，正文从键盘导航与可访问性树中隐藏；重新打开后恢复完整正文。状态仅在当前页面保留，刷新或切换语言后默认展开。
