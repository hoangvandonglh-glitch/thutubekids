import Link from 'next/link';
import InfoPage from '@/components/InfoPage';
import { MONITORED_CHANNELS } from '@/data/channels';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About Us: How This Kids Video Site Works',
  description:
    'Thetubekids.com collects songs, stories and learning videos from children’s channels on YouTube and adds notes and activity ideas for parents.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <InfoPage
      badge="🌟 Welcome to thetubekids.com"
      title="Where Learning Meets Fun"
      intro="Thetubekids.com gathers songs, stories and learning videos for young children in one simple place, with ideas for what to do together once the video ends."
    >
      <div className="info-grid-2">
        <div className="info-box-highlight">
          <div className="info-box-icon">🎯</div>
          <h2 className="info-box-title">Our Mission</h2>
          <p className="info-box-desc">
            A good song or story can start a conversation, a game or a dance. We want to make those videos easy to find, and to give parents and teachers a next step away from the screen.
          </p>
        </div>

        <div className="info-box-highlight">
          <div className="info-box-icon">🧩</div>
          <h2 className="info-box-title">What Makes the Site Different</h2>
          <p className="info-box-desc">
            There are no comments, no chat and no accounts. Videos sit on plain pages grouped by topic, and nothing starts playing until someone presses play.
          </p>
        </div>
      </div>

      <div className="info-content-block">
        <h2 className="info-section-heading">🎬 Where the Videos Come From</h2>
        <div className="pillars-grid">
          <div className="pillar-item">
            <span className="pillar-icon">✍️</span>
            <h3>Videos With Notes</h3>
            <p>For these videos we wrote a description, what children can learn from them and an activity for parents. They are listed first in every category.</p>
          </div>

          <div className="pillar-item">
            <span className="pillar-icon">🔄</span>
            <h3>Videos Without Notes</h3>
            <p>Other videos were added from the uploads of a fixed list of children’s channels, and nobody watched them in advance. Their pages say so. New uploads are no longer added automatically.</p>
          </div>

          <div className="pillar-item">
            <span className="pillar-icon">▶️</span>
            <h3>Played by YouTube</h3>
            <p>All videos belong to their creators and play in YouTube’s embedded player. We do not host or edit them.</p>
          </div>

          <div className="pillar-item">
            <span className="pillar-icon">📣</span>
            <h3>Paid for by Ads</h3>
            <p>The site may show Google ads. We ask Google to treat every ad request as child-directed and to leave out personalised ads. See our <Link href="/privacy">Privacy Policy</Link>.</p>
          </div>
        </div>
      </div>

      <div className="info-content-block">
        <h2 className="info-section-heading">📺 Channels We Follow</h2>
        <p className="info-box-desc">{MONITORED_CHANNELS.map((c) => c.name).join(' • ')}</p>
      </div>

      <div className="info-callout">
        <div className="info-callout-icon">💌</div>
        <div className="info-callout-body">
          <h3>Have a suggestion or a favorite creator?</h3>
          <p>Tell us which channel or video your children enjoy, or let us know about something that should not be here.</p>
          <Link href="/contact" className="info-callout-btn">
            Contact Us →
          </Link>
        </div>
      </div>
    </InfoPage>
  );
}
