// node scripts/check-site.mjs . [baseUrl]   default: a local `next start -p 3987`
import path from 'node:path';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const root = process.argv[2];
const base = process.argv[3] || 'http://localhost:3987';
const content = JSON.parse(fs.readFileSync(path.join(root, 'src/data/content.generated.json')));
const { legacyRedirects } = await import(pathToFileURL(path.join(root, 'src/data/legacyRedirects.mjs')));

const problems = [];
const pages = ['/', '/songs', '/stories', ...content.articles.map((a) => `/${a.section}/${a.slug}`), ...Object.keys(content.videos).map((s) => `/video/${s}`)];
const links = new Set();

async function pool(items, fn) {
  const queue = [...items];
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (queue.length) await fn(queue.shift());
  }));
}

await pool(pages, async (p) => {
  const res = await fetch(base + p, { redirect: 'manual' });
  if (res.status !== 200) return problems.push(`${p} status ${res.status}`);
  const html = await res.text();
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) problems.push(`${p} has ${h1} h1`);
  if (!/rel="canonical"/.test(html)) problems.push(`${p} no canonical`);
  if (/name="robots" content="[^"]*noindex/.test(html)) problems.push(`${p} is noindex`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { problems.push(`${p} bad JSON-LD`); }
  }
  for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) if (!m[1].startsWith('/_next')) links.add(m[1]);
});

await pool(links, async (href) => {
  const res = await fetch(base + href, { redirect: 'manual' });
  await res.body?.cancel();
  if (res.status !== 200) problems.push(`link ${href} status ${res.status}`);
});

await pool(legacyRedirects.filter((r) => !r.source.includes(':')), async (r) => {
  const res = await fetch(base + r.source, { redirect: 'manual' });
  await res.body?.cancel();
  const to = res.headers.get('location');
  if (res.status !== 308 || to !== r.destination) return problems.push(`redirect ${r.source} -> ${res.status} ${to}`);
  const next = await fetch(base + to, { redirect: 'manual' });
  await next.body?.cancel();
  if (next.status !== 200) problems.push(`redirect target ${to} status ${next.status}`);
});

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const locs = [...sitemap.matchAll(/<loc>https:\/\/thetubekids\.com([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
for (const p of pages) if (!locs.includes(p)) problems.push(`sitemap misses ${p}`);
if (locs.some((l) => l.includes('rock-a-bye-baby-baby-elephant'))) problems.push('sitemap still lists the merged video page');

console.log(problems.join('\n'));
console.log(`pages ${pages.length}, internal links ${links.size}, redirects ${legacyRedirects.length}, sitemap ${locs.length}, problems ${problems.length}`);
