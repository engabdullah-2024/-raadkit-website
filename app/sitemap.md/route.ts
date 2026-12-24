import { absolute, pages } from '@/lib/pages';

export const dynamic = 'force-static';

export function GET() {
  const rows = Object.values(pages).map((p) => `| [${p.title}](${absolute(p.path)}) | [Markdown](${absolute(p.markdown)}) | ${p.summary} | ${p.updated} |`);
  const text = `# RaadKit site map\n\n| Page | Text version | What it answers | Updated |\n| --- | --- | --- | --- |\n${rows.join('\n')}\n`;
  return new Response(text, { headers: { 'content-type': 'text/markdown; charset=utf-8' } });
}
