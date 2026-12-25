import type { Metadata } from 'next';
import company from '@/data/company.json';
import { lp, ogLocale, type Locale } from '@/i18n/config';

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000');

export const site = {
  name: company.name,
  shortName: company.shortName,
  tagline: company.tagline,
  description:
    'PT Selera Tata Sentosa adalah grup usaha kuliner (F&B) di Jakarta yang menaungi Tian Lala — kedai teh, es krim & dessert modern — dan Gadang Barubah, restoran masakan Padang autentik dengan layanan katering.',
  url: rawUrl.replace(/\/$/, ''),
  locale: 'id_ID',
  language: 'id',
  keywords: [
    'PT Selera Tata Sentosa', 'Selera Tata Sentosa', 'company profile F&B', 'grup kuliner Jakarta',
    'Tian Lala', 'Tianlala', 'Gadang Barubah', 'restoran Padang', 'masakan Minang', 'katering Padang', 'milk tea', 'es krim',
  ],
  themeColor: '#ffffff',
};

export const siteDescription: Record<Locale, string> = {
  id: site.description,
  en: 'PT Selera Tata Sentosa is a Jakarta-based food and beverage group and the home of Tian Lala, a modern tea, ice cream and dessert bar, and Gadang Barubah, an authentic Padang restaurant.',
};

export const siteKeywordsEn = ['PT Selera Tata Sentosa', 'Selera Tata Sentosa', 'F&B company Indonesia', 'Jakarta food and beverage group', 'Tian Lala', 'Tianlala', 'Gadang Barubah', 'Padang restaurant Jakarta', 'Minangkabau food', 'milk tea', 'ice cream'];

/**
 * Indexing is opt-in: set SITE_INDEXABLE=true on the production deployment only.
 * Preview deployments on Vercel are never indexed.
 */
export const indexable = process.env.SITE_INDEXABLE === 'true' && process.env.VERCEL_ENV !== 'preview' && !site.url.includes('localhost');

export const absoluteUrl = (path = '/') => `${site.url}${path === '/' ? '' : path}`;

type PageMeta = { title: string; description: string; path: string; lang?: Locale; image?: string; noindex?: boolean; keywords?: string[] };

/** hreflang alternates for a path (path given without language prefix). */
export const languageAlternates = (path: string) => ({ id: lp('id', path), en: lp('en', path), 'x-default': lp('id', path) });

/**
 * Per-page metadata with canonical URL, hreflang alternates, Open Graph and Twitter cards.
 * `path` is the page path without language prefix; `lang` picks which version this is.
 */
export function pageMetadata({ title, description, path, lang = 'id', image, noindex, keywords }: PageMeta): Metadata {
  const images = image ? [{ url: image, width: 1200, height: 630, alt: title }] : undefined;
  const url = lp(lang, path);
  const baseKeywords = lang === 'en' ? siteKeywordsEn : site.keywords;
  return {
    title,
    description,
    keywords: keywords ? [...keywords, ...baseKeywords.slice(0, 4)] : undefined,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      title, description, url, siteName: site.name, locale: ogLocale[lang], alternateLocale: ogLocale[lang === 'en' ? 'id' : 'en'],
      type: 'website', ...(images && { images }),
    },
    twitter: { card: 'summary_large_image', title, description, ...(image && { images: [image] }) },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}

export const formatRupiah = (value: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

export const whatsappLink = (text?: string) =>
  `https://wa.me/${company.contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
