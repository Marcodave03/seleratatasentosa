import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHead from '@/components/PageHead';
import JsonLd from '@/components/JsonLd';
import { brands, getBrand, getBrandMenus, featuredItems, outletAddress } from '@/lib/data';
import { brandLd } from '@/lib/jsonld';
import { pageMetadata, whatsappLink, formatRupiah } from '@/lib/site';
import { lp, isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

export const dynamicParams = false;
export const generateStaticParams = () => brands.map((b) => ({ slug: b.slug }));

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const b = getBrand(slug, lang);
  if (!b) return {};
  return pageMetadata({
    title: `${b.name} — ${b.tagline}`,
    description: `${b.summary} ${b.outlets.map((o) => o.name).join(', ')}.`,
    path: `/brand/${b.slug}`,
    lang,
    keywords: [b.name, ...b.cuisine, ...b.highlights.slice(0, 3)],
  });
}

export default async function BrandPage({ params }: Props) {
  const { lang: l, slug } = await params;
  const lang = l as Locale;
  const b = getBrand(slug, lang);
  if (!b) notFound();
  const t = getDictionary(lang);
  const menus = getBrandMenus(b.slug, lang);
  const itemCount = menus.reduce((n, m) => n + m.stats.items, 0);
  const featured = featuredItems(b.slug, 8, lang);
  const menuHref = lp(lang, `/brand/${b.slug}/menu`);

  return (
    <>
      <JsonLd data={brandLd(b, lang)} />
      <PageHead lang={lang} eyebrow={b.category} title={b.name} lead={b.tagline} crumbs={[{ name: t.nav.brands, path: '/brand' }, { name: b.name, path: `/brand/${b.slug}` }]} />

      <section className="section container split">
        <figure className="split__media media-frame">
          <Image src={b.heroImage} alt={`${b.name} — ${b.tagline}`} fill sizes="(min-width: 1024px) 50vw, 100vw" priority />
        </figure>
        <div className="prose">
          <p className="lead">{b.summary}</p>
          {b.story.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          <div className="cta-row">
            <Link className="button" href={menuHref}>{t.brand.viewMenu(itemCount)}</Link>
            <a className="button button--ghost" href={whatsappLink(t.wa.brand(b.name))} target="_blank" rel="noopener noreferrer">{t.brand.reserve}</a>
          </div>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="section container" aria-labelledby="h-featured">
          <p className="eyebrow">{b.slug === 'tianlala' ? t.brand.favEyebrowTianlala : t.brand.favEyebrow}</p>
          <h2 id="h-featured">{t.brand.favTitle(b.name)}</h2>
          <ul className="feature-grid">
            {featured.map((i) => (
              <li key={i.id}>
                <Link href={menuHref}>
                  <div className="feature-grid__photo">
                    <Image src={i.image!} alt={i.name} fill sizes="(min-width: 1024px) 22vw, 45vw" />
                    <span className="feature-grid__overlay" aria-hidden="true">
                      {i.price != null && <span className="feature-grid__price">{formatRupiah(i.price)}</span>}
                      <span className="feature-grid__cta">{t.home.viewMenu} <span>→</span></span>
                    </span>
                  </div>
                  <h3>{i.name}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {featured.length === 0 && b.highlights.length > 0 && (
        <section className="section container" aria-labelledby="h-best">
          <p className="eyebrow">{t.brand.bestEyebrow}</p>
          <h2 id="h-best">{t.brand.bestTitle}</h2>
          <ol className="numbered-list numbered-list--inline">{b.highlights.map((h) => <li key={h}><h3>{h}</h3></li>)}</ol>
        </section>
      )}

      <section className="section section--ruled" aria-labelledby="h-outlets">
        <div className="container">
          <p className="eyebrow">{t.brand.locationEyebrow}</p>
          <h2 id="h-outlets">{t.brand.locationTitle(b.name)}</h2>
          <table className="data-table data-table--outlets">
            <tbody>
              {b.outlets.map((o) => (
                <tr key={o.name}>
                  <th scope="row">{o.name}</th>
                  <td>{outletAddress(o)}</td>
                  <td>{o.hours && <>{o.hours}<br /></>}<span>{o.services.join(' · ')}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="muted">{b.kbli}</p>
        </div>
      </section>

    </>
  );
}
