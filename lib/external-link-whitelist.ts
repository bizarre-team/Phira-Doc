/**
 * 外链跳转确认的白名单。
 * 命中白名单的站外链接不弹出确认框，按普通外链直接跳转。
 *
 * 每一项可以是：
 * - 域名：如 `'phira.moe'`，匹配该域名**及其所有子域名**（`phira.moe`、`docs.phira.moe` 均放行）；
 *   写作 `'*.phira.moe'` 效果相同。
 * - 具体 URL / 路径前缀：含 `/` 的项按前缀匹配、忽略协议与查询串，
 *   如 `'github.com/Teamflos'` 放行该路径下的所有链接，`'phira.moe/terms-of-use'` 只放行该页。
 */
export const externalLinkWhitelist: string[] = [
  // 域名（含子域名）
  'phira.moe',
  'dmocken.top',
  'taptap.cn',
  'pd.qq.com',
  '3839.com',
  'prprbako.kevin2106.top',
  // 具体 URL / 路径前缀
  'github.com/Teamflos',
  'https://discord.gg/9fH8UA9DgR',
  'https://space.bilibili.com/3493259571628094',
  'https://k0klmjupxf3.feishu.cn/share/base/form/shrcn7EDUXFDeH49zFInWrLoZ8e',
];

const stripProtocol = (value: string) => value.replace(/^https?:\/\//, '');

/** 判断某个站外 URL 是否在白名单内 */
export function isWhitelisted(url: URL): boolean {
  const host = url.hostname.toLowerCase();
  const path = (host + url.pathname).toLowerCase();

  return externalLinkWhitelist.some((raw) => {
    const entry = raw.trim();
    if (!entry) return false;

    // 含 `/` 的项按 URL / 路径前缀匹配
    if (entry.includes('/')) {
      return path.startsWith(stripProtocol(entry).toLowerCase().replace(/\/+$/, ''));
    }

    // 纯域名：匹配该域名及其子域名
    const domain = entry.replace(/^\*\./, '').toLowerCase();
    return host === domain || host.endsWith('.' + domain);
  });
}
