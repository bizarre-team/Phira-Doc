'use client';
import { useTheme } from 'fumadocs-ui/provider/base';
import { Moon, Sun } from 'lucide-react';
import { useEffect, useState, type ComponentProps } from 'react';

/** 拼接 className（忽略假值） */
const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(' ');

const item = 'size-6.5 p-1.5';

/**
 * 深色模式切换：沿用 Fumadocs 原生 light-dark 开关的两图标 pill 结构
 *（保证在导航栏与侧边栏各处的样式、hover 都与原生一致），
 * 仅把默认的淡入淡出换成 View Transitions 圆形扩散揭开动画。
 * 不支持该 API 或用户偏好减少动态效果时回退为直接切换。
 */
export function ThemeToggle({ className, mode: _mode, ...props }: ComponentProps<'div'> & { mode?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const value = mounted ? resolvedTheme : null;

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = value === 'dark' ? 'light' : 'dark';
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !document.startViewTransition) {
      setTheme(next);
      return;
    }

    // 以点击点为圆心，半径取到最远屏幕角的距离，保证铺满整屏
    const x = e.clientX;
    const y = e.clientY;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const transition = document.startViewTransition(() => setTheme(next));
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 450, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
      );
    });
  };

  return (
    <button
      type="button"
      aria-label="切换深色模式"
      data-theme-toggle=""
      onClick={toggle}
      className={cn(
        'inline-flex items-center rounded-full border p-1 text-fd-muted-foreground overflow-hidden *:rounded-full',
        className,
      )}
      {...(props as ComponentProps<'button'>)}
    >
      <Sun fill="currentColor" className={cn(item, value === 'light' && 'bg-fd-accent text-fd-accent-foreground')} />
      <Moon fill="currentColor" className={cn(item, value === 'dark' && 'bg-fd-accent text-fd-accent-foreground')} />
    </button>
  );
}
