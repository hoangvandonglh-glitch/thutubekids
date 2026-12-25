import { notFound } from 'next/navigation';
import CategoryView, { categoryPath } from '@/components/CategoryView';
import { categoryDetails, getCategoryBySlug } from '@/data/videos';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(categoryDetails).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const category = getCategoryBySlug((await params).slug);
  if (!category) return {};
  return pageMetadata({
    title: category.title,
    description: category.description,
    path: categoryPath(category.id),
  });
}

export default async function CategoryPage({ params }) {
  const category = getCategoryBySlug((await params).slug);
  if (!category) notFound();
  return <CategoryView category={category} />;
}
