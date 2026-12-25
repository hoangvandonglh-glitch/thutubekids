import ArticleIndex from '@/components/ArticleIndex';
import { SECTIONS } from '@/data/articles';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: SECTIONS.songs.title,
  description: SECTIONS.songs.description,
  path: '/songs',
});

export default function SongsPage() {
  return <ArticleIndex section="songs" />;
}
