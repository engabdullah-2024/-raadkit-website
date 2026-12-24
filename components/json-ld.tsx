import { absolute, pages, type PageKey } from '@/lib/pages';
import { site } from '@/lib/site';

const person = { '@type': 'Person', '@id': `${site.url}/about#person`, name: site.author.name, url: site.author.url };
const website = { '@type': 'WebSite', '@id': `${site.url}/#website`, name: site.name, url: site.url, inLanguage: 'en', publisher: { '@id': person['@id'] } };

const software = {
  '@type': 'SoftwareApplication',
  '@id': `${site.url}/#software`,
  name: site.name,
  description: pages.home.description,
  url: site.url,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Windows, macOS, Linux',
  softwareRequirements: 'Claude Code, Node.js 22.13 or later, Chrome or Edge',
  softwareVersion: site.version,
  downloadUrl: site.npm,
  license: 'https://www.apache.org/licenses/LICENSE-2.0',
  isAccessibleForFree: true,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@id': person['@id'] },
  sameAs: [site.repo, site.npm],
};

function graph(key: PageKey): object[] {
  const { path, title, description, updated } = pages[key];
  const url = absolute(path);
  if (key === 'home') return [website, software, person];
  if (key === 'about') {
    const maker = {
      ...person,
      jobTitle: 'Software engineer',
      worksFor: { '@type': 'Organization', name: 'TTMCHANGE' },
      affiliation: { '@type': 'CollegeOrUniversity', name: 'Hormuud University' },
      homeLocation: { '@type': 'Place', name: 'Mogadishu, Somalia' },
      sameAs: ['https://github.com/engabdullah-2024', site.author.url],
    };
    return [website, maker, { '@type': 'ProfilePage', '@id': url, url, name: title, dateModified: updated, mainEntity: { '@id': person['@id'] } }];
  }
  const trail = key === 'duplicateOrders' ? [pages.docs, pages[key]] : [pages[key]];
  return [
    website,
    person,
    {
      '@type': 'TechArticle',
      '@id': `${url}#article`,
      headline: title,
      description,
      url,
      mainEntityOfPage: url,
      dateModified: updated,
      inLanguage: 'en',
      image: absolute('/opengraph-image.png'),
      author: { '@id': person['@id'] },
      about: { '@id': software['@id'] },
      isPartOf: { '@id': website['@id'] },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [{ path: '/', title: site.name }, ...trail].map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.title, item: absolute(item.path) })),
    },
  ];
}

/** Facts for search engines. Everything here is also written on the page or on About. */
export function JsonLd({ page }: { page: PageKey }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph(page) }).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
