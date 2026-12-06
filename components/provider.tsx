'use client';
import SearchDialog from '@/components/search';
import { ExternalLinkGuard } from '@/components/external-link-guard';
import { ThemeFollowSync } from '@/components/theme-toggle';
import { RootProvider } from 'fumadocs-ui/provider/next';
import type { ComponentProps, ReactNode } from 'react';

export function Provider({
  i18n,
  children,
}: {
  i18n: ComponentProps<typeof RootProvider>['i18n'];
  children: ReactNode;
}) {
  return (
    <RootProvider i18n={i18n} search={{ SearchDialog }}>
      {children}
      <ExternalLinkGuard />
      <ThemeFollowSync />
    </RootProvider>
  );
}
