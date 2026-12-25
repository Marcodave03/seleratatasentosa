import { notFound } from 'next/navigation';
import PageHead from '@/components/PageHead';
import JsonLd from '@/components/JsonLd';
import MenuBrowser from '@/components/MenuBrowser';
import DrinkSpotlight from '@/components/DrinkSpotlight';
import { brands, getBrand, getBrandMenus, spotlightDrinks } from '@/lib/data';
import { menuLd } from '@/lib/jsonld';
import { pageMetadata } from '@/lib/site';
import { isLocale, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

export const dynamicParams = false;
export const generateStaticParams = () => brands.map((b) => ({ slug: b.slug }));

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const b = getBrand(slug, lang);
  if (!b) return {};
  const t = getDictionary(lang).menuPage;
  const menus = getBrandMenus(b.slug, lang);
  const sample = menus[0]?.sections.flatMap((s) => s.items).slice(0, 6).map((i) => i.name).join(', ') ?? '';
  return pageMetadata({
    title: t.metaTitle(b.name),
    description: t.metaDescription(b.name, sample),
    path: `/brand/${b.slug}/menu`,
    lang,
    keywords: [...t.keywords(b.name), ...b.cuisine],
  });
}

export default async function BrandMenuPage({ params }: Props) {
  const { lang: l, slug } = await params;
  const lang = l as Locale;
  const b = getBrand(slug, lang);
  if (!b) notFound();
  const t = getDictionary(lang);
  const menus = getBrandMenus(b.slug, lang);
  return (
    <>
      <JsonLd data={menus.map((m) => menuLd(b, m, lang))} />
      <PageHead
        lang={lang}
        eyebrow={b.name}
        title={t.menuPage.title(b.name)}
        lead={b.tagline}
        crumbs={[{ name: t.nav.brands, path: '/brand' }, { name: b.name, path: `/brand/${b.slug}` }, { name: t.menuPage.crumb, path: `/brand/${b.slug}/menu` }]}
      />
      {b.slug === 'tianlala' && <DrinkSpotlight drinks={spotlightDrinks(lang)} lang={lang} />}
      <section className="section container">
        <MenuBrowser menus={menus} lang={lang} />
      </section>
    </>
  );
}
