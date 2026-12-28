# 天津汽车零部件产业集群平台

天津汽车零部件产业集群数字服务平台，面向整车厂、一级供应商、零部件配套厂与检测服务机构。

## 运行

```bash
npm install
npm run dev      # 本地开发，端口 5282
npm run build    # 产物输出到 dist/
npm run preview  # 预览构建产物
```

## 部署

站点部署在 GitHub Pages（`https://chuangzhi-wqx.github.io/tj-auto-parts-cluster/`）。
`vite.config.js` 里的 `base` 与仓库名保持一致；`npm run build` 结束后
`scripts/postbuild.mjs` 会把 `index.html` 复制为 `404.html`，让 history 模式的
二级路径在 Pages 上也能正常打开。
