# Handoff — Zan Xiao 求职 / RA 申请网站

## 1. 项目是什么

这是一个基于 `AnxForever/anx-portfolio` 的求职 / 研究助理（RA）申请网站。

- **视觉风格**：沿用示例项目的布局结构、配色、字体层级、组件样式和交互质感（含暗色模式、移动端底部导航、命令菜单、折叠卡片等）。
- **内容**：全部按 `E:\肖赞_完整英文CV_更新版_20261203.docx` 重写为求职导向，**未照搬示例文案**。
- **语言**：英文为主，与英文 CV 保持一致。

预览地址（本机）：`http://localhost:3000`

---

## 2. 页面与内容清单

| 路径 | 内容 |
| --- | --- |
| `/` | 首页：个人介绍、求职定位、联系方式概览、GitHub 贡献热力图、Career goals、个人简介、研究方向、论文成果、博客、技能、经历、教育、项目、荣誉、Contact |
| `/career` | 求职意向、目标岗位、RA 岗位匹配亮点、简历下载 |
| `/research` | 研究方向、论文与研究成果 |
| `/contact` | 邮箱、电话、GitHub、地点、简历下载 |
| `/blog` | 英文技术 / 研究文章列表（含搜索） |
| `/blog/<slug>` | 文章正文 |
| `/now` | 当前研究与求职状态 |
| `/bookmarks` | 按分类筛选的工具与文献收藏 |
| `/timeline` | 时间线 |
| `/cv.docx` | 可直接下载的英文简历文件 |

---

## 3. 目录与关键文件

```text
anx-portfolio/
├── src/
│   ├── app/                         # Next.js App Router 页面与路由
│   │   ├── (app)/page.tsx           # 首页（板块编排在这里）
│   │   └── (app)/(pages)/           # career / research / contact / blog / now 等页面
│   ├── components/                  # 共享 UI、导航、页头、命令菜单
│   ├── config/                      # site.ts（域名/导航/许可）、navigation.ts
│   └── features/
│       ├── portfolio/
│       │   ├── data/                # 网站所有结构化内容
│       │   │   ├── user.ts          # 姓名、简介、邮箱、电话、头像、关键词
│       │   │   ├── career.ts        # 求职意向、RA 亮点、研究方向、论文、联系方式
│       │   │   ├── projects.tsx     # 项目
│       │   │   ├── experiences.tsx  # 科研助理与实习经历
│       │   │   ├── education.ts     # 教育背景
│       │   │   ├── tech-stack.tsx   # 技能
│       │   │   ├── awards.tsx       # 奖项
│       │   │   ├── timeline.ts      # 时间线
│       │   │   └── social-links.ts  # 社交账号
│       │   └── components/
│       │       └── career-panels.tsx # Career / Research / Publications / Contact 板块与简历按钮
│       └── doc/content/blog/*.mdx   # 博客文章（MDX）
├── public/
│   ├── cv.docx                      # 简历下载文件（更新 CV 时替换此文件即可）
│   └── images/zan-avatar.svg        # 头像占位图（建议替换为真实照片）
├── package.json / pnpm-lock.yaml    # 依赖与锁定版本
├── next.config.ts / tsconfig.json   # 框架配置
└── handoff.md                       # 本文件
```

---

## 4. 本地运行

环境要求：**Node.js 22+**、**pnpm 9+**（项目锁定 `pnpm@12.4.2`）。

```bash
cd anx-portfolio
corepack enable
corepack prepare pnpm@12.4.2 --activate   # 可选，锁定版本
pnpm install
pnpm dev
```

打开 `http://localhost:3000`。

常用命令：

```bash
pnpm build          # 生产构建
pnpm start          # 本地生产预览
pnpm test:run       # 跑一次测试
pnpm lint           # ESLint
pnpm format:check   # Prettier 检查
pnpm format:write   # Prettier 格式化
```

> 注：项目 `next.config.ts` 设置了 `output: "standalone"`。`pnpm start` 在本机预览可用，但会打印一条提示；正式部署建议使用 `node .next/standalone/server.js`，并按需把 `.next/static` 与 `public/` 复制到 `.next/standalone/` 下。

