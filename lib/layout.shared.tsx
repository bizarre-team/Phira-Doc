import { ja } from '@fumadocs/language/ja';
import { zhCN } from '@fumadocs/language/zh-cn';
import { uiTranslations } from 'fumadocs-ui/i18n';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { ThemeToggle } from '@/components/theme-toggle';
import { i18n, type Locale } from './i18n';
import { githubUrl, siteMeta } from './shared';

/**
 * 韩文界面文案（未收录于官方语言包，这里内联常见可见项，其余回退英文）。
 * 注：ko 为机器翻译补充，暂未人工核对，仅供参考。
 */
const koUI = {
  displayName: '한국어',
  'Choose a language(language switcher)': '언어 선택',
  'Language(language switcher)': '언어',
  'Search(search trigger)': '검색',
  'Search(search dialog)': '검색',
  'Open Search(search trigger)(aria-label)': '검색 열기',
  'No results found(search dialog)': '검색 결과가 없습니다',
  'On this page(table of contents)': '이 페이지의 내용',
  'No Headings(table of contents)': '제목이 없습니다',
  'Last updated on(page footer)': '마지막 업데이트',
  'Edit on GitHub(edit page)': 'GitHub에서 편집',
  'Previous Page(pagination)': '이전 페이지',
  'Next Page(pagination)': '다음 페이지',
  'Back to Home(404 not found page)': '홈으로 돌아가기',
  'Toggle Theme(theme switcher)(aria-label)': '테마 전환',
} as const;

/** 界面文案翻译：中文用官方简体中文包，日文用官方日文包，韩文内联常见项 */
export const translations = i18n
  .translations()
  .extend(uiTranslations())
  .preset('zh', zhCN())
  .preset('ja', ja())
  .add({
    zh: { displayName: '简体中文' },
    en: { displayName: 'English' },
    ko: koUI,
  });

/** 顶部导航链接（沿用原 VitePress nav 配置） */
const navLinks: Record<Locale, BaseLayoutProps['links']> = {
  zh: [{ text: '常见问题', url: '/help', active: 'nested-url' }],
  en: [
    { text: 'Help', url: '/en/help', active: 'nested-url' },
    { text: 'FAQ', url: '/en/help', active: 'none' },
  ],
  ja: [{ text: 'ヘルプ', url: '/ja/help', active: 'nested-url' }],
  ko: [{ text: '도움말', url: '/ko/help', active: 'nested-url' }],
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
