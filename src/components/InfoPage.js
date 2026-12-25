import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';

// Shared frame for the text pages: about, safety, parent guide, privacy, contact.
export default function InfoPage({ badge, badgeStyle, title, intro, children }) {
  return (
    <div className="info-page">
      <div className="bg-blob bg-blob-1" aria-hidden="true" />
      <div className="bg-blob bg-blob-2" aria-hidden="true" />

      <SiteHeader />

      <main className="info-container">
        <div className="info-card">
          <div className="info-hero">
            <span className="info-hero-badge" style={badgeStyle}>{badge}</span>
            <h1 className="info-title">{title}</h1>
            <p className="info-subtitle">{intro}</p>
          </div>
          {children}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
