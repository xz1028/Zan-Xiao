# Third-party notices

核查日期：2026-12-03。本站在已有开源代码上逐步定制，不宣称全部代码从零独立编写。以下说明记录来源，不代表原作者维护或认可本站。

## 网站代码来源

直接基础：[AnxForever/anx-portfolio](https://github.com/AnxForever/anx-portfolio)。该项目继承自 [ncdai/chanhdai.com](https://github.com/ncdai/chanhdai.com)。本仓库沿用 MIT 许可；原有版权与完整许可声明保留在 [LICENSE](LICENSE)，不能因移除公开页面中的模板品牌而删除。

上游的姓名、品牌、头像与标识不作为本站身份使用；上游保留的品牌政策见 [TRADEMARK.md](TRADEMARK.md)。本站的公开名称为 ZX / 肖赞（Zan Xiao），图标和分享图复用仓库中已有的真实 ZX 几何。

## 界面组件与依赖

基础界面沿用或改造自 [shadcn/ui](https://github.com/shadcn-ui/ui)、[Cult UI](https://cult-ui.com/) 和 [Kibo UI](https://www.kibo-ui.com/)。项目还使用 [Next.js](https://github.com/vercel/next.js)、[React](https://github.com/facebook/react)、[Tailwind CSS](https://github.com/tailwindlabs/tailwindcss)、[Motion](https://github.com/motiondivision/motion) 与 [Lucide](https://github.com/lucide-icons/lucide) 等第三方包。

完整依赖和精确版本以 `package.json`、`pnpm-lock.yaml` 为准；各依赖仍受其自身附带的许可证约束，本说明不替代这些许可证。仓库保留的字体、图标和其他第三方资源应继续附带其必要许可。

## 技术栈图标

NumPy、Pandas、Vue、Git、C++ 和 MATLAB 的 SVG 取自 [Devicon](https://github.com/devicons/devicon)，固定到 commit `32fe1d3b3f36ad11f90ab94f7db59738139c2bf6`。原始 SVG、逐文件来源与 MIT 许可保存在 `src/assets/tech-icons/`；可执行 `python3 scripts/generate-tech-icons.py` 重新生成内联 React 图标，再运行 Prettier。图标随页面内联，不请求外部图标 CDN。

Python、PyTorch、React、TypeScript、FastAPI、SQLite 沿用仓库既有图形，采用各技术的品牌色。没有对应本地图形的工具使用现有 Lucide 概念图标，技术名称始终以文字呈现；标识与名称仅用于识别所用技术，其商标权仍归各自权利人。
