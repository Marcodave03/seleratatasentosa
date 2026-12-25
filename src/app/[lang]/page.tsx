import Image from 'next/image';
import Link from 'next/link';
import HeroCarousel from '@/components/HeroCarousel';
import DrinkSpotlight from '@/components/DrinkSpotlight';
import { getCompany, getBrands, featuredItems, spotlightDrinks } from '@/lib/data';
import { pageMetadata, site, siteDescription, formatRupiah } from '@/lib/site';
import { lp, isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata({ title: getDictionary(lang).home.metaTitle(site.name), description: siteDescription[lang], path: '/', lang });
}

/** Gallery mosaic: `shape` sets the tile span (see .gallery in globals.css). */
const gallery = [
  { src: '/images/gallery/gadang-counter.webp', brand: 'Gadang Barubah', title: 'counter', shape: 'tall', w: 1000, h: 1500 },
  { src: '/images/hero/gadang-dining.webp', brand: 'Gadang Barubah', title: 'dining', shape: 'wide', w: 1600, h: 1000 },
  { src: '/images/gallery/tianlala-brown-sugar.webp', brand: 'Tianlala', title: 'Brown Sugar Boba Milk Tea', shape: 'tall', w: 600, h: 899 },
  { src: '/images/gallery/tianlala-shake-grape.webp', brand: 'Tianlala', title: 'Shake-A-Grape Tea', shape: '', w: 600, h: 899 },
  { src: '/images/gallery/tianlala-strawberry.webp', brand: 'Tianlala', title: 'Strawberry Milkshake', shape: '', w: 600, h: 899 },
  { src: '/images/hero/gadang-minang.webp', brand: 'Gadang Barubah', title: 'minang', shape: 'wide', w: 1800, h: 1125 },
  { src: '/images/gallery/tianlala-family-bucket.webp', brand: 'Tianlala', title: 'Happy Family Bucket', shape: '', w: 600, h: 899 },
  { src: '/images/menu/tianlala/fruit-tea.webp', brand: 'Tianlala', title: 'Fruit Tea Series', shape: '', w: 1080, h: 1080 },
];

