import { RootHtml, rootMetadata } from '@/lib/root-layout';
import '../global.css';

export const metadata = rootMetadata('zh');

/** 简体中文站点根布局（默认语言，URL 不带前缀） */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootHtml lang="zh">{children}</RootHtml>;
}
