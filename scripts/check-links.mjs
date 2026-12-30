// node scripts/check-links.mjs . : checks external source links and embedded YouTube ids in content/
import fs from 'node:fs';
import path from 'node:path';

const root = process.argv[2];
const urls = new Map();
const ids = new Map();
const add = (map, key, file) => map.set(key, [...(map.get(key) || []), file]);
for (const dir of ['content/articles', 'content/videos']) {
  for (const file of fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith('.md'))) {
    const text = fs.readFileSync(path.join(root, dir, file), 'utf8').replace(/\r\n/g, '\n');
    for (const m of text.matchAll(/\]\((https?:\/\/(?:[^()\s]|\([^()\s]*\))+)\)/g)) {
      // YouTube answers bulk requests for watch pages with a CAPTCHA, so those go through oEmbed below.
      const watch = m[1].match(/youtube\.com\/watch\?v=([\w-]{11})$/);
      if (watch) add(ids, watch[1], file);
      else add(urls, m[1], file);
    }
    const front = text.match(/^---\n([\s\S]*?)\n---\n/);
    if (front) for (const v of JSON.parse(front[1]).videos || []) add(ids, v.id, file);
  }
}

async function pool(items, size, fn) {
  const queue = [...items];
  await Promise.all(Array.from({ length: size }, async () => {
    while (queue.length) await fn(queue.shift());
  }));
}

const status = async (url) => {
  try {
    const res = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'user-agent': 'Mozilla/5.0 (link checker)' } });
    await res.body?.cancel();
    return res.status;
  } catch (e) {
    return e.name;
  }
};

await pool(urls, 8, async ([url, files]) => {
  const s = await status(url);
  if (s !== 200) console.log('LINK', s, url, '<-', [...new Set(files)].join(', '));
});
await pool(ids, 8, async ([id, files]) => {
  const s = await status(`https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}`);
  if (s !== 200) console.log('VIDEO', s, id, '<-', [...new Set(files)].join(', '));
});
console.log(`checked ${urls.size} links and ${ids.size} video ids`);
