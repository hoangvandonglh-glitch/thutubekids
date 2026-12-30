import Link from 'next/link';
import AdBanner from '@/components/AdBanner';
import Markdown from '@/components/Markdown';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { SECTIONS, articlePath, getArticles } from '@/data/articles';
import { getVideoBySlug } from '@/data/videos';
import youtubeMeta from '@/data/youtube-meta.json';
import { SITE_NAME, SITE_URL, breadcrumbSchema, isoDuration, pageMetadata } from '@/lib/seo';

const thumbnail = (id) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

export function articleMetadata(article) {
  const path = articlePath(article);
  const base = pageMetadata({ title: article.title, description: article.description, path });
  const id = article.videos[0]?.id;
  const image = id ? { url: thumbnail(id), width: 480, height: 360, alt: article.h1 } : null;
  return {
    ...base,
    openGraph: { ...base.openGraph, type: 'article', ...(image ? { images: [image] } : {}) },
    twitter: { ...base.twitter, ...(image ? { images: [image.url] } : {}) },
  };
}

// Related links are either another article or a video page.
function resolveLink(href) {
  const video = href.match(/^\/video\/(.+)$/);
  if (video) {
    const found = getVideoBySlug(video[1]);
    return found && { href, title: found.title };
  }
  const found = getArticles().find((a) => articlePath(a) === href);
  return found && { href, title: found.h1 };
}

function schemas(article) {
  const path = articlePath(article);
  const section = SECTIONS[article.section];
  const videoObjects = article.videos
    .filter((v) => youtubeMeta[v.id])
    .map((v) => ({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: v.label,
      description: article.description,
      thumbnailUrl: [thumbnail(v.id)],
      uploadDate: youtubeMeta[v.id].uploadDate,
      ...(youtubeMeta[v.id].seconds ? { duration: isoDuration(youtubeMeta[v.id].seconds) } : {}),
      embedUrl: `https://www.youtube.com/embed/${v.id}`,
    }));
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.h1,
      description: article.description,
      dateModified: article.updated,
      image: article.videos[0] ? thumbnail(article.videos[0].id) : `${SITE_URL}/og-image.jpg`,
      mainEntityOfPage: `${SITE_URL}${path}`,
      author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
      publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
      isFamilyFriendly: true,
      inLanguage: 'en',
    },
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: section.label, path: `/${article.section}` },
      { name: article.h1, path },
    ]),
    ...videoObjects,
  ];
}

export default function ArticleView({ article }) {
  const section = SECTIONS[article.section];
  const [quickAnswer, ...rest] = article.body.split('\n\n');
  const related = article.related.map(resolveLink).filter(Boolean);
  const updated = new Date(`${article.updated}T00:00:00Z`).toLocaleDateString('en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  });

  return (
    <div className="info-page">
      {schemas(article).map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <div className="bg-blob bg-blob-1" aria-hidden="true" />
      <div className="bg-blob bg-blob-2" aria-hidden="true" />

      <SiteHeader />

      <nav className="breadcrumb-nav" aria-label="Breadcrumb" data-no-auto-ads="all">
        <div className="breadcrumb-inner">
          <Link href="/" className="breadcrumb-link">🏠 Home</Link>
          <span className="breadcrumb-sep">›</span>
          <Link href={`/${article.section}`} className="breadcrumb-link">{section.label}</Link>
          <span className="breadcrumb-sep">›</span>
          <span className="breadcrumb-current">{article.h1}</span>
        </div>
      </nav>

      <main className="info-container">
        <article className="info-card">
          <h1 className="info-title" data-no-auto-ads="all">{article.h1}</h1>
          <p className="prose-meta" data-no-auto-ads="all">
            By {SITE_NAME} · Updated {updated} · Age {article.ageRange}
          </p>
          <div className="prose-answer" data-no-auto-ads="all">
            <Markdown source={quickAnswer} />
          </div>

          {article.videos.map((video) => (
            <figure key={video.id} className="prose-video">
              <div className="video-player-wrap" data-no-auto-ads="all">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0&playsinline=1`}
                  title={video.label}
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="video-player-iframe"
                />
              </div>
              <figcaption>{video.label}</figcaption>
            </figure>
          ))}

          <AdBanner format="in-article" />

          <Markdown source={rest.join('\n\n')} />

          {related.length > 0 && (
            <section className="prose-related">
              <h2 className="info-section-heading">Read or watch next</h2>
              <ul>
                {related.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} prefetch={false}>{item.title}</Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}
