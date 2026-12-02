import { DocsRouteLayout } from '@/lib/docs-route';

export default function Layout({ children }: { children: React.ReactNode }) {
  return <DocsRouteLayout lang="zh">{children}</DocsRouteLayout>;
}
