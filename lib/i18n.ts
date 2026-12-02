import { defineI18n } from 'fumadocs-core/i18n';

/**
 * 站点多语言配置：
 * - 简体中文为默认语言，URL 不带前缀（如 `/help`）
 * - 英文使用 `/en` 前缀（如 `/en/help`）
 * 与原 VitePress 站点的 URL 结构保持一致。
 */
export const i18n = defineI18n({
  defaultLanguage: 'zh',
  languages: ['zh', 'en'],
  hideLocale: 'default-locale',
  // 文档按语言目录存放：content/docs/zh、content/docs/en
  parser: 'dir',
});

export type Locale = (typeof i18n.languages)[number];
