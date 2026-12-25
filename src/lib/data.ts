import companyJson from '@/data/company.json';
import brandsJson from '@/data/brands.json';
import menusJson from '@/data/menus.json';
import tianlalaMediaJson from '@/data/tianlala-media.json';
import type { Locale } from '@/i18n/config';
import { companyEn, brandsEn, outletTextEn, menuTitleEn, menuNotesEn, sectionTitleEn, sectionNoteEn, itemDescriptionEn } from '@/i18n/content-en';

export type Badge = 'chef' | 'new' | 'soon' | 'bestseller';
export type MenuItem = {
  id: string; slug: string; name: string;
  price: number | null; prices: number[] | null; priceLabel: string | null;
  badges: string[]; description: string | null;
  image: string | null; imageKind: 'product' | 'category' | null;
  /** Background-free drink image (Tianlala), shown as a floating cut-out. */
  cutout?: Cutout;
};
export type Cutout = { src: string; width: number; height: number };
export type MenuSection = { id: string; title: string; note: string | null; isPackage: boolean; items: MenuItem[] };
export type Menu = {
  slug: string; brand: string; title: string; location: string;
  notes: string[];
  sections: MenuSection[]; stats: { items: number; withPhoto: number };
};
export type Outlet = {
  name: string; street: string; district: string; city: string; region: string; postalCode: string;
  hours: string; openingHours: string; services: string[];
};
export type Catering = {
  title: string; services: string[]; frozenPacks: string[]; contactName: string; phone: string; image: string;
};
export type Brand = {
  slug: string; name: string; displayName: string; category: string; tagline: string; summary: string; story: string[];
  cuisine: string[]; priceRange: string; kbli: string; heroImage: string; logo: string; accent: string;
  outlets: Outlet[]; menus: string[]; highlights: string[]; catering?: Catering;
};

export const company = companyJson;
export const brands = brandsJson as unknown as Brand[];
/**
 * Tianlala media from scripts/prepare-tianlala-media.mjs: per-item product photos
 * replace the shared category posters, and cut-outs (if any) are attached.
 */
const tianlalaMedia = tianlalaMediaJson as Record<string, { photo?: string; cutout?: Cutout }>;
export const menus = (menusJson as Menu[]).map((m) =>
  m.brand !== 'tianlala' ? m : {
    ...m,
    sections: m.sections.map((s) => ({
      ...s,
      items: s.items.map((i) => {
        const media = tianlalaMedia[i.slug];
        if (!media) return i;
        return {
          ...i,
          ...(media.photo && { image: media.photo, imageKind: 'product' as const }),
          ...(media.cutout && { cutout: media.cutout }),
        };
      }),
    })),
  },
);

/* ---------- Localised content (Indonesian is the source; English from src/i18n/content-en.ts) ---------- */

type Company = typeof companyJson;
const companyEnMerged: Company = {
  ...companyJson,
  ...companyEn,
  stats: companyJson.stats.map((st, i) => ({ ...st, label: companyEn.stats[i] ?? st.label })),
  businessFields: companyEn.businessFields,
  legal: { ...companyJson.legal, ...companyEn.legal },
  contact: { ...companyJson.contact, ...companyEn.contact },
};
export const getCompany = (lang: Locale = 'id'): Company => (lang === 'en' ? companyEnMerged : companyJson);

const tr = (map: Record<string, string>, v: string) => map[v] ?? v;
const brandsEnMerged: Brand[] = brands.map((b) => ({
  ...b,
  ...brandsEn[b.slug],
  outlets: b.outlets.map((o) => ({ ...o, hours: tr(outletTextEn, o.hours), services: o.services.map((x) => tr(outletTextEn, x)) })),
}));
export const getBrands = (lang: Locale = 'id') => (lang === 'en' ? brandsEnMerged : brands);
export const getBrand = (slug: string, lang: Locale = 'id') => getBrands(lang).find((b) => b.slug === slug);

const menusEn: Menu[] = menus.map((m) => ({
  ...m,
  title: menuTitleEn[m.slug] ?? m.title,
  notes: menuNotesEn[m.slug] ?? m.notes,
  sections: m.sections.map((s) => ({
    ...s,
    title: tr(sectionTitleEn, s.title),
    note: s.note ? tr(sectionNoteEn, s.note) : null,
    items: s.items.map((i) => (itemDescriptionEn[i.slug] && i.description ? { ...i, description: itemDescriptionEn[i.slug] } : i)),
  })),
}));
export const getBrandMenus = (slug: string, lang: Locale = 'id') => (lang === 'en' ? menusEn : menus).filter((m) => m.brand === slug);

/** Drinks for the Tianlala spotlight: only those with a transparent cut-out (they float on stage). */
export const spotlightDrinks = (lang: Locale = 'id') =>
  getBrandMenus('tianlala', lang).flatMap((m) => m.sections.flatMap((s) => s.items.filter((i) => i.cutout).map((i) => ({ ...i, series: s.title }))));
export const outletAddress = (o: Outlet) => [o.street, o.district, o.city, o.region, o.postalCode].filter(Boolean).join(', ');

/** Signature items with real product photos, for brand highlights. */
export function featuredItems(brandSlug: string, limit = 8, lang: Locale = 'id') {
  const out: MenuItem[] = [];
  const seen = new Set<string>();
  for (const m of getBrandMenus(brandSlug, lang)) {
    for (const s of m.sections) for (const i of s.items) {
      if (i.imageKind !== 'product' || seen.has(i.image!)) continue;
      if (i.badges.includes('chef') || i.badges.includes('new')) { out.push(i); seen.add(i.image!); }
    }
  }
  if (out.length < limit) {
    for (const m of getBrandMenus(brandSlug, lang)) for (const s of m.sections) for (const i of s.items) {
      if (out.length >= limit) break;
      if (i.imageKind === 'product' && !seen.has(i.image!)) { out.push(i); seen.add(i.image!); }
    }
  }
  return out.slice(0, limit);
}
