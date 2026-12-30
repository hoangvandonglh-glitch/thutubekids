// Reads content/**/*.md, checks them and writes src/data/content.generated.json.
//   node scripts/build-content.mjs            check everything and write the file
//   node scripts/build-content.mjs --check a  check only files whose path contains "a"
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const only = process.argv[2] === '--check' ? process.argv.slice(3) : null;

const videoSlugs = new Set([
  ...[...read('src/data/videos.js').matchAll(/slug: '([^']+)'/g)].map((m) => m[1]),
  ...JSON.parse(read('src/data/dynamic-videos.json')).map((v) => v.slug),
]);
// Redirected to /songs/rock-a-bye-baby, so nothing should link to it.
videoSlugs.delete('rock-a-bye-baby-baby-elephant-lullabies-cocomelon-nursery-rhymes-kids-songs');
const categorySlugs = ['nursery-rhymes', 'animals', 'learning', 'stories', 'cartoons', 'science', 'music'];
const sitePages = ['/', '/about', '/safety', '/parent-guide', '/contact', '/privacy', '/songs', '/stories'];

function load(dir) {
  const full = path.join(root, dir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full).filter((f) => f.endsWith('.md')).sort().map((file) => {
    const raw = fs.readFileSync(path.join(full, file), 'utf8').replace(/\r\n/g, '\n');
    const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    const doc = { file: `${dir}/${file}`, slug: file.slice(0, -3), meta: null, body: '' };
    if (!match) return { ...doc, error: 'no frontmatter' };
    try {
      return { ...doc, meta: JSON.parse(match[1]), body: match[2].trim() };
    } catch (e) {
      return { ...doc, error: `frontmatter is not valid JSON: ${e.message}` };
    }
  });
}

const articles = load('content/articles');
const videos = load('content/videos');
const articlePaths = new Set(articles.filter((a) => a.meta).map((a) => `/${a.meta.section}/${a.slug}`));

const words = (text) =>
  text.replace(/\]\([^)]*\)/g, ']').replace(/[#>*|`\[\]-]+/g, ' ').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

const errors = [];
const warnings = [];
const titles = new Map();

function check(doc) {
  const err = (m) => errors.push(`${doc.file}: ${m}`);
  const warn = (m) => warnings.push(`${doc.file}: ${m}`);
  if (doc.error) return err(doc.error);
  const { meta, body } = doc;
  const isVideo = doc.file.startsWith('content/videos/');
  const need = isVideo
    ? ['batch', 'seoTitle', 'description', 'ageRange', 'language', 'learningPoints', 'parentTips', 'tags', 'lyricsRights']
    : ['section', 'kind', 'batch', 'title', 'description', 'h1', 'ageRange', 'updated', 'videos', 'related', 'lyricsRights'];
  for (const key of need) if (meta[key] === undefined) err(`missing "${key}"`);

  const title = isVideo ? meta.seoTitle : meta.title;
  if (title) {
    if (title.length > 46) err(`title is ${title.length} characters (max 46)`);
    if (titles.has(title)) err(`same title as ${titles.get(title)}`);
    titles.set(title, doc.file);
  }
  const d = meta.description || '';
  if (!isVideo && (d.length < 110 || d.length > 155)) err(`description is ${d.length} characters (110-155)`);
  if (isVideo && (d.length < 120 || d.length > 600)) err(`description is ${d.length} characters (120-600)`);
  if (isVideo && !videoSlugs.has(doc.slug)) err('file name is not a video slug');
  if (!['public-domain', 'protected', 'unclear'].includes(meta.lyricsRights)) err('lyricsRights must be public-domain, protected or unclear');
  if (meta.lyricsRights !== 'public-domain' && /^```/m.test(body)) err('verse block is only allowed for public-domain lyrics');
  if (/^# /m.test(body)) err('body must not have a level-1 heading');

  const count = words(body);
  const min = isVideo ? { 3: 380, 5: 170, 7: 170, 8: 110 }[meta.batch] : meta.kind === 'story' ? 700 : meta.kind === 'hub' ? 550 : 500;
  const max = isVideo ? { 3: 800, 5: 420, 7: 450, 8: 450 }[meta.batch] : meta.kind === 'story' ? 1100 : 1000;
  if (count < min) err(`body has ${count} words (min ${min})`);
  if (count > max) warn(`body has ${count} words (max ${max})`);

  if (!isVideo) {
    const first = words(body.split('\n\n')[0]);
    if (body.startsWith('#') || first < 30 || first > 70) err('the body must open with a 40-60 word quick answer paragraph');
    if (!/^## .*(FAQ|Questions)/im.test(body) && meta.kind !== 'hub') warn('no FAQ section');
  }
  if (!/^## Sources/m.test(body) && !isVideo) err('no "## Sources" section');

  const links = [...body.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]).concat(meta.related || []);
  for (const href of links) {
    if (/^https?:\/\//.test(href)) continue;
    const video = href.match(/^\/video\/([^/#]+)$/);
    const category = href.match(/^\/category\/([^/#]+)$/);
    if (video && videoSlugs.has(video[1])) continue;
    if (category && categorySlugs.includes(category[1])) continue;
    if (sitePages.includes(href) || articlePaths.has(href)) continue;
    if (/^\/(songs|stories)\//.test(href)) warn(`link to an article that is not written yet: ${href}`);
    else err(`broken internal link: ${href}`);
  }
}

[...articles, ...videos].forEach(check);

const wanted = (line) => !only || only.some((part) => line.includes(part));
const shownErrors = errors.filter(wanted);
const shownWarnings = warnings.filter(wanted);
shownErrors.forEach((e) => console.log('ERROR', e));
shownWarnings.forEach((w) => console.log('warn ', w));
console.log(`${articles.length} articles, ${videos.length} video pages, ${shownErrors.length} errors, ${shownWarnings.length} warnings`);

if (!only) {
  if (errors.length) process.exit(1);
  const out = {
    articles: articles.map(({ slug, meta, body }) => ({ slug, ...meta, check: undefined, body })),
    videos: Object.fromEntries(videos.map(({ slug, meta, body }) => [slug, { ...meta, check: undefined, body }])),
  };
  fs.writeFileSync(path.join(root, 'src/data/content.generated.json'), `${JSON.stringify(out, null, 1)}\n`);
  console.log('wrote src/data/content.generated.json');
} else if (shownErrors.length) process.exit(1);
