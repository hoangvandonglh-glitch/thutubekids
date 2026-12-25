import InfoPage from '@/components/InfoPage';
import { CONTACT_EMAIL, SITE_URL, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Privacy Policy: Cookies, Ads and Analytics',
  description:
    'What Thetubekids.com collects and what it does not: no accounts, Google Analytics for page statistics, child-directed Google ads and YouTube’s player.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <InfoPage
      badge="🔒 Privacy"
      badgeStyle={{ background: '#FEE2E2', color: '#991B1B' }}
      title="Privacy Policy"
      intro="Last updated: December 25, 2026. This page describes what happens to data when you or your child visit Thetubekids.com."
    >
      <div className="privacy-body">
        <section className="privacy-section">
          <h2>1. Information We Ask For</h2>
          <p>
            None. There are no accounts, comments, quizzes or forms that send us data. We do not ask children for their name, address, phone number, school, photo or any other personal information.
          </p>
          <p>
            If you write to us by email, we receive your email address and whatever you include, and we use it only to answer you. Children should ask a parent to write for them.
          </p>
        </section>

        <section className="privacy-section">
          <h2>2. Page Statistics (Google Analytics)</h2>
          <p>
            We use Google Analytics to see how many people visit, which pages they open and which countries and device types they use. Google Analytics sets cookies to tell one browser from another. We have turned off Google signals and ad personalisation for this data. You can block it with <a href="https://tools.google.com/dlpage/gaoptout" rel="nofollow noopener" target="_blank">Google’s opt-out add-on</a>.
          </p>
        </section>

        <section className="privacy-section">
          <h2>3. Advertising (Google AdSense)</h2>
          <p>
            Pages load Google AdSense and may show ads. Because this site is made for children, we tag ad requests as child-directed and ask for non-personalised ads only. Google may still use cookies or similar identifiers for purposes such as limiting how often an ad appears, measuring ads and preventing fraud. Read <a href="https://policies.google.com/technologies/partner-sites" rel="nofollow noopener" target="_blank">how Google uses information from sites that use its services</a>.
          </p>
        </section>

        <section className="privacy-section">
          <h2>4. Videos (YouTube)</h2>
          <p>
            Videos play in YouTube’s privacy-enhanced player (youtube-nocookie.com), and thumbnails load from YouTube’s servers. YouTube receives technical data such as the IP address and browser type, and may store data on the device once a video is played. <a href="https://policies.google.com/privacy" rel="nofollow noopener" target="_blank">Google’s Privacy Policy</a> applies to the player.
          </p>
        </section>

        <section className="privacy-section">
          <h2>5. Server Logs</h2>
          <p>
            Our hosting provider, Vercel, processes technical data such as IP address, browser type and requested page in order to deliver the site and protect it from abuse.
          </p>
        </section>

        <section className="privacy-section">
          <h2>6. Children’s Privacy</h2>
          <p>
            We do not knowingly collect personal information that a child types in, because nothing typed on this site is sent to us. If you believe a child has sent us personal information by email, write to us and we will delete it.
          </p>
        </section>

        <section className="privacy-section">
          <h2>7. Contact</h2>
          <p>Questions about this policy, or a request to delete an email you sent us:</p>
          <div className="contact-box-mini">
            <strong>Email:</strong> <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><br />
            <strong>Website:</strong> {SITE_URL}
          </div>
        </section>
      </div>
    </InfoPage>
  );
}
