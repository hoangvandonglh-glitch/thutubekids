import { notFound } from 'next/navigation';
import CategoryView, { categoryPageCount, categoryPath } from '@/components/CategoryView';
import { categoryDetails, getCategoryBySlug } from '@/data/videos';
import { NOINDEX, pageMetadata } from '@/lib/seo';

export const dynamicParams = false;

// Page 1 lives at /category/[slug]; this route covers page 2 onwards.
export function generateStaticParams() {
  return Object.keys(categoryDetails).flatMap((slug) =>
    Array.from({ length: categoryPageCount(slug) - 1 }, (_, i) => ({ slug, page: String(i + 2) }))
  );
}

export async function generateMetadata({ params }) {
  const { slug, page } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return pageMetadata({
    title: `${category.title} – Page ${page}`,
    description: category.description,
    path: categoryPath(slug, Number(page)),
    // Videos with notes are all on page 1; later pages only list noindex videos.
    robots: NOINDEX,
  });
}

export default async function CategoryPagedPage({ params }) {
  const { slug, page } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();
  return <CategoryView category={category} page={Number(page)} />;
}
