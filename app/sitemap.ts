import { source } from '@/lib/source';
import { absoluteUrl } from '@/lib/shared';
import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

/** 生成 sitemap.xml：首页 + 全部文档页 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = source.getLanguages().flatMap(({ pages }) => pages.map((page) => page.url));
  return ['/', '/en', ...pages].map((url) => ({ url: absoluteUrl(url) }));
}
