import Link from 'next/link';

export default function SiteHeader({ children }) {
  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="logo-area">
          <img src="/logo-104.webp" alt="" className="logo-img" width="52" height="52" />
          <div className="logo-text">
            <span className="logo-title">🌈 Thetubekids.com</span>
            <span className="logo-subtitle">Videos for Kids &amp; Families</span>
          </div>
        </Link>
        {children || (
          <div className="header-actions">
            <Link href="/songs" className="back-home-btn">🎤 Songs</Link>
            <Link href="/stories" className="back-home-btn">📚 Stories</Link>
            <Link href="/" className="back-home-btn home-link">
              🏠 Back to Home
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
