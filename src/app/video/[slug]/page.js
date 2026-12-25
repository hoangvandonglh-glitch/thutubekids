import { notFound } from 'next/navigation';
import Link from 'next/link';
import AdBanner from '@/components/AdBanner';
import Markdown from '@/components/Markdown';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';
import { getAllVideos, getCategoryBySlug, getRelatedVideos, getVideoBySlug, isIndexable } from '@/data/videos';
import { NOINDEX, SITE_NAME, SITE_URL, breadcrumbSchema, isoDuration, videoDescription, videoTitle } from '@/lib/seo';

// Every video is known at build time, so an unknown slug gets the static 404 page.
export const dynamicParams = false;

// Pre-generate all video pages at build time using slug
export function generateStaticParams() {
  return getAllVideos().map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }) {
  const video = getVideoBySlug((await params).slug);
  if (!video) return { title: 'Video Not Found', robots: NOINDEX };

  const title = videoTitle(video);
  const description = videoDescription(video);
  const path = `/video/${video.slug}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    ...(isIndexable(video) ? {} : { robots: NOINDEX }),
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: 'video.other',
      locale: 'en_US',
      images: [{ url: video.thumbnail, width: 480, height: 360, alt: video.title }],
      videos: [
        {
          url: `https://www.youtube.com/embed/${video.youtubeId}`,
          width: 1280,
          height: 720,
          type: 'text/html',
        },
      ],
    },
    twitter: { card: 'summary_large_image', title, description, images: [video.thumbnail] },
  };
}

// Search engines require a real upload date, so there is no schema without one.
function videoSchema(video) {
  if (!video.uploadDate) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description: video.description,
    thumbnailUrl: [video.thumbnail],
    uploadDate: video.uploadDate,
    ...(video.seconds ? { duration: isoDuration(video.seconds) } : {}),
    embedUrl: `https://www.youtube.com/embed/${video.youtubeId}`,
    url: `${SITE_URL}/video/${video.slug}`,
    author: { '@type': 'Organization', name: video.channel },
    inLanguage: video.language,
    isFamilyFriendly: true,
  };
}

