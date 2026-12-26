import type { Metadata } from 'next';
import { site } from '@/lib/site';

/**
 * Every page search engines and agents should know about.
 * Change `updated` only when the words on that page really change.
 */
export const pages = {
  home: {
    path: '/',
    markdown: '/index.md',
    title: 'RaadKit: find duplicate orders before your customers do',
    description:
      'RaadKit is a free Claude Code plugin that tests your local web app for duplicate orders. It loses replies, retries and double-clicks, then counts what was saved.',
    summary: 'What RaadKit does, how to install it, and the common questions.',
    updated: '2026-12-26',
  },
  docs: {
    path: '/docs',
    markdown: '/docs.md',
    title: 'Docs: install RaadKit and test your first form',
    description:
      'Install RaadKit in Claude Code, test a form on your own computer, and read the result: PASS, FAIL, BLOCKED or UNVERIFIED. Includes error fixes and known limits.',
    summary: 'Install, first test, reading results, the four scenarios, error messages, and limits.',
    updated: '2026-12-25',
  },
  duplicateOrders: {
    path: '/docs/duplicate-orders',
    markdown: '/docs/duplicate-orders.md',
    title: 'How to prevent duplicate orders and double form submissions',
    description:
      'Turning off the button only stops double clicks. Use an idempotency key that survives a reload and a unique rule in the database. Tested code for both halves.',
    summary: 'Guide with tested browser and SQL code: idempotency keys, a unique rule, and a comparison of four protections.',
    updated: '2026-12-25',
  },
  results: {
    path: '/results',
    markdown: '/results.md',
    title: 'Results: the one-field form that saved a name twice',
    description:
      'The first real bug RaadKit found: a form that already turned its button off still saved the same name twice. See all four tests before and after the fix.',
    summary: 'The first real bug RaadKit found, with counts before and after the fix.',
    updated: '2026-12-24',
  },
  about: {
    path: '/about',
    markdown: '/about.md',
    title: 'About RaadKit and its maker, Eng Abdalla Ali',
    description:
      'RaadKit is made in Mogadishu, Somalia by software engineer Eng Abdalla Ali. Read what the name means, what he promises, and what comes next.',
    summary: 'Who makes RaadKit, what he promises, and the roadmap.',
    updated: '2026-12-26',
  },
} as const;

export type PageKey = keyof typeof pages;

export const absolute = (path: string) => new URL(path, site.url).href;

export function pageMetadata(key: PageKey): Metadata {
  const { path, markdown, title, description } = pages[key];
  return {
    title: { absolute: title.includes('RaadKit') ? title : `${title} | RaadKit` },
    description,
    alternates: { canonical: path, types: { 'text/markdown': markdown } },
    openGraph: { type: key === 'duplicateOrders' ? 'article' : 'website', siteName: site.name, locale: 'en_US', url: path, title, description },
  };
}
