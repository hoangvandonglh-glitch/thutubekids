import ContactForm from '@/components/ContactForm';
import InfoPage from '@/components/InfoPage';
import { CONTACT_EMAIL, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact Us: Questions & Video Reports',
  description:
    'Email Thetubekids.com to report a video, suggest a children’s channel or ask a question about the site.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <InfoPage
      badge="📬 We’d Love to Hear From You"
      badgeStyle={{ background: '#EDE9FE', color: '#5B21B6' }}
      title="Contact Thetubekids.com"
      intro="Write to us to report a video, suggest a channel, or ask anything about the site."
    >
      <div className="contact-grid">
        <div className="contact-info-col">
          <h2 className="info-section-heading">Get in Touch</h2>
          <div className="contact-item">
            <span className="contact-item-icon">📧</span>
            <div>
              <div className="contact-item-label">Email</div>
              <div className="contact-item-val" style={{ overflowWrap: 'anywhere' }}>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </div>
            </div>
          </div>

          <div className="faq-mini-box">
            <h3>💡 Good to Know</h3>
            <p><strong>How do I report a video?</strong><br />Choose &quot;Report a Video&quot; and include its title or link.</p>
            <p style={{ marginTop: '10px' }}><strong>Can I suggest a channel?</strong><br />Yes. Tell us its name and what age it suits.</p>
            <p style={{ marginTop: '10px' }}><strong>Are you the maker of these videos?</strong><br />No. They belong to the channels named on each page.</p>
          </div>
        </div>

        <div className="contact-form-col">
          <ContactForm email={CONTACT_EMAIL} />
        </div>
      </div>
    </InfoPage>
  );
}