---

## 5. 如何修改内容

- **改姓名 / 简介 / 联系方式**：编辑 `src/features/portfolio/data/user.ts`
- **改求职意向 / RA 亮点 / 研究方向 / 论文 / 联系方式**：编辑 `src/features/portfolio/data/career.ts`
- **改项目 / 经历 / 教育 / 技能 / 奖项**：编辑 `src/features/portfolio/data/` 下对应文件
- **改博客文章**：编辑或新增 `src/features/doc/content/blog/*.mdx`
  - frontmatter 必填：`title`、`description`、`createdAt`、`updatedAt`（`YYYY-MM-DD`）
  - 文件名即 URL slug，分类由所在目录决定
- **改简历下载文件**：直接替换 `public/cv.docx`，下载链接指向 `/cv.docx`，无需改代码
- **改导航**：编辑 `src/config/navigation.ts`
- **改域名**：编辑 `src/config/site.ts` 的 `SITE_DOMAIN`，并设置环境变量 `NEXT_PUBLIC_APP_URL`

约定：列表为空时整个板块不渲染；日期、链接等字段是选填的，不要为了填满而编造。

---

## 6. 部署

可直接部署到 Vercel / Netlify / 任意支持 Node 22+ 的平台：

1. 构建命令：`pnpm build`
2. 启动命令：`pnpm start` 或 standalone 的 `node .next/standalone/server.js`
3. 环境变量（全部可选，不配也能跑）：
   - `NEXT_PUBLIC_APP_URL`：站点绝对地址，影响 JSON-LD / sitemap / OG 图
   - `GITHUB_API_TOKEN`：首页仓库 star 数，不填走匿名请求
   - `NEXT_PUBLIC_GITHUB_CONTRIBUTIONS_API_URL`：贡献热力图接口
   - `OPENPANEL_*`、`NEXT_PUBLIC_GTM_ID`：分析与统计

---

## 7. 部署前建议确认 / 后续事项

1. **头像**：当前 `public/images/zan-avatar.svg` 是 ZX 字母占位图，建议换成真实照片（替换后同步改 `user.ts` 的 `avatar` / `avatarSketch` 路径）。
2. **正式域名**：当前 `SITE_DOMAIN = "xz1028.github.io"` 是临时值，部署后请改成实际域名。
3. **求职意向细节**：`career.ts` 中的地点与到岗时间根据 CV 推断为「湖南 / 可迁移与远程合作 / 2027 年 6 月毕业」，如实际不同请直接修改该文件。
4. **社交账号**：目前只公开 GitHub（`xz1028`）。如有 LinkedIn、X 等，在 `social-links.ts` 中取消注释并同步 `social-link-icons.tsx`。
5. **简历内容**：`public/cv.docx` 来自初始英文 CV 文件，若 CV 已更新，请替换同名文件。
6. **许可证与署名**：项目改造自 `AnxForever/anx-portfolio`（MIT），上游又改造自 `ncdai/chanhdai.com`（MIT）。MIT 版权声明保留在 `LICENSE`；品牌限制见 `TRADEMARK.md`。站点中的 ZX 字标与头像为本站新制占位设计。

---

## 8. 交付前验证结果

- `pnpm build`：通过，共 **48 个页面**成功静态生成
- `pnpm test:run`：**58 项测试全部通过**
- `pnpm lint`：**0 error**（5 个 warning 均来自上游模板既有代码）
- `pnpm format:check`：通过
- HTTP 检查：`/`、`/now`、`/bookmarks`、`/career`、`/research`、`/contact`、`/cv.docx` 均返回 **200**

---

## 9. 打包说明

随附压缩包为该项目的**源码与配置**，已排除 `node_modules/`、`.next/`、缓存与本地环境变量文件，因此解压后需按第 4 节执行 `pnpm install` 才能运行。这样打包体积更小，也避免平台相关的二进制依赖混入交接文件。
