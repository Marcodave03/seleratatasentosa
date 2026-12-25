import { ogCard, ogSize } from '@/lib/og';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

export const alt = 'PT Selera Tata Sentosa — Hospitality & Culinary Group';
export const size = ogSize;
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = getDictionary(isLocale(lang) ? lang : 'id').og;
  return ogCard({ eyebrow: t.eyebrow, title: t.title, subtitle: t.subtitle });
}
