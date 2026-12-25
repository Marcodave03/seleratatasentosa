'use client';
import { useState } from 'react';
import { whatsappLink } from '@/lib/site';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

/** No backend needed: composes the message and opens WhatsApp (or email as fallback). */
export default function ContactForm({ topics, email, lang }: { topics: string[]; email: string; lang: Locale }) {
  const [sent, setSent] = useState(false);
  const t = getDictionary(lang);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = t.wa.form(String(f.get('name')), String(f.get('contact')), String(f.get('topic')), String(f.get('message')));
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer');
    setSent(true);
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label>{t.form.name}<input name="name" required autoComplete="name" /></label>
      <label>{t.form.contact}<input name="contact" required autoComplete="email" /></label>
      <label>{t.form.topic}
        <select name="topic" defaultValue={topics[0]}>{topics.map((x) => <option key={x}>{x}</option>)}</select>
      </label>
      <label>{t.form.message}<textarea name="message" rows={5} required /></label>
      <button type="submit" className="button"><WhatsAppIcon /> {t.form.submit}</button>
      <p className="contact-form__alt">{t.form.alt} <a href={`mailto:${email}`}>{email}</a>.</p>
      {sent && <p role="status" className="contact-form__sent">{t.form.sent}</p>}
    </form>
  );
}
