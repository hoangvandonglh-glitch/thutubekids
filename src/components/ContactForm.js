'use client';

import { useState } from 'react';

// Opens the visitor's own email app with the message filled in. Nothing is sent
// to or stored on this site, and the text says so.
export default function ContactForm({ email }) {
  const [opened, setOpened] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = `[Thetubekids] ${data.get('subject')}`;
    const body = `${data.get('message')}\n\n${data.get('name')}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <div className="form-group">
        <label htmlFor="name" className="form-label">Your Name</label>
        <input id="name" name="name" type="text" required autoComplete="name" className="form-input" />
      </div>

      <div className="form-group">
        <label htmlFor="subject" className="form-label">Reason for Contact</label>
        <select id="subject" name="subject" className="form-select">
          <option>General Question</option>
          <option>Suggest a Video or Channel</option>
          <option>Report a Video</option>
          <option>Creator or Copyright Request</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="message" className="form-label">Message</label>
        <textarea id="message" name="message" rows={5} required className="form-textarea" />
      </div>

      <button type="submit" className="form-submit-btn">
        Open in My Email App 📧
      </button>

      <p role="status" style={{ marginTop: '12px', fontSize: '0.9rem', color: '#4B5563' }}>
        {opened
          ? `Your email app should now be open. Press send there to finish. If nothing opened, write to ${email}.`
          : 'This opens your own email app with the message ready to send.'}
      </p>
    </form>
  );
}
