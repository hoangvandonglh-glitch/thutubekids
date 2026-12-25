import { SECTIONS, articlePath, getArticles } from '@/data/articles';
import { categoryDetails, getAllVideos, getIndexableVideos, getVideoTimestamp } from '@/data/videos';
import { SITE_URL } from '@/lib/seo';

// Update these when the text they describe changes. A `lastmod` that always says
// "now" teaches search engines to ignore the field.
const PAGES_UPDATED = '2026-12-25';
const VIDEO_NOTES_UPDATED = '2026-12-25';

function newest(videos) {
  const latest = Math.max(new Date(PAGES_UPDATED).getTime(), ...videos.map(getVideoTimestamp));
  return new Date(latest).toISOString();
}

export default function sitemap() {
  const videos = getAllVideos();

  return [
    { url: SITE_URL, lastModified: newest(videos) },
    ...['about', 'safety', 'parent-guide', 'contact', 'privacy'].map((page) => ({
      url: `${SITE_URL}/${page}`,
      lastModified: PAGES_UPDATED,
    })),
    ...Object.keys(categoryDetails).map((slug) => ({
      url: `${SITE_URL}/category/${slug}`,
      lastModified: newest(videos.filter((v) => v.category === slug)),
    })),
    ...Object.keys(SECTIONS)
      .filter((section) => getArticles(section).length)
      .map((section) => ({ url: `${SITE_URL}/${section}`, lastModified: PAGES_UPDATED })),
    ...getArticles().map((a) => ({ url: `${SITE_URL}${articlePath(a)}`, lastModified: a.updated })),
    ...getIndexableVideos().map((v) => ({
      url: `${SITE_URL}/video/${v.slug}`,
      lastModified: VIDEO_NOTES_UPDATED,
    })),
  ];
}
