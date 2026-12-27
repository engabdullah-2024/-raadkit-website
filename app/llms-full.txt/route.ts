import { pageMarkdown } from '@/lib/markdown';
import { absolute, pages, type PageKey } from '@/lib/pages';

export const dynamic = 'force-static';
export const revalidate = 3600;

export async function GET() {
  const parts = await Promise.all(
    (Object.keys(pages) as PageKey[]).map(async (key) => `${(await pageMarkdown(key)).trim()}\n\nPage: ${absolute(pages[key].path)}`),
  );
  return new Response(`${parts.join('\n\n---\n\n')}\n`, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
