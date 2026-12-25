import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/site';
import { brands } from '@/lib/data';
import { locales, lp } from '@/i18n/config';

// Bump when content in docs/data changes meaningfully.
const CONTENT_UPDATED = new Date('2026-12-26');

/** Every page in both languages, each entry listing its hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly'; images?: string[] }[] = [
    { path: '/', priority: 1, changeFrequency: 'weekly' },
    { path: '/tentang', priority: 0.8, changeFrequency: 'yearly' },
    { path: '/brand', priority: 0.8, changeFrequency: 'monthly' },
    ...brands.flatMap((b) => [
      { path: `/brand/${b.slug}`, priority: 0.9, changeFrequency: 'monthly' as const, images: [b.heroImage] },
      { path: `/brand/${b.slug}/menu`, priority: 0.9, changeFrequency: 'weekly' as const },
    ]),
    { path: '/legalitas', priority: 0.7, changeFrequency: 'yearly' },
    { path: '/kontak', priority: 0.7, changeFrequency: 'yearly' },
  ];
  return pages.flatMap((p) =>
    locales.map((lang) => ({
      url: absoluteUrl(lp(lang, p.path)),
      lastModified: CONTENT_UPDATED,
      changeFrequency: p.changeFrequency,
      priority: lang === 'id' ? p.priority : Math.round(p.priority * 0.9 * 10) / 10,
      alternates: { languages: Object.fromEntries([...locales.map((l) => [l, absoluteUrl(lp(l, p.path))]), ['x-default', absoluteUrl(p.path)]]) },
      ...(p.images && { images: p.images.map((i) => absoluteUrl(i)) }),
    })),
  );
}
