'use client';
import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState('');

  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('Sending…');
    try {
      const res = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const data = await res.json();
      setStatus(res.ok ? 'Message sent. Thank you!' : data.error);
      if (res.ok) form.reset();
    } catch {
      setStatus('Could not send. Please try again.');
    }
  }

  return (
    <form onSubmit={send}>
      <input name="name" placeholder="Your name" required maxLength={100} />
      <input name="email" type="email" placeholder="Your email" required maxLength={200} />
      <textarea name="message" placeholder="Your message" rows={5} required maxLength={3000} />
      <input name="company" className="trap" tabIndex={-1} autoComplete="off" />
      <button type="submit" disabled={status === 'Sending…'}>Send message</button>
      <p role="status">{status}</p>
    </form>
  );
}
