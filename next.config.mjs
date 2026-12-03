import { networkInterfaces } from 'node:os';
import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/**
 * 本机所有 IPv4 地址（含 127.0.0.1 与局域网 IP）。
 * Next.js 16 开发模式默认只允许 localhost 访问 HMR 等开发资源，
 * 用手机通过局域网 IP 访问 `bun run dev` 时会被拦截，导致页面无法完成水合、所有交互失效。
 * 仅影响开发服务器，对 `bun run build` 的静态产物没有影响。
 */
const localHosts = Object.values(networkInterfaces())
  .flat()
  .filter((net) => net && net.family === 'IPv4')
  .map((net) => net.address);

/** @type {import('next').NextConfig} */
const config = {
  // 输出纯静态站点（out/ 目录），无需 Node.js 服务端即可部署
  output: 'export',
  // 保持无尾斜杠的规范地址：路由产出 out/help.html，访问 /help 即可
  trailingSlash: false,
  reactStrictMode: true,
  // 静态导出不支持 Next.js 图片优化服务
  images: { unoptimized: true },
  allowedDevOrigins: localHosts,
};

export default withMDX(config);
