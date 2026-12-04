# 个人网站本轮实际交付记录

核查日期：2026-12-03。仓库：xz1028/Zan-Xiao，main。这里记录实际实施与验证，不将原计划视为完成证据。

## 结果

- 保留基础版 ZX 几何，1440×900 视口下从约 569×298 增至 710×372，宽高约增加 25%。底部、图标与 OG 使用同一真实 ZX。
- 中英界面与五篇笔记完整本地化；URL、页面语言、元数据和搜索查询一致。偏好存储具备不可用时回退。
- 三主题显式选择并持久化，默认跟随系统；复用 next-themes 系统变化监听。
- 首页按 AI × 电气主线排列，精选四项交叉项目，原有经历页列出八项真实项目；修正机器人与 Safety Guard 奖项归属。
- 论文状态：3 已发表、1 在投，0 准备中；隐藏空分组。15 条荣誉及 1 项软件著作权按 CV 保留，未擅自消解奖学金年份疑点。
- 所给英文 CV 原样作为 ZX-CV.pdf；活动 DOCX 入口清除。邮箱、电话、GitHub 直接可用。
- 手机导航、焦点、跳到正文、锚点、搜索空态、双语404和禁用镜像404均接入。
- 首屏静态可读，reveal 只用于屏幕外内容，减少动画时取消位移与动态效果；字体 preload 缩至2项。
- 视频、证件照和作品集页面未加入。原 craft 实现及 templates 未修改；只是移除全局发现入口并关闭未启用镜像的路由。LICENSE 与基础版字节一致。

## 实际验证

| 检查                     | 实际结果                                                                                                |
| ------------------------ | ------------------------------------------------------------------------------------------------------- |
| Vitest                   | 22 文件，79 项通过                                                                                      |
| ESLint                   | 0 错误；5 条基础版既有警告                                                                              |
| Next.js production build | 通过，16.3.5 默认构建器                                                                                 |
| TypeScript               | 构建后 tsc --noEmit 通过                                                                                |
| 浏览器视口               | 320/390/640/768/1440；无横向溢出和控件裁切，中文320px另行确认                                           |
| 浏览器偏好               | 三主题选择后刷新保留；当前system解析为深色；中英切换、刷新和根入口保留语言                              |
| 浏览器交互               | 搜索空结果友好提示；快速输入后切语言保留 q、其他查询和锚点；菜单从主题控件按Esc关闭且恢复清晰焦点       |
| HTTP smoke               | 20个中英页面/文章200，lang及canonical正确；外链属性正确；PDF响应及哈希正确；旧DOCX/未知页面/禁用入口404 |
| 媒体/字体                | 首页0个 video/iframe/img，2个font preload；所有已检查活动页面无嵌入媒体                                 |
| 独立审查                 | 两项P2已修复并经限定复核：禁用镜像发现入口、Esc覆盖范围；另修复实际浏览器发现的桌面按钮和查询时序       |

复验脚本：先运行生产服务，再执行 `python3 scripts/verify-http.py`；默认检查 http://localhost:3000，可通过 ZX_VERIFY_ORIGIN 指定源站。
完整命令为 `pnpm test:run`、`pnpm lint`、`pnpm format:check`、`pnpm build`、`pnpm check-types`。本机使用同一 node_modules 的对应二进制执行；格式检查在文档最终整理后单独执行。

## 验证边界

未在浏览器中实际切换操作系统的主题或减少动画设置；已验证当前系统色解析、三模式持久化、减少动画的位移辅助函数及 CSS/Provider/媒体监听实现。未声称 Lighthouse 分数、真实用户性能、第三方论文收录核验或已部署。公开 HTML 为共享根布局按请求服务端渲染，而非静态生成。

5条既有lint警告来自 ui/dialog、registry/glow-card-grid 的Tailwind组合写法及未启用机械模板的effect依赖，不影响本轮活动页面；未为清警告修改作品集或模板实现。

全量测试曾因旧回归用例要求保留模板作者脚本跳转而失败；该用例按已批准的新行为修订后通过。Turbopack曾拒绝外部node_modules符号链接，改为本地依赖副本后构建通过，依赖版本与锁文件未升级。

CI已配置main推送和PR触发；本地结果不代表远端CI成功，远端运行状态以GitHub Actions和交付时的任务状态记录为准。正式域名仍需部署时填写实际 NEXT_PUBLIC_APP_URL。

## 分主题文件与版本

### A · 68f9523

`chore: preserve original portfolio baseline`

原ZIP445文件逐字节保留，旧Hugo历史接续；58项测试与基础版生产构建通过。

### B1 · d963394

`feat: add Chinese and English interface`

