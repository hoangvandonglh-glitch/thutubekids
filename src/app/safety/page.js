import Link from 'next/link';
import InfoPage from '@/components/InfoPage';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Safety Policy: How Videos Are Chosen',
  description:
    'How videos get onto Thetubekids.com, which were added automatically, how ads are limited for children, and how to report a video.',
  path: '/safety',
});

const POINTS = [
  {
    icon: '📋',
    title: 'A Fixed List of Children’s Channels',
    text: 'New videos come only from a short list of established children’s channels on YouTube, which you can read on our About page. The site does not pull in search results, trending videos or uploads from unknown accounts.',
  },
  {
    icon: '🔄',
    title: 'Videos With and Without Notes',
    text: 'Videos with notes were chosen and described individually. Other videos were added automatically from the uploads of the channels on our list, and nobody watched them before they appeared. Their pages say that they have no notes yet. Automatic adding is now turned off.',
  },
  {
    icon: '🔒',
    title: 'No Comments, Chat or Accounts',
    text: 'There are no public comments, direct messages or user profiles on this site, so visitors cannot contact children through it.',
  },
  {
    icon: '📣',
    title: 'Limits on Advertising',
    text: 'The site may show Google ads. Every ad request is tagged as child-directed and personalised ads are switched off. YouTube may also show its own ads inside the player, which we do not control.',
  },
  {
    icon: '🎬',
    title: 'YouTube’s Privacy-Enhanced Player',
    text: 'Videos play through YouTube’s privacy-enhanced embed. When a video ends, YouTube may suggest others, normally from the same channel. A child can also leave this site by clicking the YouTube logo or a suggested video.',
  },
];

export default function SafetyPage() {
  return (
    <InfoPage
      badge="🛡️ Safety"
      badgeStyle={{ background: '#DCFCE7', color: '#166534' }}
      title="Our Safety Policy"
      intro="This page explains what we do to keep the site suitable for young children, and where a parent’s attention is still needed."
    >
      <div className="safety-points-list">
        {POINTS.map((point) => (
          <div key={point.title} className="safety-point-card">
            <div className="safety-point-icon">{point.icon}</div>
            <div className="safety-point-text">
              <h2>{point.title}</h2>
              <p>{point.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="info-callout">
        <div className="info-callout-icon">👨‍👩‍👧</div>
        <div className="info-callout-body">
          <h3>Please watch together</h3>
          <p>No website can promise that every video suits every child. Watch with younger children, or preview a video first, especially one without notes.</p>
          <Link href="/parent-guide" className="info-callout-btn">
            Read the Parent Guide →
          </Link>
        </div>
      </div>

      <div className="info-callout" style={{ borderLeftColor: '#10B981' }}>
        <div className="info-callout-icon">🚨</div>
        <div className="info-callout-body">
          <h3>Seen a video that should not be here?</h3>
          <p>Send us the title or the link and tell us what the problem is, and we will look at it.</p>
          <Link href="/contact" className="info-callout-btn" style={{ background: '#047857' }}>
            Report a Video →
          </Link>
        </div>
      </div>
    </InfoPage>
  );
}
