// Articles and extra video-page text, written as Markdown in /content and turned into
// content.generated.json by `npm run content`.
import content from './content.generated.json';

export const SECTIONS = {
  songs: {
    label: 'Songs',
    title: 'Kids Songs: Meanings, Words and Activities',
    description:
      'Guides to the songs and nursery rhymes children ask for: what they are about, where they come from, and things to do together after singing.',
  },
  stories: {
    label: 'Stories',
    title: 'Short Stories for Kids with Morals',
    description:
      'Short fables and bedtime stories retold in plain English, each with its moral, questions to ask your child and a simple activity.',
  },
};

export function getArticles(section) {
  const list = content.articles.filter((a) => !section || a.section === section);
  const rank = (a) => (a.kind === 'hub' ? 0 : 1);
  return list.sort((a, b) => rank(a) - rank(b) || a.batch - b.batch || a.title.localeCompare(b.title));
}

export function getArticle(section, slug) {
  return content.articles.find((a) => a.section === section && a.slug === slug);
}

export function getVideoContent(slug) {
  return content.videos[slug];
}

export const articlePath = (article) => `/${article.section}/${article.slug}`;
