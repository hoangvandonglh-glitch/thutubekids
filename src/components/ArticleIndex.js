import Link from 'next/link';
import InfoPage from '@/components/InfoPage';
import { SECTIONS, articlePath, getArticles } from '@/data/articles';

export default function ArticleIndex({ section }) {
  const { label, title, description } = SECTIONS[section];
  return (
    <InfoPage badge={label} title={title} intro={description}>
      <ul className="prose-index">
        {getArticles(section).map((article) => (
          <li key={article.slug}>
            <Link href={articlePath(article)} prefetch={false}>
              <span className="prose-index-title">{article.h1}</span>
              <span className="prose-index-desc">{article.description}</span>
              <span className="prose-index-age">Age {article.ageRange}</span>
            </Link>
          </li>
        ))}
      </ul>
    </InfoPage>
  );
}
