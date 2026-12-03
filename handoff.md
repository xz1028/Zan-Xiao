# ZX 网站交接入口

当前维护入口是 [README](README.md)、[实际阶段记录](docs/iteration-results.md) 和 [执行计划](docs/iteration-plan.md)。原始基础版已保留在 commit `68f9523`，后续功能按主题独立提交。

活动页面位于 `src/app/[locale]/`，正文与界面文案分别位于 `src/i18n/content.ts`、`src/i18n/posts.ts`、`src/i18n/dictionaries.ts`。语言支持中文与英文；主题为浅色、深色、跟随系统。简历下载使用 `public/ZX-CV.pdf`。

`src/app/(app)/` 与旧 MDX 数据保留作为基础代码和部分文本镜像来源，普通访问经语言路由进入当前页面；修改旧入口不等于修改双语正文。新增或修改经历时，应同步核对当前正文和相应机器可读数据，使用真实材料。

巨大 ZX 的共享几何保持在 `src/features/portfolio/components/anx-mark-solid-geometry.ts`。改几何后通过 `node scripts/generate-zx-icons.mjs` 重新生成图标。原文件命名是代码历史，不代表公开品牌。

正式部署地址尚未确认。发布前配置实际 `NEXT_PUBLIC_APP_URL`；本地预览为 `http://localhost:3000`。视频、证件照和作品集页面本轮未加入，建议与未来路线分别见 [媒体建议](docs/media-options.md) 和 [作品集规划](docs/portfolio-plan.md)。
