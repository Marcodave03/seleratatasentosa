import Image from 'next/image';
import Link from 'next/link';
import PageHead from '@/components/PageHead';
import { getCompany, getBrands, outletAddress } from '@/lib/data';
import { pageMetadata } from '@/lib/site';
import { lp, isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang).legalPage;
  const { legal } = getCompany(lang);
  return pageMetadata({ title: t.metaTitle, description: t.metaDescription(legal.nib, legal.kbli.join(' & ')), path: '/legalitas', lang });
}

export default async function LegalPage({ params }: Props) {
  const lang = (await params).lang as Locale;
  const d = getDictionary(lang);
  const t = d.legalPage;
  const company = getCompany(lang);
  const { legal } = company;
  const brands = getBrands(lang);
  const KBLI = t.kbli;
  return (
    <>
      <PageHead lang={lang} eyebrow={d.nav.about} title={t.title} lead={t.lead} crumbs={[{ name: d.nav.about, path: '/tentang' }, { name: t.crumb, path: '/legalitas' }]} />

      <section className="section container legal-hero">
        <figure className="legal-hero__seal">
          <Image src="/images/company/logo-sts-black.png" alt={t.logoAlt} width={320} height={320} />
          <figcaption>
            <strong>{company.name}</strong>
            <span>NIB {legal.nib}</span>
          </figcaption>
        </figure>
        <div className="legal-hero__copy">
          <p className="eyebrow">{t.entityEyebrow}</p>
          <h2>{t.entityTitle}</h2>
          <p className="lead">{legal.intro}</p>
        </div>
        <figure className="legal-hero__photo">
          <Image src="/images/hero/gadang-dining.webp" alt={t.photoAlt} fill sizes="(min-width: 1024px) 30vw, 100vw" />
        </figure>
      </section>

      <section className="section section--ruled" aria-labelledby="h-identity">
        <div className="container">
          <p className="eyebrow">{t.identityEyebrow}</p>
          <h2 id="h-identity">{t.identityTitle}</h2>
          <ol className="legal-grid">
            {legal.items.map((i, n) => (
              <li key={i.label}>
                <span className="legal-grid__index">{String(n + 1).padStart(2, '0')}</span>
                <p className="legal-grid__label">{i.label}</p>
                <p className="legal-grid__value">{i.value}</p>
                <p className="legal-grid__note">{i.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section container split legal-kbli" aria-labelledby="h-kbli">
        <div>
          <p className="eyebrow">{t.kbliEyebrow}</p>
          <h2 id="h-kbli">{t.kbliTitle}</h2>
          <p className="lead">{t.kbliLead}</p>
        </div>
        <ul className="legal-kbli__list">
          {legal.kbli.map((code) => (
            <li key={code}>
              <span className="legal-kbli__code">{code}</span>
              <div>
                <h3>{KBLI[code]?.title ?? 'KBLI'}</h3>
                {KBLI[code] && <p>{KBLI[code].text}</p>}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--ruled" aria-labelledby="h-units">
        <div className="container">
          <p className="eyebrow">{t.unitsEyebrow}</p>
          <h2 id="h-units">{t.unitsTitle}</h2>
          <ul className="legal-units">
            {brands.map((b) => (
              <li key={b.slug}>
                <Link href={lp(lang, `/brand/${b.slug}`)}>
                  <div className="legal-units__photo">
                    <Image src={b.heroImage} alt={b.name} fill sizes="(min-width: 1024px) 45vw, 100vw" />
                  </div>
                  <p className="eyebrow">{b.category}</p>
                  <h3>{b.name}</h3>
                  {b.outlets.map((o) => <p key={o.name} className="legal-units__outlet"><strong>{o.name}</strong><br />{outletAddress(o)}</p>)}
                  <span className="cta-link">{t.viewUnit} <span aria-hidden="true">→</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section container legal-verify">
        <div>
          <p className="eyebrow">{t.verifyEyebrow}</p>
          <h2>{t.verifyTitle}</h2>
          <p>{t.verifyText}</p>
        </div>
        <div className="cta-row">
          <Link className="button" href={lp(lang, '/kontak')}>{d.nav.contact}</Link>
          <Link className="button button--ghost" href={lp(lang, '/tentang#profil')}>{t.profile}</Link>
        </div>
      </section>
    </>
  );
}
