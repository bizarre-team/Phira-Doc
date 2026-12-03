/**
 * 构建后处理：带尾斜杠的地址重定向到不带尾斜杠的规范地址。
 *
 * 静态导出（output: 'export' + trailingSlash: false）只会产出 `out/help.html`，
 * 访问 `/help/` 时静态服务器会去找 `out/help/index.html`，找不到就 404。
 *
 * 这里为每个产出的页面额外生成一个 `out/help/index.html` 跳转桩，
 * 内容为 meta refresh + location.replace，浏览器随即跳到 `/help`，
 * 从而在 nginx / GitHub Pages / Cloudflare Pages / Netlify 等纯静态托管上
 * 无需额外服务器配置也能把 `/help/` 收敛到 `/help`。
 *
 * 由 `bun run build` 在 next build 之后自动执行。
 */

import { mkdir, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const outDir = path.resolve(process.cwd(), 'out');

/** 不需要生成跳转桩的文件：目录本身的索引页与 404 页 */
const SKIP = new Set(['index.html', '404.html']);

function stubHtml(target) {
  const safe = JSON.stringify(target);
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>Redirecting…</title>
<link rel="canonical" href="${target}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${target}">
<script>location.replace(${safe} + location.search + location.hash);</script>
</head>
<body><p><a href="${target}">${target}</a></p></body>
</html>
`;
}

async function walk(dir) {
  const created = [];
  const entries = await readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    const full = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      created.push(...(await walk(full)));
      continue;
    }

    if (!entry.name.endsWith('.html') || SKIP.has(entry.name)) continue;

    const rel = path.relative(outDir, full).split(path.sep).join('/');
    const route = `/${rel.replace(/\.html$/, '')}`;
    const stubDir = path.join(outDir, rel.replace(/\.html$/, ''));

    await mkdir(stubDir, { recursive: true });
    await writeFile(path.join(stubDir, 'index.html'), stubHtml(route), 'utf8');
    created.push(route);
  }

  return created;
}

try {
  const created = await walk(outDir);
  console.log(`[fix-trailing-slash] 已为 ${created.length} 个页面生成尾斜杠跳转（/xxx/ -> /xxx）`);
} catch (error) {
  console.error('[fix-trailing-slash] 处理失败：', error);
  process.exit(1);
}
