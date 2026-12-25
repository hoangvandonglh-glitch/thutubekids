import Link from 'next/link';
import InfoPage from '@/components/InfoPage';
import { categories } from '@/data/videos';
import { NOINDEX } from '@/lib/seo';

export const metadata = {
  title: 'Page Not Found',
  robots: NOINDEX,
};

// Served with a 404 status. It deliberately does not redirect: visitors should
// see that the address is wrong, and search engines should not treat it as moved.
export default function NotFound() {
  return (
    <InfoPage
      badge="🔎 Error 404"
      title="We Could Not Find That Page"
      intro="The address may be mistyped, or the page was removed when the site was rebuilt. These are good places to carry on from."
    >
      <div className="pillars-grid">
        <Link href="/" className="pillar-item">
          <span className="pillar-icon">🏠</span>
          <h2 className="info-box-title">Home</h2>
          <p>Featured videos and search.</p>
        </Link>
        <Link href="/songs" className="pillar-item">
          <span className="pillar-icon">🎤</span>
          <h2 className="info-box-title">Song Guides</h2>
          <p>Where songs come from, with actions to try.</p>
        </Link>
        <Link href="/stories" className="pillar-item">
          <span className="pillar-icon">📚</span>
          <h2 className="info-box-title">Story Time</h2>
          <p>Short stories to read together.</p>
        </Link>
        {categories
          .filter((c) => c.id !== 'all')
          .map((c) => (
            <Link key={c.id} href={`/category/${c.id}`} className="pillar-item">
              <h2 className="info-box-title">{c.label}</h2>
              <p>Videos in this category.</p>
            </Link>
          ))}
      </div>
    </InfoPage>
  );
}
