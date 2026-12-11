'use client';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { Popover, PopoverContent, PopoverTrigger } from 'fumadocs-ui/components/ui/popover';
import { Info } from 'lucide-react';
import { i18n, type Locale } from '@/lib/i18n';

const ariaPrefix: Record<Locale, string> = {
  zh: '注释：',
  en: 'Note: ',
  ja: '注釈：',
  ko: '주석: ',
};

/**
 * 名词注释浮层：鼠标悬停或点击图标时显示释义。
 * 由 remark-annotation 插件根据 `[+标签]` 语法自动生成。
 */
export function Annotation({ label, entries }: { label: string; entries: string }) {
  const { locale } = useI18n();
  const prefix = ariaPrefix[locale && locale in ariaPrefix ? (locale as Locale) : i18n.defaultLanguage];
  let list: string[] = [];
  try {
    list = JSON.parse(entries) as string[];
  } catch {
    list = [entries];
  }

  return (
    <Popover>
      <PopoverTrigger
        openOnHover
        delay={100}
        aria-label={`${prefix}${label}`}
        className="mx-0.5 inline-flex align-super text-fd-primary cursor-help"
        render={<span role="button" tabIndex={0} />}
        nativeButton={false}
      >
        <Info className="size-3" />
      </PopoverTrigger>
      <PopoverContent className="w-auto max-w-[min(360px,92vw)] p-3 leading-relaxed">
        {list.length === 1 ? (
          <p className="m-0">{list[0]}</p>
        ) : (
          <ol className="m-0 list-decimal space-y-1.5 ps-5">
            {list.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ol>
        )}
      </PopoverContent>
    </Popover>
  );
}
