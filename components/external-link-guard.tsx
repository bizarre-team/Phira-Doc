'use client';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { Dialog } from '@base-ui/react/dialog';
import { useEffect, useState, type ReactNode } from 'react';
import { isWhitelisted } from '@/lib/external-link-whitelist';
import { i18n, type Locale } from '@/lib/i18n';

/** 确认框文案 */
interface GuardText {
  title: string;
  /** {label} 为所点链接的文字；无文字时回退到 fallbackLabel */
  desc: (label: string) => ReactNode;
  fallbackLabel: string;
  cancel: string;
  confirm: string;
}

const strongCls = 'font-semibold text-fd-foreground';

const text: Record<Locale, GuardText> = {
  zh: {
    title: '即将离开本站',
    desc: (label: string) => (
      <>
        你即将前往 <strong className={strongCls}>{label}</strong>，是否继续？
      </>
    ),
    fallbackLabel: '外部网站',
    cancel: '取消',
    confirm: '继续前往',
  },
  en: {
    title: 'Leaving this site',
    desc: (label: string) => (
      <>
        You are about to visit <strong className={strongCls}>{label}</strong>. Continue?
      </>
    ),
    fallbackLabel: 'an external website',
    cancel: 'Cancel',
    confirm: 'Continue',
  },
  ja: {
    title: 'このサイトを離れます',
    desc: (label: string) => (
      <>
        <strong className={strongCls}>{label}</strong> へ移動しようとしています。続行しますか？
      </>
    ),
    fallbackLabel: '外部サイト',
    cancel: 'キャンセル',
    confirm: '続行',
  },
  ko: {
    title: '이 사이트를 떠납니다',
    // 韩语助词随末字收音变化，这里用冒号引出目标，避免助词不匹配
    desc: (label: string) => (
      <>
        다음 사이트로 이동합니다: <strong className={strongCls}>{label}</strong>. 계속하시겠습니까?
      </>
    ),
    fallbackLabel: '외부 웹사이트',
    cancel: '취소',
    confirm: '계속',
  },
};

/** 待跳转的外链信息 */
interface Target {
  url: string;
  /** 所点链接的文字，用于确认框提示 */
  label: string;
  newTab: boolean;
}

/** 判断是否为需要拦截的站外 http(s) 链接 */
function externalTarget(anchor: HTMLAnchorElement): string | null {
  const href = anchor.getAttribute('href');
  if (!href) return null;
  // 显式标注跳过的链接不拦截
  if (anchor.dataset.noGuard !== undefined) return null;

  let url: URL;
  try {
    url = new URL(anchor.href, window.location.href);
  } catch {
    return null;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
  // 同源（站内）链接不拦截
  if (url.origin === window.location.origin) return null;
  // 命中白名单的外链不拦截
  if (isWhitelisted(url)) return null;
  return url.href;
}

/**
 * 外链跳转确认：点击站外链接时弹出确认框，由用户手动确认后再跳转。
 * 以文档级点击监听实现，覆盖正文、首页与页脚的所有外链。
 */
export function ExternalLinkGuard() {
  const { locale } = useI18n();
  // 未知语言回退到默认语言
  const t = text[locale && locale in text ? (locale as Locale) : i18n.defaultLanguage];
  const [open, setOpen] = useState(false);
  // 关闭时不清空 target，退出动画期间网址文本仍可见，避免内容先于弹窗消失
  const [target, setTarget] = useState<Target | null>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      // 放行：已被处理、非左键、带修饰键（新标签页/下载等浏览器默认行为）
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = (e.target as Element | null)?.closest('a');
      if (!anchor) return;

      const url = externalTarget(anchor);
      if (!url) return;

      e.preventDefault();
      // 优先取链接上的 data-guard-label（如备案号链接显示平台名称）；
      // 否则用链接文字，折叠空白，过长则截断
      const label = (anchor.dataset.guardLabel ?? anchor.textContent ?? '').replace(/\s+/g, ' ').trim();
      setTarget({
        url,
        label: label.length > 60 ? label.slice(0, 60) + '…' : label,
        newTab: anchor.target === '_blank',
      });
      setOpen(true);
    }

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const confirm = () => {
    if (!target) return;
    if (target.newTab) window.open(target.url, '_blank', 'noopener,noreferrer');
    else window.location.href = target.url;
    setOpen(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-closed:animate-fd-fade-out data-open:animate-fd-fade-in" />
        <Dialog.Popup className="fixed left-1/2 top-1/2 z-50 w-[calc(100vw-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border bg-fd-popover p-5 text-fd-popover-foreground shadow-lg focus:outline-none data-closed:animate-fd-dialog-out data-open:animate-fd-dialog-in">
          <Dialog.Title className="text-base font-semibold">{t.title}</Dialog.Title>
          <Dialog.Description className="mt-2 text-sm text-fd-muted-foreground">
            {t.desc(target?.label || t.fallbackLabel)}
          </Dialog.Description>
          {target ? (
            <p className="mt-2 break-all rounded-md bg-fd-muted px-3 py-2 text-sm">{target.url}</p>
          ) : null}
          <div className="mt-4 flex justify-end gap-2">
            <Dialog.Close className="inline-flex h-9 items-center rounded-md border bg-fd-secondary px-4 text-sm font-medium text-fd-secondary-foreground transition-colors hover:bg-fd-accent">
              {t.cancel}
            </Dialog.Close>
            <button
              type="button"
              onClick={confirm}
              className="inline-flex h-9 items-center rounded-md bg-fd-primary px-4 text-sm font-medium text-fd-primary-foreground transition-colors hover:bg-fd-primary/85"
            >
              {t.confirm}
            </button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
