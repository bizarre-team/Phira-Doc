import { Provider } from '@/components/provider';
import type { Locale } from '@/lib/i18n';
import { translations } from '@/lib/layout.shared';
import { absoluteUrl, siteMeta, siteUrl } from '@/lib/shared';
import { i18nProvider } from 'fumadocs-ui/i18n';
import type { Metadata } from 'next';
import Script from 'next/script';
import type { ReactNode } from 'react';

/** 各语言根布局共用的站点级元信息（迁移自原 VitePress head 配置） */
export function rootMetadata(lang: Locale): Metadata {
  const meta = siteMeta[lang];
  const alternateLocale = lang === 'zh' ? siteMeta.en.ogLocale : siteMeta.zh.ogLocale;

  return {
    metadataBase: new URL(siteUrl),
    title: { default: meta.title, template: `%s | ${meta.title}` },
    description: meta.description,
    keywords: ['Phira', '音游', '文档', '教程', '帮助', 'MP构建', '常见问题', '安装指南', 'rhythm game', 'documentation'],
    robots: { index: true, follow: true },
    icons: { icon: '/favicon.png' },
    verification: { other: { 'msvalidate.01': 'C1317A954C0AAF74C61A45FAD5BCF242' } },
    alternates: {
      canonical: absoluteUrl(lang === 'zh' ? '/' : `/${lang}`),
      languages: { 'zh-Hans': absoluteUrl('/'), en: absoluteUrl('/en') },
    },
    openGraph: {
      type: 'website',
      siteName: 'Phira 文档',
      locale: meta.ogLocale,
      alternateLocale,
      images: [{ url: '/favicon.png', width: 256, height: 256 }],
    },
    twitter: { card: 'summary', images: ['/favicon.png'] },
  };
}

/** 根 HTML 结构：字体、主题、搜索、多语言界面文案与统计脚本 */
export function RootHtml({ lang, children }: { lang: Locale; children: ReactNode }) {
  return (
    <html lang={siteMeta[lang].htmlLang} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <Provider i18n={i18nProvider(translations, lang)}>{children}</Provider>

        {/* Microsoft Clarity */}
        <Script id="clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "vcwukneqc8");`}
        </Script>
        {/* Umami 访问统计 */}
        <Script
          src="https://u.a.07210700.xyz/script.js"
          data-website-id="7431dadf-dee8-4463-9743-340cbc89cdd9"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
