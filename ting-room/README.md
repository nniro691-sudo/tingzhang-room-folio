# Ting’s Studio · 张婷的设计空间

[公开网站](https://nniro691-sudo.github.io/tingzhang-room-folio/) · [原始房间设计参考](https://www.sooahs-room-folio.com/)

## 本地开发与发布

在 `ting-room` 目录执行 `npm ci` 和 `npm run dev`。需要静态预览时，运行 `npm run build` 和 `npm run preview`。通过 HTTP 访问页面，独立作品中的资源也通过相对地址加载。

- `npm run build` 生成 `dist/client` 和 Sites 所需的服务文件。
- `npm run test:sites` 检查静态资源服务和构建产物。
- `npm run build:pages` 为 GitHub Pages 添加仓库路径前缀。推送至 main 后由 `.github/workflows/deploy-pages.yml` 自动发布。

## 首页和作品

场景加载完成后自动进入，默认静音。拖动或触摸旋转视角，使用滚轮或双指缩放。木牌和底部导航可打开作品、个人介绍、生活与 IP、简历和联系方式。右上角可切换音效和昼夜模式。

- `index.html` 提供首屏、基本信息和弹窗结构。界面逻辑和样式在 `src/`。
- `public/assets/index-960pW9w5.js` 是适配后的房间运行包。保留模型和原始日夜纹理，夜景在切换时加载。
- `scripts/prepare-room-cache.mjs` 根据模型与四张日景纹理生成校验清单和缓存版本。`public/assets/room-loader.js` 读取已验证的缓存并按需下载，成功解码后逐项保存。更新资源后需重新构建。
- `src/portfolio-data.json` 维护作品链接与封面。全屏截图在浏览器框内等比显示。精培完整案例在站内弹窗中按需打开。
- `public/portfolio/` 存放早期作品、品牌档案、内网演示、精培案例、霍格沃茨和使用测试数据的平安科技报告。更新独立项目时保留各自目录中的相对路径和依赖文件。
