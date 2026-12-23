import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocsNav } from '@/components/docs/docs-nav';
import { mdxComponents } from '@/components/docs/mdx-components';
import { source } from '@/lib/source';

type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = source.getPage((await params).slug);
  if (!page) notFound();
  return { title: 'Docs', description: page.data.description, alternates: { canonical: page.url } };
}

export default async function DocsPage({ params }: Props) {
  const page = source.getPage((await params).slug);
  if (!page) notFound();
  const { body: Body, toc } = await page.data.load();

  return (
    <div className="wrap flex flex-wrap items-start gap-x-[clamp(36px,6vw,88px)] gap-y-9 pt-[clamp(28px,4vw,52px)]">
      <DocsNav items={toc.filter((item) => item.depth === 2)} />
      <main className="min-w-0 flex-[999_1_540px] pb-6">
        <h1 className="heading-1 text-[clamp(40px,4.8vw,62px)]">{page.data.title}</h1>
        <p className="lead mt-[18px] mb-[52px] max-w-[34em]">{page.data.description}</p>
        <div className="prose-docs">
          <Body components={mdxComponents} />
        </div>
      </main>
    </div>
  );
}
