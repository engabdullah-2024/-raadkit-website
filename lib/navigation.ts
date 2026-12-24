import { site } from '@/lib/site';

export const mainNav = [
  { href: '/docs', label: 'Docs' },
  { href: '/results', label: 'Results' },
  { href: '/about', label: 'About' },
] as const;

export function isCurrentPage(pathname: string, href: string) {
  return pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));
}

export const footerNav = [
  {
    title: 'Use it',
    links: [
      { href: '/#install', label: 'Install' },
      { href: '/docs#first-test', label: 'Your first test' },
      { href: '/docs', label: 'Docs' },
    ],
  },
  {
    title: 'Learn more',
    links: [
      { href: '/docs/duplicate-orders', label: 'Stop duplicate orders' },
      { href: '/#demo', label: 'Try the bug' },
      { href: '/results', label: 'Results' },
      { href: '/#security', label: 'Security' },
      { href: '/about', label: 'About' },
    ],
  },
  {
    title: 'Open source',
    links: [
      { href: site.repo, label: 'Source code' },
      { href: site.npm, label: 'npm package' },
      { href: site.issues, label: 'Report a problem' },
      { href: site.security, label: 'Security policy' },
      { href: `${site.repo}/blob/main/LICENSE`, label: 'License' },
    ],
  },
] as const;
