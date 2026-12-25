import Link from 'next/link';
import AdBanner from '@/components/AdBanner';
import Pagination from '@/components/Pagination';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import VideoCard from '@/components/VideoCard';
import { categories, getVideosByCategory, isIndexable, toCard } from '@/data/videos';
import { SITE_URL, breadcrumbSchema, stripEmoji } from '@/lib/seo';

const PAGE_SIZE = 28;

export function categoryPageCount(slug) {
  return Math.max(1, Math.ceil(getVideosByCategory(slug).length / PAGE_SIZE));
}

export function categoryPath(slug, page = 1) {
  return page === 1 ? `/category/${slug}` : `/category/${slug}/page/${page}`;
}

export default function CategoryView({ category, page = 1 }) {
  const videos = getVideosByCategory(category.id);
  const visible = videos.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const otherCategories = categories.filter((c) => c.id !== 'all' && c.id !== category.id);
  const url = `${SITE_URL}${categoryPath(category.id, page)}`;

  const schemas = [
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: category.label, path: categoryPath(category.id) },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: category.title,
      description: category.description,
      url,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: visible.filter(isIndexable).map((v, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: stripEmoji(v.title),
          url: `${SITE_URL}/video/${v.slug}`,
        })),
      },
    },
  ];

  return (
    <div className="main-content">
      {schemas.map((schema) => (
        <script
          key={schema['@type']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="bg-blob bg-blob-1" aria-hidden="true" />
      <div className="bg-blob bg-blob-2" aria-hidden="true" />

      <SiteHeader />

      <nav className="breadcrumb-nav" aria-label="Breadcrumb" data-no-auto-ads="all" style={{ maxWidth: '1400px', margin: '0 auto', padding: '12px 24px' }}>
        <div className="breadcrumb-inner">
          <Link href="/" className="breadcrumb-link">🏠 Home</Link>
          <span className="breadcrumb-sep">›</span>
          {page === 1 ? (
            <span className="breadcrumb-current">{category.label}</span>
          ) : (
            <>
              <Link href={categoryPath(category.id)} className="breadcrumb-link">{category.label}</Link>
              <span className="breadcrumb-sep">›</span>
              <span className="breadcrumb-current">Page {page}</span>
            </>
          )}
        </div>
      </nav>

      <section className="category-hero-section" data-no-auto-ads="all" style={{ maxWidth: '1400px', margin: '0 auto', padding: '16px 24px 28px' }}>
        <div style={{
          background: 'white',
          borderRadius: '24px',
          padding: '32px 28px',
          boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
          border: '2px solid rgba(255, 107, 107, 0.12)'
        }}>
          <h1 className="home-title">
            {category.seoHeading}
            {page > 1 && ` – Page ${page}`}
          </h1>

          {page === 1 && (
            <p className="home-intro" style={{ marginBottom: 0 }}>{category.introText}</p>
          )}

          <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid #F1F5F9' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#64748B', display: 'block', marginBottom: '10px' }}>
              EXPLORE OTHER CATEGORIES:
            </span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {otherCategories.map((other) => (
                <Link
                  key={other.id}
                  href={categoryPath(other.id)}
                  style={{
                    background: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    borderRadius: '50px',
                    padding: '6px 14px',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: '#334155',
                    textDecoration: 'none'
                  }}
                >
                  {other.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AdBanner format="top-leaderboard" />

      <section className="videos-section" style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px 40px' }}>
        <h2 className="section-title">
          <span>{category.label}</span>
          <span style={{ fontSize: '1rem', color: '#6B7280', fontWeight: 600 }}>
            &nbsp;({videos.length})
          </span>
        </h2>

        <div className="videos-grid">
          {visible.map((video, index) => (
            <VideoCard key={video.slug} video={toCard(video)} index={index} />
          ))}
        </div>

        <Pagination
          page={page}
          totalPages={categoryPageCount(category.id)}
          hrefFor={(n) => categoryPath(category.id, n)}
        />
      </section>

      <section style={{ maxWidth: '1400px', margin: '0 auto 40px', padding: '0 24px' }}>
        <div style={{
          background: 'linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%)',
          border: '2px dashed #FCD34D',
          borderRadius: '20px',
          padding: '24px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div>
            <h2 style={{ margin: '0 0 6px 0', fontFamily: 'var(--font-baloo), cursive', fontSize: '1.25rem', color: '#92400E' }}>
              👨‍👩‍👧 For Parents &amp; Teachers
            </h2>
            <p style={{ margin: 0, color: '#92400E', fontSize: '0.92rem' }}>
              See how videos get onto this site, or read our tips for balanced screen time.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <Link
              href="/parent-guide"
              style={{
                background: 'white',
                color: '#92400E',
                padding: '8px 18px',
                borderRadius: '50px',
                fontWeight: 700,
                fontSize: '0.88rem',
                textDecoration: 'none',
                boxShadow: '0 2px 6px rgba(0,0,0,0.06)'
              }}
            >
              📖 Parent Guide
            </Link>
            <Link
              href="/safety"
              style={{
                background: '#B45309',
                color: 'white',
                padding: '8px 18px',
                borderRadius: '50px',
                fontWeight: 700,
                fontSize: '0.88rem',
                textDecoration: 'none'
              }}
            >
              🛡️ Safety Policy
            </Link>
          </div>
        </div>
      </section>

      <AdBanner />
      <SiteFooter />
    </div>
  );
}
