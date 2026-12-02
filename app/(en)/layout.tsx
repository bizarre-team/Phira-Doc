import { RootHtml, rootMetadata } from '@/lib/root-layout';
import '../global.css';

export const metadata = rootMetadata('en');

/** 英文站点根布局（URL 前缀 /en） */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootHtml lang="en">{children}</RootHtml>;
}
