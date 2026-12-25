import Image from 'next/image';
import Link from 'next/link';
import PageHead from '@/components/PageHead';
import { getBrands } from '@/lib/data';
import { pageMetadata } from '@/lib/site';
import { lp, isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata({ title: t.nav.brands, description: t.brandsPage.metaDescription, path: '/brand', lang });
}

export default async function Brands({ params }: Props) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  return (
    <>
      <PageHead
        lang={lang}
        eyebrow={t.home.brandsEyebrow}
        title={t.home.brandsTitle}
        lead={t.home.brandsLead}
        crumbs={[{ name: t.nav.brands, path: '/brand' }]}
      />
      <section className="section container">
        <ul className="brand-list brand-list--zigzag">
          {getBrands(lang).map((b, i) => (
            <li key={b.slug} className="brand-card">
              <Link href={lp(lang, `/brand/${b.slug}`)}>
                <div className="brand-card__photo">
                  <Image src={b.heroImage} alt={`${b.name} — ${b.tagline}`} fill sizes="(min-width: 1024px) 40vw, 90vw" priority={i === 0} />
                  <span className="brand-card__overlay" aria-hidden="true">
                    <span className="brand-card__overlay-tag">{b.tagline}</span>
                    <span className="brand-card__overlay-cta">{t.home.explore(b.name)} <span>→</span></span>
                  </span>
                </div>
                <p className="brand-card__counter">0{i + 1}</p>
                <p className="eyebrow">{b.category}</p>
                <h2>{b.name}</h2>
                <p>{b.summary}</p>
                <span className="cta-link">{t.brandsPage.more} <span aria-hidden="true">→</span></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
