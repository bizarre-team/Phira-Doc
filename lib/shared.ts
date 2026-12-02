/** 站点地址（用于 canonical、sitemap、OG 等） */
export const siteUrl = 'https://docs.dmocken.top';

/** GitHub 仓库信息，用于「在 GitHub 上编辑此页」等链接 */
export const gitConfig = {
  user: 'Bizarre-Team',
  repo: 'Phira-Doc',
  branch: 'main',
};

export const githubUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;

/** 各语言的站点标题与描述 */
export const siteMeta = {
  zh: {
    title: 'Phira 帮助文档',
    description:
      'Phira 社区志愿者编写的使用文档，涵盖安装教程、常见问题解答、MP 构建指南等内容，帮助新手快速上手 Phira 音游。',
    ogLocale: 'zh_CN',
    htmlLang: 'zh-Hans',
  },
  en: {
    title: 'Phira Guides & FAQ',
    description:
      'Community-maintained documentation for Phira, including installation guides, FAQ, and MP build tutorials to help new users get started.',
    ogLocale: 'en_US',
    htmlLang: 'en',
  },
} as const;

/** 根据站内路径生成绝对 URL */
export function absoluteUrl(path: string) {
  return path === '/' ? `${siteUrl}/` : `${siteUrl}${path}`;
}
