import { SiteFooter } from '@/components/footer';
import { baseOptions } from '@/lib/layout.shared';
import { HomeLayout } from 'fumadocs-ui/layouts/home';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <HomeLayout {...baseOptions('en')}>
      {children}
      <SiteFooter lang="en" />
    </HomeLayout>
  );
}
