/**
 * Two languages. Indonesian is the default and keeps the original, unprefixed
 * URLs (/tentang); English lives under /en (/en/tentang). Internally every page
 * sits in app/[lang]; next.config rewrites unprefixed URLs to /id/… .
 */
export const locales = ['id', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'id';

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

/** Public URL of a path in a language: lp('en', '/tentang#visi-misi') → '/en/tentang#visi-misi'. */
export function lp(lang: Locale, path: string): string {
  if (lang === defaultLocale) return path;
  return path === '/' ? '/en' : path.startsWith('/#') ? `/en${path.slice(1)}` : `/en${path}`;
}

/** Path without any language prefix ('/en/brand' → '/brand'; '/id/brand' → '/brand' during prerender). */
export function stripLocale(pathname: string): string {
  const m = pathname.match(/^\/(en|id)(\/.*)?$/);
  return m ? m[2] || '/' : pathname;
}

export const htmlLang: Record<Locale, string> = { id: 'id', en: 'en' };
export const ogLocale: Record<Locale, string> = { id: 'id_ID', en: 'en_US' };
export const bcp47: Record<Locale, string> = { id: 'id-ID', en: 'en-US' };
