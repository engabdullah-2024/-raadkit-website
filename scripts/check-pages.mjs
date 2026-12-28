// Checks a running site: npm run build, npm start, then npm run check:pages
const base = process.argv[2] ?? 'http://localhost:3000';
const pages = ['/', '/docs', '/docs/duplicate-orders', '/results', '/about'];
const problems = [];
const entities = { amp: '&', lt: '<', gt: '>', quot: '"', '#x27': "'", '#39': "'", nbsp: ' ' };
const decode = (s) => s.replace(/&(#?\w+);/g, (all, name) => entities[name] ?? all);
const plain = (s) => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[*`]/g, '').replace(/[\s\u00a0]+/g, '').toLowerCase();
const get = async (path) => {
  const res = await fetch(base + path);
  if (res.status !== 200) problems.push(`${path}: status ${res.status}`);
  return { type: res.headers.get('content-type') ?? '', text: await res.text() };
};

const seen = new Map();
for (const path of pages) {
  const html = (await get(path)).text;
  const file = path === '/' ? '/index.md' : `${path}.md`;
  const md = await get(file);
  if (!md.type.startsWith('text/markdown')) problems.push(`${file}: served as ${md.type}`);

  // Every sentence in the Markdown must also be on the page.
  const body = plain(decode(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')));
  for (const line of md.text.split('\n---\n\nPage:')[0].split('\n')) {
    if (/^(```|\||$)|https?:|numbers are/.test(line)) continue;
    const text = line.replace(/^(#+|[-\d]+\.?|>)\s+/, '').replace(/\((done|planned)\)\.?/, '');
    for (const part of text.split(/(?<=[.?:])\s+|\*\*/)) {
      const wanted = plain(part.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')).replace(/[.:]$/, '');
      if (wanted.startsWith('/raadkit:')) continue; // On the page, these show after a click.
      if (wanted && !body.includes(wanted)) problems.push(`${file}: not on the page: "${part}"`);
    }
  }

  for (const [name, re] of Object.entries({
    title: /<title>(.*?)<\/title>/,
    description: /<meta name="description" content="(.*?)"/,
    canonical: /<link rel="canonical" href="(.*?)"/,
    'og:url': /<meta property="og:url" content="(.*?)"/,
  })) {
    const value = re.exec(html)?.[1];
    if (!value) problems.push(`${path}: no ${name}`);
    else if (seen.has(name + value)) problems.push(`${path}: same ${name} as ${seen.get(name + value)}`);
    seen.set(name + value, path);
  }
  if ((html.match(/<h1/g) ?? []).length !== 1) problems.push(`${path}: needs exactly one h1`);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(json);
}

// Every link to this site, on pages and in the text files, must open.
const files = ['/llms.txt', '/llms-full.txt', '/sitemap.md', '/sitemap.xml', '/robots.txt', '/.well-known/ard.json'];
const links = new Set();
for (const path of [...pages, ...files]) {
  const { text } = await get(path);
  for (const [, url] of text.matchAll(/(?:href="|\]\(|<loc>)(?:https:\/\/raadkit\.engabdalla\.dev)?(\/[^"#)<]*)/g)) links.add(url);
}
for (const url of links) await get(url);

console.log(problems.length ? [...new Set(problems)].join('\n') : `OK: ${pages.length} pages and ${links.size} links`);
process.exit(problems.length ? 1 : 0);
