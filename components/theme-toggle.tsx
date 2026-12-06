'use client';
import { Popover } from '@base-ui/react/popover';
import { Switch } from '@base-ui/react/switch';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { useTheme } from 'fumadocs-ui/provider/base';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useRef, useState, useSyncExternalStore, type ComponentProps } from 'react';
import { i18n, type Locale } from '@/lib/i18n';

/** 拼接 className（忽略假值） */
const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(' ');

const item = 'size-6.5 p-1.5';

/** 长按判定时长（毫秒） */
const LONG_PRESS_MS = 500;
/** 按下后指针移动超过该距离（像素）视为滑动，取消长按 */
const MOVE_TOLERANCE = 10;

const text: Record<
  Locale,
  { toggle: string; hint: string; follow: string; on: string; off: string; status: (following: boolean) => string }
> = {
  zh: {
    toggle: '切换深色模式',
    hint: '长按或右键可设置是否跟随系统',
    follow: '跟随系统',
    on: '切换到与系统一致的模式时，将自动恢复跟随系统。',
    off: '始终使用手动选择的模式。',
    status: (f) => (f ? '当前：跟随系统' : '当前：手动设置'),
  },
  en: {
    toggle: 'Toggle theme',
    hint: 'Long-press or right-click to set follow system',
    follow: 'Follow system',
    on: 'Switching to the same mode as your system resumes following it automatically.',
    off: 'Always use the mode you pick manually.',
    status: (f) => (f ? 'Currently: following system' : 'Currently: set manually'),
  },
  ja: {
    toggle: 'テーマを切り替え',
    hint: '長押しまたは右クリックでシステム連動を設定',
    follow: 'システムに合わせる',
    on: 'システムと同じモードに切り替えると、自動的にシステム連動に戻ります。',
    off: '手動で選んだモードを常に使用します。',
    status: (f) => (f ? '現在：システムに連動中' : '現在：手動設定'),
  },
  ko: {
    toggle: '테마 전환',
    hint: '길게 누르거나 우클릭하여 시스템 설정 따르기 설정',
    follow: '시스템 설정 따르기',
    on: '시스템과 같은 모드로 전환하면 자동으로 시스템 설정을 다시 따릅니다.',
    off: '직접 선택한 모드를 항상 사용합니다.',
    status: (f) => (f ? '현재: 시스템 설정 따르는 중' : '현재: 수동 설정'),
  },
};

/* ---------- “自动跟随系统”偏好：localStorage 持久化，多个开关实例与多标签页之间同步 ---------- */

const FOLLOW_KEY = 'theme-follow-system';
const followListeners = new Set<() => void>();

/** 读取偏好，未设置时默认开启 */
function readFollow(): boolean {
  try {
    return localStorage.getItem(FOLLOW_KEY) !== 'false';
  } catch {
    return true;
  }
}

function writeFollow(value: boolean) {
  try {
    localStorage.setItem(FOLLOW_KEY, String(value));
  } catch {
    // 存储不可用（如隐私模式）时仅在本次会话内生效
  }
  followListeners.forEach((l) => l());
}

function subscribeFollow(cb: () => void) {
  followListeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === FOLLOW_KEY) cb();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    followListeners.delete(cb);
    window.removeEventListener('storage', onStorage);
  };
}

function useFollowSystem() {
  return useSyncExternalStore(subscribeFollow, readFollow, () => true);
}

/**
 * 切换主题：以 (x, y) 为圆心做 View Transitions 圆形扩散揭开动画。
 * 不支持该 API 或用户偏好减少动态效果时直接切换。
 */
function applyTheme(setTheme: (theme: string) => void, next: string, x: number, y: number) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !document.startViewTransition) {
    setTheme(next);
    return;
  }

  // 半径取到最远屏幕角的距离，保证铺满整屏
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const transition = document.startViewTransition(() => setTheme(next));
  transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 450, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
    );
  });
}

/**
 * 自动跟随系统：开启“跟随系统”时，若手动选择的模式与系统当前模式一致
 *（含通过快捷键 D 切换、或系统模式变化后恰好一致），自动改回跟随系统。
 * 放在根 Provider 中全局挂载，不依赖开关按钮是否渲染。
 */
export function ThemeFollowSync() {
  const { theme, systemTheme, setTheme } = useTheme();
  const follow = useFollowSystem();

  useEffect(() => {
    if (follow && theme && theme !== 'system' && theme === systemTheme) setTheme('system');
  }, [follow, theme, systemTheme, setTheme]);

  return null;
}

/**
 * 深色模式切换：沿用 Fumadocs 原生 light-dark 开关的两图标 pill 结构
 *（保证在导航栏与侧边栏各处的样式、hover 都与原生一致），
 * 默认的淡入淡出换成 View Transitions 圆形扩散揭开动画。
 * 长按（或右键）弹出“跟随系统”开关：
 * - 开启（默认）：切换到与系统一致的模式时恢复跟随系统，之后随系统自动变化；
 * - 关闭：只使用手动选择的模式。
 */
