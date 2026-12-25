'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { whatsappLink } from '@/lib/site';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { lp, stripLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

/** Closing call-to-action above the footer. Hidden on the contact page itself. */
export default function CtaBand({ lang }: { lang: Locale }) {
  const pathname = stripLocale(usePathname() ?? '/');
  if (pathname.startsWith('/kontak')) return null;
  const t = getDictionary(lang);

  return (
    <section className="cta-band" aria-labelledby="h-cta">
      <div className="cta-band__bg" aria-hidden="true">
        <Image src="/images/hero/gadang-dining.webp" alt="" fill sizes="100vw" />
      </div>
      <div className="container cta-band__inner">
        <div>
          <p className="eyebrow">{t.cta.eyebrow}</p>
          <h2 id="h-cta">{t.cta.title}</h2>
          <p className="cta-band__lead">{t.cta.lead}</p>
        </div>
        <div>
          <ul className="cta-band__topics">
            {t.cta.topics.map((x, i) => <li key={x}><b>0{i + 1}</b>{x}</li>)}
          </ul>
          <div className="cta-row">
            <Link className="button" href={lp(lang, '/kontak')}>{t.cta.contact}</Link>
            <a className="button button--ghost" href={whatsappLink(t.wa.hello)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> {t.cta.whatsapp}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
