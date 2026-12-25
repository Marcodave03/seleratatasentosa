'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { lp } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

/** not-found receives no params, so the language comes from the URL (/en/… is English). */
export default function NotFound() {
  const pathname = usePathname() ?? '/';
  const lang = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'id';
  const t = getDictionary(lang).notFound;
  return (
    <section className="section container not-found">
      <title>{t.title}</title>
      <meta name="robots" content="noindex" />
      <p className="eyebrow">404</p>
      <h1>{t.heading}</h1>
      <p>{t.text}</p>
      <div className="cta-row">
        <Link className="button" href={lp(lang, '/')}>{t.home}</Link>
        <Link className="button button--ghost" href={lp(lang, '/brand')}>{t.brands}</Link>
      </div>
    </section>
  );
}
