import Link from 'next/link';
import AdBanner from '@/components/AdBanner';
import HomeBrowser from '@/components/HomeBrowser';
import SiteFooter from '@/components/SiteFooter';
import VideoCard from '@/components/VideoCard';
import { categories, getAllVideos, getIndexableVideos, toCard } from '@/data/videos';

const ITEMS_PER_PAGE = 28;
const PICKS = 12;

// Rebuild once a day so the two rotating featured videos change.
export const revalidate = 86400;

export const metadata = {
  alternates: { canonical: '/' },
};

// Large tile: the newest video. Small tiles: two others that change every day.
function pickFeatured(videos) {
  const [main, ...rest] = videos;
  const day = Math.floor(Date.now() / 86400000);
  const first = day % rest.length;
  const second = (first + 7) % rest.length;
  return { main, sides: [rest[first], rest[second]] };
}

// A few videos with notes from every category, taking turns between categories.
function pickWithNotes() {
  const byCategory = categories
    .map((c) => getIndexableVideos().filter((v) => v.category === c.id))
    .filter((list) => list.length > 0);
  const picks = [];
  for (let i = 0; picks.length < PICKS && byCategory.some((list) => list[i]); i++) {
    for (const list of byCategory) {
      if (list[i] && picks.length < PICKS) picks.push(list[i]);
    }
  }
  return picks;
}

function FeaturedTile({ video, large = false }) {
  return (
    <Link
      className={large ? 'featured-main' : 'featured-side'}
      href={`/video/${video.slug}`}
      aria-label={`Watch ${video.title}`}
    >
      <img
        src={video.thumbnail}
        alt={video.title}
        className="featured-thumb"
        width="480"
        height="360"
        fetchPriority={large ? 'high' : undefined}
      />
      <div className="featured-overlay">
        <div className="featured-badge">{large ? '🔥 Latest Video' : video.badge || '⭐ Featured'}</div>
        <h3 className="featured-title" style={large ? undefined : { fontSize: '0.95rem' }}>{video.title}</h3>
        <div className="featured-meta" style={large ? undefined : { fontSize: '0.72rem' }}>
          <span>📺 {video.channel}</span>
          {video.duration && <span>⏱️ {video.duration}</span>}
        </div>
      </div>
      <div
        className="play-btn-big"
        style={large ? undefined : { width: '50px', height: '50px', fontSize: '1.3rem' }}
        aria-hidden="true"
      >
        ▶️
      </div>
    </Link>
  );
}

export default function HomePage() {
  const videos = getAllVideos();
  const { main, sides } = pickFeatured(videos);

  return (
    <div className="main-content">
      <div className="bg-blob bg-blob-1" aria-hidden="true" />
      <div className="bg-blob bg-blob-2" aria-hidden="true" />
      <div className="bg-blob bg-blob-3" aria-hidden="true" />

      <HomeBrowser firstPage={videos.slice(0, ITEMS_PER_PAGE).map(toCard)} total={videos.length}>
        <section className="categories-section" data-no-auto-ads="all">
          <h1 className="home-title">Kids Songs, Nursery Rhymes &amp; Learning Videos</h1>
          <p className="home-intro">
            Sing, dance and learn with videos from Super Simple Songs, CoComelon, Pinkfong and other
            children’s channels. Many come with notes on what children can learn and an activity to
            try together afterwards.
          </p>
          <h2 className="section-title">🎯 Browse by Category</h2>
          <nav className="categories-scroll" aria-label="Video categories">
            {categories.filter((c) => c.id !== 'all').map((c) => (
              <Link key={c.id} href={`/category/${c.id}`} className="category-btn">
                {c.label}
              </Link>
            ))}
          </nav>
        </section>

        <section className="featured-section" data-no-auto-ads="all">
          <h2 className="section-title">🔥 Featured Videos</h2>
          <div className="featured-grid">
            <FeaturedTile video={main} large />
            {sides.map((v) => <FeaturedTile key={v.slug} video={v} />)}
          </div>
        </section>

        <section className="videos-section">
          <h2 className="section-title">💡 With Notes &amp; Activities for Parents</h2>
          <div className="videos-grid">
            {pickWithNotes().map((v, i) => <VideoCard key={v.slug} video={toCard(v)} index={i} />)}
          </div>
        </section>
      </HomeBrowser>

      <AdBanner />
      <SiteFooter />
    </div>
  );
}
