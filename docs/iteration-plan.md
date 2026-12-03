# 分阶段执行计划

2026-12-03。阶段 A 已完成；阶段 B 已按主题实施，实际版本、验证和剩余边界见 [交付记录](iteration-results.md)。

设计契约见 [AI × 电气主页设计](superpowers/specs/2026-12-03-zx-ai-ee-design.md)。

| 阶段 | 改动范围与主要文件                                                                                   | commit 信息                                              | 验证与状态                                                                     |
| ---- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------ |
| A    | 原 ZIP 的445个文件，独立仓库 main；接续旧Hugo历史                                                    | `chore: preserve original portfolio baseline`            | 已提交并push：68f9523；逐文件哈希一致、58项测试和生产构建通过                  |
| 设计 | 本设计、执行计划、媒体建议和作品集规划文档                                                           | `docs: plan AI and electrical homepage iteration`        | 只写文档，不做B阶段功能实现                                                    |
| B1   | `src/i18n/`、`src/proxy.ts`、公开页面locale接入、共享组件/内容字典、博客语言数据层、metadata/sitemap | `feat: add Chinese and English interface`                | 偏好优先级、语言键完整、SSR正文语言、切换保留位置、刷新/无存储场景             |
| B2   | `src/components/theme-toggle.tsx`、`providers.tsx`、`use-meta-color`和字典                           | `feat: add explicit light dark and system themes`        | 三选一持久化；system响应系统变化；不以颜色相同偷换选择模式                     |
| B3   | `data/{user,career,projects,sections}`与本地化内容、首页及论文组件                                   | `feat: align content with AI and electrical research`    | 论文3已发表/1在投/0准备中；机器人与Safety Guard奖项对应正确；职责与CV一致      |
| B4   | `profile-header.tsx`、ZX品牌组件、首屏布局/局部样式                                                  | `feat: retain the large ZX visual identity`              | SVG几何/宽高对比，1440px不得小于基线95%；手机不缩成小图标；正文可读            |
| B5   | `site-footer-brand.tsx`、页脚、应用图标、site配置、OG/manifest/vCard、package元信息、README/NOTICE   | `refactor: replace template branding with ZX`            | 实际底部图形为ZX；界面/元数据无模板作者或示例身份；LICENSE版权仍保留           |
| B6   | 联系配置、邮箱组件、页头GitHub、各下载组件/命令菜单、`public/ZX-CV.pdf`                              | `feat: provide direct contact and PDF CV downloads`      | mailto/tel/真实GitHub，外链属性完整，PDF哈希/响应/下载名，旧DOCX活动入口扫描   |
| B7   | 手机导航、主布局跳过链接、焦点/锚点、博客搜索与空态、发现入口/索引                                   | `fix: improve mobile navigation focus and empty states`  | 320–1440px、键盘/触控、无结果公告、空分组隐藏、通用404有返回入口               |
| B8   | Motion Provider、字标/轮播/reveal/页切换、公共样式、远程接口边界                                     | `perf: respect reduced motion and keep content readable` | reduce场景无自动位移/轮播；首屏无隐形内容；接口失败不阻断正文；未加载媒体      |
| B9   | CI工作流、README、CHANGELOG/实际阶段记录                                                             | `ci: verify main and document staged customization`      | CI覆盖main/PR；完整测试、格式、lint、build、类型检查；记录实际运行而非假设部署 |

## 每个主题的执行节奏

先添加能够观察到需求的失败用例或最小复现，再实现该主题，运行针对性检查，审查 diff 后提交。提交不混入下一个主题。大范围页面改动在主题末运行完整构建。

若基线有原有警告，明确记录；不能把未跑的Lighthouse、真实用户数据或外部论文收录写成验收结果。

## 阶段结束报告

- 修改/新增/删除的文件及原因。
- 验证命令、实际结果、适用边界。
- commit SHA、推送分支和远端核对结果。
- 尚待本人确认的内容与下一步。

## 不在本轮实施的事项

视频、照片和作品集页面。建议见 [媒体评估](media-options.md) 和 [作品集规划](portfolio-plan.md)。未确定的正式网站域名不编造；开发环境可以使用本地地址，发布前配置真实域名。

原始基础版提交保持不动。所有后续记录都是实际新增提交，不回填或伪造过去的开发日期。
