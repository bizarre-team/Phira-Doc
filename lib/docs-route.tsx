import { source } from '@/lib/source';
import { i18n, type Locale } from '@/lib/i18n';
import { baseOptions } from '@/lib/layout.shared';
import { absoluteUrl, gitConfig, siteMeta } from '@/lib/shared';
import { getMDXComponents } from '@/components/mdx';
import { MdxLink } from '@/components/mdx-link';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import {
  DocsBody,
  DocsPage,
  DocsTitle,
  EditOnGitHub,
  PageLastUpdate,
} from 'fumadocs-ui/layouts/docs/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

/** 文档区布局（侧边栏 + 顶栏） */
export function DocsRouteLayout({ lang, children }: { lang: Locale; children: ReactNode }) {
  return (
    // 文档区的导航链接已体现在侧边栏中，这里不再重复显示
    <DocsLayout tree={source.getPageTree(lang)} {...baseOptions(lang)} links={[]}>
      {children}
    </DocsLayout>
  );
}

const editLabel: Record<Locale, string> = {
  zh: '在 GitHub 上编辑此页',
  en: 'Edit this page on GitHub',
  ja: 'このページを GitHub で編集',
  ko: '이 페이지를 GitHub에서 편집',
};

/** 文档页面渲染 */
export function DocsRoutePage({ lang, slug }: { lang: Locale; slug: string[] }) {
  const page = source.getPage(slug, lang);
  if (!page) notFound();

  const MDX = page.data.body;
  // lastModified 由 source.config.ts 中的 last-modified 插件注入
  const { lastModified } = page.data as { lastModified?: Date | string | number };
  const editUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}/edit/${gitConfig.branch}/content/docs/${page.path}`;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            // 支持在正文中使用相对路径链接到其他文档；站外链接追加外链图标
            a: createRelativeLink(source, page, MdxLink),
          })}
        />
      </DocsBody>
      <div className="flex flex-row flex-wrap items-center justify-between gap-4 empty:hidden">
        <EditOnGitHub href={editUrl}>{editLabel[lang]}</EditOnGitHub>
        {lastModified ? <PageLastUpdate date={new Date(lastModified)} /> : null}
      </div>
    </DocsPage>
  );
}

/** 生成指定语言下全部文档页的静态路由参数 */
export function docsStaticParams(lang: Locale) {
  return source
    .getPages(lang)
    .map((page) => ({ slug: page.slugs }))
    .filter((params) => params.slug.length > 0);
}

/** 文档页 SEO 元信息（标题、描述、canonical、OG、多语言链接） */
export function docsMetadata(lang: Locale, slug: string[]): Metadata {
  const page = source.getPage(slug, lang);
  if (!page) notFound();

  const description = page.data.description ?? siteMeta[lang].description;
  const url = absoluteUrl(page.url);
  const languages: Record<string, string> = {};
  for (const locale of i18n.languages) {
    const alt = source.getPage(slug, locale);
    if (alt) languages[siteMeta[locale].htmlLang] = absoluteUrl(alt.url);
  }

  return {
    title: page.data.title,
    description,
    alternates: { canonical: url, languages },
    openGraph: { title: page.data.title, description, url },
    twitter: { title: page.data.title, description },
  };
}
