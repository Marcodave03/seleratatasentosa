import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import JsonLd from '@/components/JsonLd';
import Reveal from '@/components/Reveal';
import { organizationLd, websiteLd } from '@/lib/jsonld';
import { site, siteDescription, siteKeywordsEn, indexable, languageAlternates } from '@/lib/site';
import { locales, isLocale, htmlLang, ogLocale, lp } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { sans } from '../fonts';
import '../globals.css';

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const description = siteDescription[lang];
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name} — ${site.tagline}`, template: `%s | ${site.shortName}` },
    description,
    applicationName: site.name,
    keywords: lang === 'en' ? siteKeywordsEn : site.keywords,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    publisher: site.name,
    category: 'food',
    formatDetection: { telephone: false, email: false, address: false },
    alternates: { canonical: lp(lang, '/'), languages: languageAlternates('/') },
    openGraph: {
      type: 'website', locale: ogLocale[lang], url: lp(lang, '/'), siteName: site.name,
      title: `${site.name} — ${site.tagline}`, description,
    },
    twitter: { card: 'summary_large_image', title: site.name, description },
    robots: indexable
      ? { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } }
      : { index: false, follow: false },
    ...(process.env.GOOGLE_SITE_VERIFICATION && { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }),
  };
}

export const viewport: Viewport = {
  themeColor: site.themeColor,
  width: 'device-width',
  initialScale: 1,
};

export default async function RootLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <html lang={htmlLang[lang]} className={sans.variable}>
      <body>
        <JsonLd data={[organizationLd(lang), websiteLd(lang)]} />
        <a className="skip-link" href="#main">{t.header.skip}</a>
        <SiteHeader lang={lang} />
        <main id="main">{children}</main>
        <SiteFooter lang={lang} />
        <Reveal />
      </body>
    </html>
  );
}
