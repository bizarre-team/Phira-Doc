import { RootHtml, rootMetadata } from '@/lib/root-layout';
import '../global.css';

export const metadata = rootMetadata('ko');

/** 韩文站点根布局（URL 前缀 /ko） */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootHtml lang="ko">{children}</RootHtml>;
}
