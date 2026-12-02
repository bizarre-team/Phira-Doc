# Phira-Doc

See ON [Phira-Doc](https://phira-doc.star-trip.space)

## 开发

本站基于 [Fumadocs](https://fumadocs.dev)（Next.js 静态导出）构建。

```bash
pnpm install
pnpm dev       # 本地开发：http://localhost:3000
pnpm build     # 构建静态站点，输出到 out/
pnpm preview   # 本地预览构建产物
```

## 目录结构

- `content/docs/zh`、`content/docs/en`：中英文文档（MDX），`meta.json` 控制侧边栏顺序与分组
- `public/`：图片、图标等静态资源
- `app/`：页面路由（中文无前缀，英文为 `/en` 前缀）
- `components/`、`lib/`：首页、页脚、名词注释等组件与站点配置

## 写作语法

- 提示块：`<Callout type="idea|info|warning|error" title="标题">内容</Callout>`
- 折叠块：`<Accordions type="single"><Accordion title="标题">内容</Accordion></Accordions>`
- 名词注释：正文中写 `名词[+标签]`，并在文末写 `[+标签]: 释义`（同一标签可写多行，浮层中依次显示）
- 页面标题写在 frontmatter 的 `title` 中；侧边栏名称不同时可用 `sidebarTitle` 指定
