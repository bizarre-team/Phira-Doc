import { defineI18n } from 'fumadocs-core/i18n';

/**
 * 站点多语言配置：
 * - 简体中文为默认语言，URL 不带前缀（如 `/help`）
 * - 其余语言使用语言码前缀（如 `/en/help`、`/ja/help`、`/ko/help`）
 * 与原 VitePress 站点的 URL 结构保持一致。
 * 注：ja、ko 为机器翻译补充内容，暂未人工核对，仅供参考。
 */
export const i18n = defineI18n({
  defaultLanguage: 'zh',
  languages: ['zh', 'en', 'ja', 'ko'],
  hideLocale: 'default-locale',
  // 文档按语言目录存放：content/docs/zh、content/docs/en、content/docs/ja、content/docs/ko
  parser: 'dir',
});

export type Locale = (typeof i18n.languages)[number];
