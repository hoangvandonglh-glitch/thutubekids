import ArticleIndex from '@/components/ArticleIndex';
import { SECTIONS } from '@/data/articles';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: SECTIONS.stories.title,
  description: SECTIONS.stories.description,
  path: '/stories',
});

export default function StoriesPage() {
  return <ArticleIndex section="stories" />;
}
