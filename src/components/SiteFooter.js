import Link from 'next/link';
import { categories } from '@/data/videos';

export default function SiteFooter() {
  return (
    <footer className="footer" style={{ marginTop: '24px' }}>
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <div className="footer-brand-title">🌈 Thetubekids.com</div>
            <p className="footer-brand-desc">
              Songs, stories and learning videos from well-known children’s channels on YouTube,
              with notes and activity ideas for parents. New uploads from those channels are added
              automatically, so please watch along with younger children.
            </p>
            <div className="footer-safe-badges">
              <div className="safe-badge">🎵 Songs &amp; Rhymes</div>
              <div className="safe-badge">💬 No Comments or Chat</div>
              <div className="safe-badge">🔓 No Sign-up</div>
              <div className="safe-badge">👨‍👩‍👧 Tips for Parents</div>
            </div>
          </div>

          <div>
            <div className="footer-col-title">📂 Categories</div>
            <ul className="footer-links">
              <li><Link href="/songs">🎤 Song Guides</Link></li>
              <li><Link href="/stories">📚 Story Time</Link></li>
              {categories.filter((c) => c.id !== 'all').map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}`}>{c.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-col-title">ℹ️ About</div>
            <ul className="footer-links">
              <li><Link href="/about">🏠 About Us</Link></li>
              <li><Link href="/safety">🛡️ Safety Policy</Link></li>
              <li><Link href="/contact">📧 Contact</Link></li>
              <li><Link href="/parent-guide">👨‍👩‍👧 Parent Guide</Link></li>
              <li><Link href="/privacy">🔒 Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <span className="footer-copy">
            © {new Date().getFullYear()} Thetubekids.com. Made with ❤️ for little ones everywhere.
          </span>
          <div className="footer-safe-label">
            <span>▶️</span>
            <span>Videos belong to their creators and play through YouTube</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
