# web

个人博客 · Astro + Vercel

## 命令

```bash
npm install      # 安装依赖
npm run dev      # 本地开发 http://localhost:4321
npm run build    # 构建到 dist/
npm run preview  # 本地预览构建结果
```

## 结构

```
src/
├── content/posts/     # 文章（Markdown）
├── layouts/           # 布局
└── pages/             # 路由页面
```

## 部署

push 到 GitHub 后在 Vercel 导入仓库即可，构建命令 `npm run build`，输出目录 `dist`。
