import { zhCN } from '@fumadocs/language/zh-cn';
import { uiTranslations } from 'fumadocs-ui/i18n';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { ThemeToggle } from '@/components/theme-toggle';
import { i18n, type Locale } from './i18n';
import { githubUrl, siteMeta } from './shared';

/** 界面文案翻译：中文使用官方简体中文语言包 */
export const translations = i18n
  .translations()
  .extend(uiTranslations())
  .preset('zh', zhCN())
  .add({
    zh: { displayName: '简体中文' },
    en: { displayName: 'English' },
  });

/** 顶部导航链接（沿用原 VitePress nav 配置） */
const navLinks: Record<Locale, BaseLayoutProps['links']> = {
  zh: [{ text: '常见问题', url: '/help', active: 'nested-url' }],
  en: [
    { text: 'Help', url: '/en/help', active: 'nested-url' },
    { text: 'FAQ', url: '/en/help', active: 'none' },
  ],
};

export function baseOptions(locale: Locale): BaseLayoutProps {
  return {
    // 显示语言切换按钮（语言列表由 RootProvider 的 i18n 配置提供）
    i18n: true,
    nav: {
      title: (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/favicon.png" alt="" width={24} height={24} className="size-6 rounded" />
          <span className="font-semibold">{siteMeta[locale].title}</span>
        </>
      ),
      url: locale === i18n.defaultLanguage ? '/' : `/${locale}`,
    },
    links: navLinks[locale],
    githubUrl,
    // 自定义深色模式切换（View Transitions 圆形扩散动画）
    slots: { themeSwitch: ThemeToggle },
  };
}