export default async function VideoPage({ params }) {
  const video = getVideoBySlug((await params).slug);
  if (!video) notFound();

  const category = getCategoryBySlug(video.category);
  const categoryPath = `/category/${video.category}`;
  const related = getRelatedVideos(video);
  const titleLang = video.language === 'en' ? undefined : video.language;

  const schemas = [
    videoSchema(video),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: category.label, path: categoryPath },
      { name: video.title, path: `/video/${video.slug}` },
    ]),
  ].filter(Boolean);

  return (
    <div className="video-page">
      {schemas.map((schema) => (
        <script
          key={schema['@type']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* Background blobs */}
      <div className="bg-blob bg-blob-1" aria-hidden="true" />
      <div className="bg-blob bg-blob-2" aria-hidden="true" />

      <SiteHeader />

      {/* Breadcrumb Navigation */}
      <nav className="breadcrumb-nav" aria-label="Breadcrumb" data-no-auto-ads="all">
        <div className="breadcrumb-inner">
          <Link href="/" className="breadcrumb-link">🏠 Home</Link>
          <span className="breadcrumb-sep">›</span>
          <Link href={categoryPath} className="breadcrumb-link">{category.label}</Link>
          <span className="breadcrumb-sep">›</span>
          <span className="breadcrumb-current" lang={titleLang}>{video.title}</span>
        </div>
      </nav>

      <div className="video-page-top-ad" data-no-auto-ads="all">
        <AdBanner format="top-leaderboard" />
      </div>

      {/* Main Content Area: 2 Columns */}
      <main className="video-page-main">
        <article className="video-page-left">
          {/* Video Player: the no-cookie domain sets no cookies until playback starts */}
          <div className="video-player-wrap" data-no-auto-ads="all">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0&playsinline=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="video-player-iframe"
            />
          </div>

          <AdBanner format="under-player" />

          {/* Video Article Details */}
          <div className="video-details">
            {video.badge && (
              <div className="video-header-top" data-no-auto-ads="all">
                <span className="video-page-badge">{video.badge}</span>
              </div>
            )}

            <h1 className="video-page-title" lang={titleLang} data-no-auto-ads="all">{video.title}</h1>

            {/* Metadata Bar */}
            <div className="video-page-meta" data-no-auto-ads="all">
              <div className="video-page-channel">
                <span className="channel-icon">📺</span>
                <span className="channel-name">{video.channel}</span>
              </div>
              <div className="video-page-stats">
                {video.duration && <span className="stat-chip stat-duration">⏱️ {video.duration}</span>}
                {video.ageRange && <span className="stat-chip stat-age">👶 Age {video.ageRange}</span>}
                {video.language === 'es' && <span className="stat-chip stat-safe">🗣️ In Spanish</span>}
              </div>
            </div>

            <div className="video-page-divider" data-no-auto-ads="all" />

            {/* 1. Description */}
            <section className="video-article-section">
              <h2 className="section-title">
                <span>📝</span> About this Video
              </h2>
              <div className="article-body">
                <p className="article-paragraph">{video.description}</p>
                {!video.hasNotes && (
                  <p className="article-paragraph">
                    It was added automatically from the channel’s uploads and we have not written
                    notes for it yet. Please watch it with your child first, and{' '}
                    <Link href="/contact">tell us</Link> if something in it does not belong here.
                  </p>
                )}
              </div>
            </section>

            {/* 2. What kids can learn */}
            {video.learningPoints.length > 0 && (
              <section className="video-article-section learning-section">
                <h2 className="section-title">
                  <span>🧠</span> What Kids Can Learn
                </h2>
                <ul className="learning-list">
                  {video.learningPoints.map((point) => (
                    <li key={point} className="learning-item">
                      <span className="learning-check">✅</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 3. Sing Along / Lyrics / Story Overview */}
            {video.lyrics && (
              <section className="video-article-section lyrics-section">
                <div className="lyrics-box">
                  <div className="lyrics-header">
                    <h2 className="section-title" style={{ margin: 0 }}>
                      <span>🎶</span> Sing Along &amp; Lyrics
                    </h2>
                    <span className="lyrics-tag">🎵 Practice &amp; Sing</span>
                  </div>
                  <pre className="lyrics-content">{video.lyrics}</pre>
                </div>
              </section>
            )}

            {video.article && (
              <section className="video-article-section">
                <Markdown source={video.article} />
              </section>
            )}

            <AdBanner format="in-article" />

            {/* 4. Parent Corner / Guide */}
            {video.parentTips && (
              <section className="video-article-section parent-tips-section">
                <div className="parent-tips-box">
                  <div className="parent-tips-header">
                    <span className="parent-icon">👨‍👩‍👧</span>
                    <h2 className="parent-tips-title">Parent Corner &amp; Activities</h2>
                  </div>
                  <p className="parent-tips-text">{video.parentTips}</p>
                  <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px dashed #FCD34D', fontSize: '0.85rem', color: '#92400E' }}>
                    💡 More ideas are in our <Link href="/parent-guide" style={{ fontWeight: 700, color: '#B45309' }}>Parent Guide</Link>. How videos get onto this site is in our <Link href="/safety" style={{ fontWeight: 700, color: '#B45309' }}>Safety Policy</Link>.
                  </div>
                </div>
              </section>
            )}

            {/* 5. Category & Tags */}
            <div className="video-footer-meta">
              <div className="video-page-category-box">
                <span className="cat-label">📂 Category:</span>
                <Link href={categoryPath} className="cat-chip">
                  {category.label}
                </Link>
              </div>

              {video.tags && (
                <div className="video-tags-wrap">
                  <span className="tags-label">🏷️ Topics:</span>
                  <div className="tags-list">
                    {video.tags.map((tag) => (
                      <span key={tag} className="video-tag">#{tag}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="video-page-sidebar">
          <div className="sidebar-header-box">
            <h2 className="sidebar-title">🎬 More Like This</h2>
            <span className="sidebar-count">{related.length} videos</span>
          </div>

          <AdBanner format="sidebar" />

          <div className="sidebar-list">
            {related.map((v) => (
              <Link
                key={v.slug}
                href={`/video/${v.slug}`}
                prefetch={false}
                className="sidebar-card"
                aria-label={`Watch ${v.title}`}
              >
                <div className="sidebar-thumb-wrap">
                  <img
                    src={v.thumbnail}
                    alt={v.title}
                    className="sidebar-thumb"
                    width="480"
                    height="360"
                    loading="lazy"
                  />
                  {v.duration && <span className="sidebar-duration">{v.duration}</span>}
                </div>
                <div className="sidebar-info">
                  <div className="sidebar-video-title">{v.title}</div>
                  <div className="sidebar-channel">📺 {v.channel}</div>
                  {v.ageRange && (
                    <div className="sidebar-meta-sub">
                      <span className="sidebar-age">👶 {v.ageRange}</span>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>

          <div className="sidebar-cta-box">
            <div className="sidebar-cta-icon">🌈</div>
            <h3 className="sidebar-cta-title">Looking for more?</h3>
            <p className="sidebar-cta-desc">See every video in {category.label}.</p>
            <Link href={categoryPath} className="sidebar-cta-btn">
              Explore {category.label}
            </Link>
          </div>
        </aside>
      </main>

      <AdBanner />
      <SiteFooter />
    </div>
  );
}
