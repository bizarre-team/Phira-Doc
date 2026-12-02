import { source } from '@/lib/source';
import { i18n } from '@/lib/i18n';
import { absoluteUrl } from '@/lib/shared';
import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

/** 生成 sitemap.xml：各语言首页 + 全部文档页 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = source.getLanguages().flatMap(({ pages }) => pages.map((page) => page.url));
  // 各语言首页：默认语言不带前缀，其余为 /<lang>
  const homes = i18n.languages.map((lang) => (lang === i18n.defaultLanguage ? '/' : `/${lang}`));
  return [...homes, ...pages].map((url) => ({ url: absoluteUrl(url) }));
}
