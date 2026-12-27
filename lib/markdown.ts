import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { formatCount, getDownloads } from '@/lib/downloads';
import { newTests, promises, questions, trail } from '@/lib/facts';
import { absolute, pages, type PageKey } from '@/lib/pages';
import { site } from '@/lib/site';
import { source } from '@/lib/source';

const list = (items: readonly { title: string; text: string }[]) => items.map(({ title, text }) => `- **${title}** ${text}`).join('\n');

const slots: Record<string, string> = {
  questions: questions.map(({ title, text }) => `### ${title}\n\n${text}`).join('\n\n'),
  newTests: list(newTests.map(({ title, text }) => ({ title: `${title}.`, text }))),
  promises: list(promises.map(({ title, text }) => ({ title: `${title}.`, text }))),
  trail: list(trail.map(({ title, text, done }) => ({ title: `${title} (${done ? 'done' : 'planned'}).`, text }))),
};

async function downloadText() {
  const { total, legend, note } = await getDownloads();
  return `${formatCount(total)} downloads on npm\n\n${legend} ${note} See it on npm: ${site.npm}`;
}

async function written(name: 'home' | 'results' | 'about') {
  const text = await readFile(join(process.cwd(), 'content/pages', `${name}.md`), 'utf8');
  const downloads = name === 'home' ? await downloadText() : undefined;
  return text.replace(/\{\{(\w+)\}\}/g, (_, slot: string) => {
    const value = slot === 'downloads' ? downloads : slots[slot];
    if (value === undefined) throw new Error(`Unknown slot "${slot}" in content/pages/${name}.md`);
    return value;
  });
}

/** Docs pages come from the same file as the HTML. Only the drawing instructions are taken out. */
async function docs(slug: string[]) {
  const page = source.getPage(slug);
  if (!page) throw new Error(`No docs page for "${slug.join('/')}"`);
  const body = (await page.data.getText('raw'))
    .replace(/^---\n[\s\S]*?\n---\n/, '')
    .replace(/<Badge[^>]*>(.*?)<\/Badge>/g, '$1')
    .replace(/^(#+ .*?) \[#[\w-]+\]$/gm, '$1')
    .replace(/\]\((\/[^)]*)\)/g, (_, path: string) => `](${absolute(path)})`);
  return `# ${(page.data.title ?? '').replace(/\.$/, '')}\n\n${page.data.description}\n${body}`;
}

export function pageMarkdown(key: PageKey): Promise<string> {
  if (key === 'docs') return docs([]);
  if (key === 'duplicateOrders') return docs(['duplicate-orders']);
  return written(key);
}

export async function markdownResponse(key: PageKey) {
  const { path, updated } = pages[key];
  const text = `${(await pageMarkdown(key)).trim()}\n\n---\n\nPage: ${absolute(path)}\nUpdated: ${updated}\nAll pages: ${absolute('/llms.txt')}\n`;
  return new Response(text, {
    headers: {
      'content-type': 'text/markdown; charset=utf-8',
      // Search engines should show the normal page, not this copy.
      link: `<${absolute(path)}>; rel="canonical"`,
    },
  });
}

export const intro = `${site.name} is a free, open-source (Apache-2.0) Claude Code plugin and command-line tool by ${site.author.name}. It tests whether a web app running on your own computer saves the right number of records when a reply is lost, a request never arrives, someone double-clicks, or someone reloads and tries again.`;
