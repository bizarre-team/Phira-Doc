import { RootHtml, rootMetadata } from '@/lib/root-layout';
import '../global.css';

export const metadata = rootMetadata('ja');

/** 日文站点根布局（URL 前缀 /ja） */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootHtml lang="ja">{children}</RootHtml>;
}
