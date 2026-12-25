export const SITE_URL = 'https://thetubekids.com';
export const SITE_NAME = 'Thetubekids';
export const CONTACT_EMAIL = 'hoangvandonglx@gmail.com';

// Next.js merges metadata shallowly: a page that sets `openGraph` replaces the
// layout's whole object. Every page therefore has to spread these in again.
export const OG_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'TheTubeKids logo: a smiling purple TV under a rainbow',
};

export const NOINDEX = { index: false, follow: true };

// Metadata for a plain page: canonical, Open Graph and Twitter from one description.
export function pageMetadata({ title, description, path, robots }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    ...(robots ? { robots } : {}),
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: 'website',
      locale: 'en_US',
      images: [OG_IMAGE],
    },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
  };
}

export function stripEmoji(text) {
  return text
    .replace(/[\p{Extended_Pictographic}\p{Emoji_Modifier}\p{Regional_Indicator}\u200d\ufe0f\u20e3]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function cutAtWord(text, max) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:|&–-]+$/, '')}…`;
}

// The layout appends " | Thetubekids" (14 characters); together that stays within
// the 60 characters search results usually show.
const MAX_TITLE = 46;
const MAX_DESCRIPTION = 155;

export function videoTitle(video) {
  if (video.seoTitle) return video.seoTitle;
  const title = stripEmoji(video.title);
  if (!video.hasNotes) return cutAtWord(title.split('|')[0].trim() || title, MAX_TITLE);
  const withTopic = `${title} – Video for Kids`;
  return !/\b(kids|children)\b/i.test(title) && withTopic.length <= MAX_TITLE
    ? withTopic
    : cutAtWord(title, MAX_TITLE);
}

export function videoDescription(video) {
  const sentences = video.description.match(/[^.!?]+[.!?]+["”’]?\s*/g) || [video.description];
  let summary = '';
  for (const sentence of sentences) {
    if ((summary + sentence).trim().length > MAX_DESCRIPTION) break;
    summary += sentence;
  }
  return summary.trim() || cutAtWord(video.description, MAX_DESCRIPTION - 1);
}

export function isoDuration(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return `PT${h ? `${h}H` : ''}${m ? `${m}M` : ''}${seconds % 60}S`;
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: stripEmoji(item.name),
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