export function ThemeToggle({ className, mode: _mode, ...props }: ComponentProps<'div'> & { mode?: string }) {
  const { theme, resolvedTheme, systemTheme, setTheme } = useTheme();
  const { locale } = useI18n();
  const t = text[locale && locale in text ? (locale as Locale) : i18n.defaultLanguage];
  const follow = useFollowSystem();

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const value = mounted ? resolvedTheme : null;
  const following = mounted && theme === 'system';

  const [menuOpen, setMenuOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pressTimer = useRef<number | null>(null);
  const pressStart = useRef<{ x: number; y: number } | null>(null);
  // 长按已触发时，吞掉松手后随之而来的那次 click
  const suppressClick = useRef(false);

  const cancelPress = () => {
    if (pressTimer.current !== null) window.clearTimeout(pressTimer.current);
    pressTimer.current = null;
    pressStart.current = null;
  };
  useEffect(() => cancelPress, []);

  /** 按钮中心坐标，用于非点击触发时的动画圆心 */
  const buttonCenter = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    return rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } : { x: innerWidth / 2, y: 0 };
  };

  const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    const next = value === 'dark' ? 'light' : 'dark';
    // 跟随系统开启时，切到与系统一致的模式即恢复跟随系统
    const target = follow && next === systemTheme ? 'system' : next;
    // 键盘触发时 clientX/Y 为 0，改用按钮中心作圆心
    const origin = e.detail === 0 ? buttonCenter() : { x: e.clientX, y: e.clientY };
    applyTheme(setTheme, target, origin.x, origin.y);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    suppressClick.current = false;
    if (e.button !== 0) return;
    cancelPress();
    pressStart.current = { x: e.clientX, y: e.clientY };
    pressTimer.current = window.setTimeout(() => {
      pressTimer.current = null;
      suppressClick.current = true;
      setMenuOpen(true);
      navigator.vibrate?.(10);
    }, LONG_PRESS_MS);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const start = pressStart.current;
    if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > MOVE_TOLERANCE) cancelPress();
  };

  const onFollowChange = (checked: boolean) => {
    writeFollow(checked);
    const { x, y } = buttonCenter();
    if (checked) {
      // 开启即恢复跟随系统
      if (theme !== 'system') applyTheme(setTheme, 'system', x, y);
    } else if (theme === 'system' && resolvedTheme) {
      // 关闭时把当前模式固定为手动选择，外观不变
      setTheme(resolvedTheme);
    }
  };

  return (
    <Popover.Root open={menuOpen} onOpenChange={setMenuOpen}>
      <button
        type="button"
        ref={buttonRef}
        aria-label={t.toggle}
        aria-haspopup="dialog"
        aria-expanded={menuOpen}
        title={t.hint}
        data-theme-toggle=""
        className={cn(
          'inline-flex items-center rounded-full border p-1 text-fd-muted-foreground overflow-hidden *:rounded-full',
          'select-none touch-manipulation [-webkit-touch-callout:none]',
          className,
        )}
        {...(props as ComponentProps<'button'>)}
        onClick={onClick}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={cancelPress}
        onPointerLeave={cancelPress}
        onPointerCancel={cancelPress}
        onContextMenu={(e) => {
          // 右键 / 触屏长按菜单 / 键盘菜单键：打开设置而非浏览器菜单
          e.preventDefault();
          cancelPress();
          setMenuOpen(true);
        }}
      >
        <Sun fill="currentColor" className={cn(item, value === 'light' && 'bg-fd-accent text-fd-accent-foreground')} />
        <Moon fill="currentColor" className={cn(item, value === 'dark' && 'bg-fd-accent text-fd-accent-foreground')} />
      </button>
      <Popover.Portal>
        <Popover.Positioner anchor={buttonRef} side="bottom" align="center" sideOffset={6} className="z-50">
          <Popover.Popup className="w-64 origin-(--transform-origin) rounded-xl border bg-fd-popover p-3 text-sm text-fd-popover-foreground shadow-lg focus-visible:outline-hidden data-closed:animate-fd-popover-out data-open:animate-fd-popover-in">
            <label className="flex cursor-pointer items-center justify-between gap-3">
              <span className="font-medium">{t.follow}</span>
              <Switch.Root
                checked={follow}
                onCheckedChange={onFollowChange}
                className="inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-fd-muted-foreground/30 p-0.5 transition-colors data-checked:bg-fd-primary"
              >
                <Switch.Thumb className="size-4 rounded-full bg-white shadow-sm transition-transform data-checked:translate-x-4" />
              </Switch.Root>
            </label>
            <p className="mt-1.5 text-xs text-fd-muted-foreground">{follow ? t.on : t.off}</p>
            <p className="mt-2 border-t pt-2 text-xs text-fd-muted-foreground">{t.status(following)}</p>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
