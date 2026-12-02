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
  ja: {
    title: 'Phira ガイド & FAQ',
    description:
      'Phira のコミュニティ製ドキュメント。インストール手順、FAQ、マルチプレイサーバー構築ガイドなどを収録し、初めての方をサポートします。',
    ogLocale: 'ja_JP',
    htmlLang: 'ja',
  },
  ko: {
    title: 'Phira 가이드 & FAQ',
    description:
      'Phira 커뮤니티가 관리하는 문서로, 설치 가이드·FAQ·멀티플레이 서버 구축 튜토리얼 등을 담아 처음 시작하는 사용자를 돕습니다.',
    ogLocale: 'ko_KR',
    htmlLang: 'ko',
  },
} as const;

/** 根据站内路径生成绝对 URL */
export function absoluteUrl(path: string) {
  return path === '/' ? `${siteUrl}/` : `${siteUrl}${path}`;
}
