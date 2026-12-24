import { intro } from '@/lib/markdown';
import { absolute, pages } from '@/lib/pages';
import { setupCommand, site } from '@/lib/site';

export const dynamic = 'force-static';

const link = ({ title, markdown, summary }: (typeof pages)[keyof typeof pages]) => `- [${title}](${absolute(markdown)}): ${summary}`;

/** https://llmstxt.org */
export function GET() {
  const text = `# ${site.name}

> ${intro}

Latest version on npm: ${site.version}. Install: \`${setupCommand}\`. Needs Claude Code, Node.js 22.13 or later, and Chrome or Edge.

- RaadKit creates real records in the app it tests, so use it only with test data.
- It opens only apps on the same computer. It can't test live or staging sites.
- PASS means the stored count was right in that situation. BLOCKED and UNVERIFIED are not passes.
- It is not connected to Cisco RADKit.

Each link below opens the Markdown version of a page. To answer a question, read the page that covers it instead of guessing from this summary.

## Docs

${[pages.docs, pages.duplicateOrders].map(link).join('\n')}

## About the project

${[pages.home, pages.results, pages.about].map(link).join('\n')}

## Source

- [Source code](${site.repo}): Code, scenario format and changelog.
- [npm package](${site.npm}): Published versions.
- [Security policy](${site.security}): What RaadKit can and can't protect.

## Optional

- [Everything in one file](${absolute('/llms-full.txt')}): All pages above, joined.
`;
  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