`docs/superpowers/plans/2026-12-03-zx-implementation.md`, `src/app/[locale]/[...missing]/page.tsx`, `src/app/[locale]/blog/[slug]/page.tsx`, `src/app/[locale]/blog/page.tsx`, `src/app/[locale]/career/page.tsx`, `src/app/[locale]/contact/page.tsx`, `src/app/[locale]/layout.tsx`, `src/app/[locale]/not-found.tsx`, `src/app/[locale]/page.tsx`, `src/app/[locale]/research/page.tsx`, `src/app/layout.tsx`, `src/components/localized/blog.tsx`, `src/components/localized/controls.tsx`, `src/components/localized/sections.tsx`, `src/components/localized/shell.tsx`, `src/components/providers.tsx`, `src/components/theme-toggle.tsx`, `src/i18n/config.test.ts`, `src/i18n/config.ts`, `src/i18n/content.ts`, `src/i18n/dictionaries.test.ts`, `src/i18n/dictionaries.ts`, `src/i18n/page.ts`, `src/i18n/posts.ts`, `src/i18n/preferences.ts`, `src/i18n/provider.tsx`, `src/proxy.ts`, `src/styles/zx.css`

### B2 · 4854fa3

`feat: add explicit light dark and system themes`

`src/components/theme-toggle.test.ts`, `src/components/theme-toggle.tsx`

### B3 · 3bd546a

`feat: align content with AI and electrical research`

`src/app/[locale]/page.tsx`, `src/components/localized/sections.tsx`, `src/features/portfolio/data/awards.tsx`, `src/features/portfolio/data/career.ts`, `src/features/portfolio/data/experiences.tsx`, `src/features/portfolio/data/projects.tsx`, `src/i18n/content.ts`, `src/i18n/projects.test.ts`, `src/i18n/projects.ts`, `src/i18n/publications.test.ts`, `src/i18n/publications.ts`, `src/styles/zx.css`

### B4 · 317a766

`feat: retain the large ZX visual identity`

`src/features/portfolio/components/anx-mark-solid.tsx`, `src/features/portfolio/components/zx-mark.test.ts`

### B5 · 9952028

`refactor: replace template branding with ZX`

`.env.example`, `README.md`, `THIRD-PARTY-NOTICES.md`, `package.json`, `public/apple-touch-icon.png`, `public/favicon-dark.svg`, `public/favicon.svg`, `public/icon-192x192.png`, `public/icon-512x512.png`, `public/maskable-icon.png`, `scripts/generate-zx-icons.mjs`, `src/app/layout.tsx`, `src/app/manifest.webmanifest`, `src/app/og/domain/route.tsx`, `src/app/og/page.tsx`, `src/app/og/simple/route.tsx`, `src/app/vcard/route.ts`, `src/components/localized/brand.test.ts`, `src/components/site-footer-brand.tsx`, `src/config/json-ld.ts`, `src/config/legacy-redirects.ts`, `src/config/site.ts`, `src/styles/zx.css`

### B5 回归检查 · 676fc85

`test: verify redirects stay within the personal site`

`next.config.ts`, `src/config/legacy-redirects.test.ts`

### B6 · ce7e861

`feat: provide direct contact and PDF CV downloads`

`public/ZX-CV.pdf`, `public/cv.docx`, `src/app/(llms)/about.md/route.ts`, `src/app/[locale]/page.tsx`, `src/components/localized/sections.tsx`, `src/components/localized/shell.tsx`, `src/components/markdown.tsx`, `src/config/contact.test.ts`, `src/config/contact.ts`, `src/features/portfolio/components/career-panels.tsx`, `src/features/portfolio/data/user.ts`, `src/i18n/content.ts`, `src/i18n/dictionaries.ts`

### B7 · 8334b61

`fix: improve mobile navigation focus and empty states`

`src/app/(llms)/llms.txt/route.ts`, `src/app/not-found.tsx`, `src/app/sitemap.test.ts`, `src/app/sitemap.ts`, `src/components/localized/blog.tsx`, `src/components/localized/navigation.tsx`, `src/components/localized/shell.tsx`, `src/proxy.test.ts`, `src/proxy.ts`, `src/styles/zx.css`

### B8 · d012c63

`perf: respect reduced motion and keep content readable`

`src/app/[locale]/layout.tsx`, `src/app/layout.tsx`, `src/components/localized/reveal.tsx`, `src/components/providers.tsx`, `src/features/portfolio/components/anx-mark-solid-geometry.ts`, `src/features/portfolio/components/anx-mark-solid.tsx`, `src/features/portfolio/components/mark-motion.test.ts`, `src/lib/fonts.ts`, `src/styles/zx.css`

### 内容复核 · c390c6d

