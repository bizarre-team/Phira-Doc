import { DocsRoutePage, docsMetadata, docsStaticParams } from '@/lib/docs-route';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string[] }>;
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <DocsRoutePage lang="en" slug={slug} />;
}

export function generateStaticParams() {
  return docsStaticParams('en');
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return docsMetadata('en', slug);
}
