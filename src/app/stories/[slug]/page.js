import { notFound } from 'next/navigation';
import ArticleView, { articleMetadata } from '@/components/ArticleView';
import { getArticle, getArticles } from '@/data/articles';

export const dynamicParams = false;

export function generateStaticParams() {
  return getArticles('stories').map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const article = getArticle('stories', (await params).slug);
  return article ? articleMetadata(article) : {};
}

export default async function StoriesArticlePage({ params }) {
  const article = getArticle('stories', (await params).slug);
  if (!article) notFound();
  return <ArticleView article={article} />;
}