export default async function Home({ params }: Props) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  const h = t.home;
  const company = getCompany(lang);
  const brands = getBrands(lang);
  const highlights = featuredItems('gadang-barubah', 4, lang);
  const galleryTitle = (title: string) => (h.gallery as Record<string, string>)[title] ?? title;
  return (
    <>
      <HeroCarousel lang={lang}>
        <div className="hero__copy">
          <p className="eyebrow">{h.since}</p>
          <h1>{company.headline}</h1>
          <p className="hero__lead">{company.intro}</p>
          <div className="cta-row">
            <Link className="button" href={lp(lang, '/brand')}>{h.exploreBrands}</Link>
            <Link className="button button--ghost" href={lp(lang, '/kontak')}>{t.nav.contact}</Link>
          </div>
        </div>
      </HeroCarousel>

      <section className="section container intro" aria-labelledby="h-company">
        <div className="intro__media">
          <figure className="intro__img intro__img--main">
            <Image src="/images/gallery/gadang-counter.webp" alt={h.altCounter} fill sizes="(min-width: 1024px) 34vw, 80vw" />
          </figure>
          <figure className="intro__img intro__img--accent">
            <Image src="/images/gallery/tianlala-brown-sugar.webp" alt={h.altBoba} fill sizes="(min-width: 1024px) 18vw, 40vw" />
          </figure>
          <span className="intro__since" aria-hidden="true"><b>2021</b>{h.sinceBadge}</span>
        </div>
        <div className="intro__copy">
          <p className="eyebrow">{t.nav.about}</p>
          <h2 id="h-company">{company.aboutHeading}</h2>
          <div className="prose">
            {company.about.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
          <Link className="cta-link" href={lp(lang, '/tentang')}>{h.profileLink} <span aria-hidden="true">→</span></Link>
        </div>
        <dl className="stats intro__stats">
          {company.stats.map((s) => (
            <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
          ))}
        </dl>
      </section>

      <section className="section section--ruled" aria-labelledby="h-brands">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow">{h.brandsEyebrow}</p>
            <h2 id="h-brands">{h.brandsTitle}</h2>
            <p className="section__lead">{h.brandsLead}</p>
          </header>
          <ul className="brand-list">
            {brands.map((b, i) => (
              <li key={b.slug} className="brand-card">
                <Link href={lp(lang, `/brand/${b.slug}`)}>
                  <div className="brand-card__photo">
                    <Image src={b.heroImage} alt={`${b.name} — ${b.tagline}`} fill sizes="(min-width: 1024px) 40vw, 90vw" />
                    <span className="brand-card__overlay" aria-hidden="true">
                      <span className="brand-card__overlay-tag">{b.tagline}</span>
                      <span className="brand-card__overlay-cta">{h.explore(b.name)} <span>→</span></span>
                    </span>
                  </div>
                  <p className="brand-card__counter">0{i + 1}</p>
                  <p className="eyebrow">{b.category}</p>
                  <h3>{b.name}</h3>
                  <p>{b.summary}</p>
                  <span className="cta-link">{h.viewBrand} <span aria-hidden="true">→</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--ruled" aria-labelledby="h-gallery">
        <div className="container">
          <header className="section-head section-head--split">
            <div>
              <p className="eyebrow">{h.galleryEyebrow}</p>
              <h2 id="h-gallery">{h.galleryTitle}</h2>
            </div>
            <p className="section__lead">{h.galleryLead}</p>
          </header>
          <ul className="gallery">
            {gallery.map((g) => (
              <li key={g.src} className={g.shape ? `gallery__item gallery__item--${g.shape}` : 'gallery__item'}>
                <figure>
                  <Image src={g.src} alt={`${g.brand} — ${galleryTitle(g.title)}`} fill sizes={g.shape === 'wide' ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'} />
                  <figcaption><span>{g.brand}</span>{galleryTitle(g.title)}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--ruled" aria-labelledby="h-signature">
        <div className="container">
          <header className="section-head section-head--split">
            <div>
              <p className="eyebrow">Gadang Barubah</p>
              <h2 id="h-signature">{h.signatureTitle}</h2>
            </div>
            <Link className="cta-link" href={lp(lang, '/brand/gadang-barubah/menu')}>{h.fullMenu} <span aria-hidden="true">→</span></Link>
          </header>
          <ul className="feature-grid">
            {highlights.map((i) => (
              <li key={i.id}>
                <Link href={lp(lang, '/brand/gadang-barubah/menu')}>
                  <div className="feature-grid__photo">
                    <Image src={i.image!} alt={i.name} fill sizes="(min-width: 1024px) 22vw, 45vw" />
                    <span className="feature-grid__overlay" aria-hidden="true">
                      {i.price != null && <span className="feature-grid__price">{formatRupiah(i.price)}</span>}
                      <span className="feature-grid__cta">{h.viewMenu} <span>→</span></span>
                    </span>
                  </div>
                  <h3>{i.name}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tian Lala signature drinks (same component as the Tian Lala menu page) */}
      <DrinkSpotlight drinks={spotlightDrinks(lang)} menuHref={lp(lang, '/brand/tianlala/menu')} lang={lang} />


      <section className="section section--ruled" aria-labelledby="h-fields">
        <div className="container split">
          <div>
            <p className="eyebrow">{h.fieldsEyebrow}</p>
            <h2 id="h-fields">{h.fieldsTitle}</h2>
            <p className="section__lead">{company.businessFields.intro}</p>
          </div>
          <ul className="field-list">
            {company.businessFields.items.map((f) => (
              <li key={f.title}><h3>{f.title}</h3><p>{f.description}</p></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
