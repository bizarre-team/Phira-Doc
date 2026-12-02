import defaultMdxComponents from 'fumadocs-ui/mdx';
import { ArrowUpRight } from 'lucide-react';
import type { ComponentProps } from 'react';

const DefaultLink = defaultMdxComponents.a!;

/**
 * 正文链接：站外链接（http/https）在文字后追加 ↗ 图标，便于识别为外链；
 * 站内链接保持原样。作为 createRelativeLink 的基础组件使用（href 已完成相对路径解析）。
 */
export function MdxLink({ href = '', children, ...props }: ComponentProps<'a'>) {
  const external = /^https?:\/\//i.test(href);

  return (
    <DefaultLink href={href} {...props}>
      {children}
      {external ? (
        <ArrowUpRight className="ml-0.5 inline-block size-3.5 align-[-0.15em] opacity-60" aria-hidden />
      ) : null}
    </DefaultLink>
  );
}