`fix: align education honours with the CV`

`src/features/portfolio/data/education.ts`

### 交互与发现入口复核 · 9c8aa59

`fix: preserve search state and close inactive routes`

`src/app/robots.txt/route.ts`, `src/components/localized/blog.tsx`, `src/components/localized/navigation.tsx`, `src/proxy.test.ts`, `src/proxy.ts`, `src/styles/zx.css`

### 文本状态一致性复核 · c7f067f

`fix: keep research status consistent in text mirrors`

`src/features/portfolio/data/user.ts`：让机器可读 About 的期刊稿状态与当前双语正文、CV一致。

### B9 · 本记录所属的收尾提交

`.github/workflows/ci.yml`、`README.md`、`handoff.md`、`docs/iteration-results.md`、阶段计划/设计文档、`scripts/verify-http.py`。

全量格式检查已通过。CI配置覆盖main/PR，HTTP验证脚本可复跑；仓库提交SHA和实际推送/远端CI状态在交付消息与任务状态入口记录。

## 待确认事项

- 正式部署平台与域名；本轮仅提交源代码与保留本地预览。
- CV中奖学金重复/年份疑点，保持输入原样。
- 如后续加入视频或照片，先确认具体素材；作品集内容和页面留待后续单独授权。

## 页脚 ZX 动效回归修复（2026-12-03）

品牌替换时页脚被误简化为静态 SVG，丢失基础版的鼠标跟随渐变。本次恢复相同类型的水平渐变跟随和离开后回中，沿用当前 ZX 共享字形与尺寸；使用唯一 gradient id。减少动画时固定渐变位置，触屏保持静态。

改动文件：`src/components/site-footer-brand.tsx`、`src/components/footer-highlight.ts`、`src/components/footer-highlight.test.ts`、`src/components/localized/brand.test.ts`。

先用页脚渐变存在性测试复现失败，再恢复交互。23 个测试文件共82项通过；定向 ESLint、生产构建及构建后的类型检查通过。浏览器实际点击左右位置后页脚渐变 x1 从约142.90变为329.74；首屏光效 cx 从约86.46变为426.59，并观测到按压后的回弹变换。实际浏览器环境为可悬停、减少动画关闭。

当前预览标签已刷新到此修复并停在页脚；本次没有改动字号、几何路径、PDF入口、媒体或作品集。远端CI状态以该提交的Actions记录为准。

## 分组图标技术栈（2026-12-03）

用户确认“分组＋图标徽章、品牌彩色图标”方案后，将原技能标签墙改为 AI与数据、Agent应用、电气与仿真、Web开发四组，语言能力独立一行。23个工具/语言条目带图标，11项方法与实践作为各组的文字说明；原34项技能中英文标签逐项保留，未增加熟练度或经验主张。技能改用稳定ID，分组与图标配置独立维护。

复用原有图形，并从固定版本 Devicon 补充6个本地SVG；生成内联React图标，保留原始输入、来源、MIT许可和生成脚本。没有额外图标CDN请求或依赖升级。没有本地品牌图形的工具使用概念图标配准确名称。

修改范围：`src/i18n/toolkit.ts`与用例、`content.ts`的技能模型、`dictionaries.ts`分组文案、`src/components/localized/technical-toolkit.tsx`、生成图标组件、现有技能入口与局部样式，以及图标来源/许可、生成脚本与维护文档。未改动ZX动效或其他页面结构。

验证：24个测试文件84项通过；构建、构建后类型检查和定向Lint通过。实际浏览器显示5个中英分组、23个图标；英文浅色/深色与中文均检查，320/390/640/768/1440宽度无横向溢出、无图标徽章裁切，手机下正常换行。预览已刷新并定位到 `#skills`。远端CI状态以本次提交的Actions结果为准。

## Content revision — 2026-12-04

User requested and approved: eight numbered homepage sections, the supplied new About copy, all CV projects, explicit internship labels, selected awards, five leadership/extra-curricular activities, and removal of homepage notes. Homepage now shows About & Education, Selected projects, Publications, Research and intern experience, Tech stack, SELECTED AWARDS & HONORS, LEADERSHIP & EXTRA-CURRICULAR ACTIVITIES, and Let's connect. All eight project contributions are expanded, with CV roles retained. Fifteen awards and the software copyright remain, with the copyright labeled separately as another output. Notes are removed from the homepage and primary navigation; existing note URLs remain available.

The user's new About confirms the EPSR article as published, overriding the older PDF's revised/resubmitted status for website content. Both locales and shared publication data use published; unknown date, DOI and volume/pages are left unset. The supplied PDF is preserved byte-for-byte and still contains the older status. RSI is described as an interest, without inventing research experience.

