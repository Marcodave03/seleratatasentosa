import Link from 'next/link';
import Image from 'next/image';
import CtaBand from '@/components/CtaBand';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { getCompany, getBrands } from '@/lib/data';
import { aboutNav } from '@/lib/nav';
import { whatsappLink } from '@/lib/site';
import { lp, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

export default function SiteFooter({ lang }: { lang: Locale }) {
  const year = new Date().getFullYear();
  const company = getCompany(lang);
  const brands = getBrands(lang);
  const t = getDictionary(lang);
  const { contact } = company;
  return (
    <>
      <CtaBand lang={lang} />
      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__top">
            <div className="site-footer__brand">
              <Link href={lp(lang, '/')} className="site-footer__logo" aria-label={`${company.name} — ${t.header.homeSuffix}`}>
                <Image src="/images/company/logo-sts-simple-white.png" alt="" width={64} height={64} />
                <span>PT Selera<br />Tata Sentosa</span>
              </Link>
              <p>{t.footer.about(brands.map((b) => b.name).join(t.footer.and))}</p>
              <a className="button button--ghost site-footer__wa" href={whatsappLink(t.wa.hello)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> {t.cta.whatsapp}
              </a>
            </div>
            <nav aria-label={t.nav.about}>
              <h3>{t.nav.about}</h3>
              <ul>{aboutNav(lang).map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
            </nav>
            <nav aria-label={t.nav.brands}>
              <h3>{t.nav.brands}</h3>
              <ul>
                {brands.map((b) => <li key={b.slug}><Link href={lp(lang, `/brand/${b.slug}`)}>{b.name}</Link></li>)}
                <li><Link href={lp(lang, '/kontak')}>{t.nav.contact}</Link></li>
              </ul>
            </nav>
            <div>
              <h3>{t.footer.headOffice}</h3>
              <address>
                <p>{contact.address.full}</p>
              </address>
              <h3>{t.footer.operationalOffice}</h3>
              <address>
                <p>{contact.operationalAddress.full}</p>
                <p><a href={`tel:+${contact.phoneIntl}`}>{contact.phone}</a></p>
                <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
              </address>
            </div>
          </div>

          <div className="site-footer__bottom">
            <small>© {year} {company.name}. {t.footer.rights}</small>
            <small>NIB {company.legal.nib}</small>
            <a href="#main">{t.footer.top} ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
