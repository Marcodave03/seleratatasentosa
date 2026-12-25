import { ogCard, ogSize } from '@/lib/og';
import { brands, getBrand } from '@/lib/data';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'PT Selera Tata Sentosa';
export const generateStaticParams = () => brands.map((b) => ({ slug: b.slug }));

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang: l, slug } = await params;
  const lang = isLocale(l) ? l : 'id';
  const b = getBrand(slug, lang);
  return ogCard({ eyebrow: b?.category ?? getDictionary(lang).og.brandFallback, title: b?.name ?? 'Selera Tata Sentosa', subtitle: b?.tagline ?? '' });
}