Files: localized home/career pages, section/navigation components, bilingual content/dictionaries, shared career publication data, scoped CSS, and homepage/publication regression checks. Validation: recorded in the external task state after running the checks. Scroll-driven compact introduction is a separate follow-up commit.

## Scroll-driven introduction — 2026-12-04

User explicitly selected scroll-driven short sentences with a compact sticky introduction and the giant animated ZX retained. Three bilingual states present broad AI interests (including RSI as an example), energy research, and AI-assisted engineering software. Passive scroll events are coalesced with requestAnimationFrame; the active panel changes only at step boundaries. Keyboard-operable step buttons provide direct navigation. No timers, scroll interception, new dependencies, video or portrait are added. Short viewports, reduced-motion preferences, and server/no-JavaScript rendering use normal document flow. The preference listener removes hidden panel accessibility states when falling back.

Files: localized home, scroll-intro component and position helper, bilingual dictionary, scoped CSS, position boundary tests, and README. Local validation: 26 test files / 95 tests passed; production build, generated-route typecheck and full format check passed; lint has 0 errors and 5 unchanged baseline warnings. HTTP smoke passed all 20 public routes, PDF identity and inactive 404 checks. Actual browser checks: English/Chinese, light/dark, eight sections numbered 01–08, 8 projects, 4 published papers, 2 internship labels, 15 awards plus 1 separately labeled copyright, and 5 activities. Widths 320/390/640/768/1440 have no horizontal overflow; natural scrolling changes AI interests → research → software with sticky top 77px, and Enter on the first step returns to AI interests with visible focus. At 1440×600 the layout falls back to three visible panels in normal flow. At 1440×900 the ZX is still 710×372.15, with footer gradient present.

Reduced-motion live OS switching was not exercised in the browser; preference handling and CSS fallback were reviewed, without claiming a live OS test. Formal deployment remains outside this delivery.

### Narrow and short viewport correction

A boundary browser check at 320×700 found that the enhanced intro was 677.09px high with a 77px sticky offset, exceeding available height. Enablement now checks the actual enhanced content height plus header and bottom space. When it does not fit, all three panels return to normal flow; this also accounts for longer localized copy. This follow-up is kept as a separate fix commit after the first two pushed revisions.

## Automatic introduction correction — 2026-12-04

The user clarified that the introduction must advance automatically, without clicking 01/02/03. This supersedes the prior scroll-driven behavior. Replaced the scroll position controller and sticky height logic with a five-second playback controller and an upward slide transition. Removed numbered navigation, scroll hints, and the extra scroll runway. Three small noninteractive progress strokes indicate position, with a separate optional pause/resume control.

Playback pauses while the text is hovered, the introduction is offscreen, the document is hidden, or the user pauses it. Reduced-motion preference disables playback and restores all three paragraphs to ordinary reading flow; the same static content is present without JavaScript. No new dependencies or media. All eight sections and their content, PDF, tech stack and animated giant ZX are unchanged. Obsolete scroll-only source and tests are removed from the working tree, retained in Git history. The new timer tests exercise automatic advancement, looping, pause/resume, duplicate-start prevention, cleanup and zero/single-story handling. Actual verification is recorded in the external task state after checking the production preview.

## Introduction interval and section disclosure — 2026-12-04

User requested a 1.5-second automatic introduction interval and side controls to collapse/open each content section, all open by default. Updated the playback interval and its timer regression tests. Added a small client disclosure shell around the existing server-rendered section children; every homepage section has an independent keyboard-operable chevron button with bilingual labels, aria-expanded and aria-controls. Headings, numbers and permalink anchors remain visible while collapsed. The default SSR output still includes all content. Reopening does not reconstruct content; the hidden attribute removes collapsed controls from navigation. No new dependencies, new pages, or content changes.

Files: playback/controller tests, shared section wrapper, new collapsible-section component, bilingual action labels, homepage SSR checks, scoped CSS and README. Validation results are recorded in the task state after production-preview checks.

Validation for this adjustment: 26 files / 92 tests, production build, generated-route typecheck and full format check passed; lint has 0 errors and 5 unchanged baseline warnings. HTTP smoke passed 20 public routes, PDF identity and inactive 404 checks. Actual browser: all 8 sections initially expanded, each collapsed independently, hidden content uses display:none, Enter opens and Space closes, other sections retain their state, title permalink reopens its section, and reload restores all 8 expanded. English/Chinese and light/dark checked; widths 320/390/1440 have no overflow or heading clipping. The 1500ms cadence, looping and pause/resume were verified with fake timers. A final live loop observation was interrupted by the page moving to #projects; the intro correctly reported offscreen and paused, so no additional live timing claim is made.
