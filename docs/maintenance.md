# 网站维护与更新

正式网站：https://zanxiao.top。源码仓库：https://github.com/xz1028/Zan-Xiao，生产分支为 `main`。腾讯云项目连接该仓库并开启自动部署后，推送生产分支会触发构建；连接、分支和自动部署开关以控制台实际设置为准。

## 一次性部署设置

框架选择 Next.js，项目根目录 `./`。`edgeone.json` 固定平台预装 Node.js 24.11.0、pnpm 12.4.2 安装/构建命令和 `.next` 输出；GitHub CI 使用相同 Node 版本。不要重新加入旧的 `.nvmrc` 24.16.0。

在腾讯云生产环境将 `NEXT_PUBLIC_APP_URL` 设为 `https://zanxiao.top`。环境变量修改后重新构建部署才生效。源码未配置该变量时默认使用正式域名；显式设置 localhost 仍会覆盖默认值，所以不要把 `.env.local` 上传或提交到 GitHub。

## 修改内容

| 内容                                      | 文件                                               |
| ----------------------------------------- | -------------------------------------------------- |
| About、教育、项目、论文、经历、奖项、活动 | `src/i18n/content.ts`                              |
| 首屏轮播、栏目标题、按钮、联系区文案      | `src/i18n/dictionaries.ts`                         |
| 技术栈分组和稳定ID                        | `src/i18n/toolkit.ts`                              |
| 邮箱、电话、GitHub                        | `src/features/portfolio/data/career.ts` 的 CONTACT |
| 英文简历                                  | `public/ZX-CV.pdf`                                 |
| 共享样式                                  | `src/styles/zx.css`                                |

中英文同步维护，项目ID保持一致。只填写已确认的论文状态、日期和成果。更新PDF后同步 `src/config/contact.test.ts` 和 `scripts/verify-http.py` 中的文件摘要。

小范围文字更新可以在 GitHub 对应文件点击编辑，再提交。界面、作品集和视频调整先本地预览；视频建议用封面、文字摘要和点击加载，确认素材后再加入。

## 本地检查与推送

先进入网站仓库根目录，运行 `git status`，确保了解已有改动；工作树干净时运行 `git pull --ff-only origin main` 同步远端。冲突或分支分叉时先处理原因，不强制推送。

首次准备环境使用 Node.js 24.11.0 和 pnpm 12.4.2，运行 `pnpm install --frozen-lockfile`，复制 `.env.example` 为 `.env.local` 后运行 `pnpm dev`。打开 http://localhost:3000/zh 检查中英文、主题和手机布局。

```bash
pnpm test:run
pnpm lint
pnpm format:check
pnpm build
pnpm check-types
git diff --check
git diff
```

确认改动后，使用 `git add <本次修改的文件>`，再运行 `git commit -m "content: update projects"` 和 `git push origin main`。构建应在类型检查之前完成。不要提交 `.env.local`、密钥、node_modules 或 `.next`。

## 上线核对与恢复

GitHub Actions 的CI和腾讯云部署是两条流程，均检查是否成功，并确认对应提交SHA。生产分支推送可能直接触发上线，不会自动等待GitHub CI；较大改动先用分支/PR和腾讯云预览环境验证，再合并main。

部署成功后检查 https://zanxiao.top/zh 和 /en 的实际内容、主题切换、手机导航、PDF下载，以及 /sitemap.xml 中的域名是否为 https://zanxiao.top。浏览器仍显示旧内容时先刷新，再核对腾讯云部署的提交版本。

需要撤回某次改动时，使用 `git revert <需要撤回的提交SHA>` 生成恢复提交，再推送触发部署，保留完整历史。存在后续依赖改动时先检查revert结果，避免直接覆盖。

## 官方资料

2026-12-04核查：[构建与自动部署](https://pages.edgeone.ai/document/build-guide)、[edgeone.json配置](https://pages.edgeone.ai/document/edgeone-json)。
