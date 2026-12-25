import Image from 'next/image';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import AboutScrollNav from '@/components/AboutScrollNav';
import { getCompany, getBrands, company as companyId } from '@/lib/data';
import { aboutSections, type AboutSectionId } from '@/lib/nav';
import { pageMetadata } from '@/lib/site';
import { lp, isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata({ title: t.nav.about, description: t.aboutPage.metaDescription(companyId.legal.nib), path: '/tentang', lang });
}

/** One continuous page; the side menu tracks reading progress per section (Sushi Tei company-overview layout). */
export default async function AboutPage({ params }: Props) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  const company = getCompany(lang);
  const brands = getBrands(lang);
  const sections = aboutSections(lang);
  const label = (id: AboutSectionId) => sections.find((s) => s.id === id)!.label;
  return (
    <div className="page-view">
      <aside className="page-view__side">
        <AboutScrollNav sections={sections} label={t.aboutPage.sectionsNav} />
      </aside>

      <article className="article page-view__main">
        <header className="about-head">
          <Breadcrumbs lang={lang} items={[{ name: t.nav.about, path: '/tentang' }]} />
          <p className="about-head__parent">{t.nav.about}</p>
          <h1>{company.aboutHeading}</h1>
        </header>

        <section id="profil" className="about-section" aria-labelledby="h-profil">
          <p className="about-section__index">01</p>
          <h2 id="h-profil">{label('profil')}</h2>
          <figure className="article__hero">
            <Image src="/images/hero/gadang-dining.webp" alt={t.aboutPage.heroAlt} width={1600} height={1000} sizes="(min-width: 1024px) 60vw, 100vw" priority />
          </figure>
          <div className="prose">
            <p className="lead">{company.intro}</p>
            {company.about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            <p>
              {t.aboutPage.brandsLine(brands.length)}
              {brands.map((b, i) => (
                <span key={b.slug}>{i > 0 && t.footer.and}<Link href={lp(lang, `/brand/${b.slug}`)}>{b.name}</Link> ({b.category.toLowerCase()})</span>
              ))}.
            </p>
          </div>
        </section>

        <section id="visi-misi" className="about-section" aria-labelledby="h-visi">
          <p className="about-section__index">02</p>
          <h2 id="h-visi">{label('visi-misi')}</h2>
          <div className="value-list">
            <section><h3>{t.aboutPage.vision}</h3><p>{company.vision}</p></section>
            <section><h3>{t.aboutPage.mission}</h3><p>{company.mission}</p></section>
          </div>
        </section>

        <section id="bidang-usaha" className="about-section" aria-labelledby="h-bidang">
          <p className="about-section__index">03</p>
          <h2 id="h-bidang">{label('bidang-usaha')}</h2>
          <p className="about-section__lead">{company.businessFields.intro}</p>
          <ol className="numbered-list">
            {company.businessFields.items.map((f) => (
              <li key={f.title}><h3>{f.title}</h3><p>{f.description}</p></li>
            ))}
          </ol>
        </section>

        <section id="legalitas" className="about-section" aria-labelledby="h-legal">
          <p className="about-section__index">04</p>
          <h2 id="h-legal">{label('legalitas')}</h2>
          <p className="about-section__lead">{company.legal.intro}</p>
          <table className="data-table">
            <tbody>
              {company.legal.items.map((i) => (
                <tr key={i.label}>
                  <th scope="row">{i.label}</th>
                  <td><strong>{i.value}</strong><br /><span>{i.note}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="cta-row">
            <Link className="button" href={lp(lang, '/legalitas')}>{t.aboutPage.legalDetail}</Link>
          </div>
        </section>
      </article>
    </div>
  );
}
