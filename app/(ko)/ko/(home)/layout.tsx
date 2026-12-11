import { SiteFooter } from '@/components/footer';
import { baseOptions } from '@/lib/layout.shared';
import { HomeLayout } from 'fumadocs-ui/layouts/home';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <HomeLayout {...baseOptions('ko')}>
      {children}
      <SiteFooter lang="ko" />
    </HomeLayout>
  );
}
