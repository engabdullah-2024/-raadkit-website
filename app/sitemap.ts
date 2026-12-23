import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { source } from '@/lib/source';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/results', '/about', ...source.getPages().map((page) => page.url)];
  return pages.map((path) => ({ url: new URL(path, site.url).href }));
}
