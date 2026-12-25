import { lp, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

export type NavItem = { label: string; href: string; children?: NavItem[] };

/** Sections of the single, continuously scrolling "Tentang Kami" page (ids = anchors, same in both languages). */
const ABOUT_IDS = ['profil', 'visi-misi', 'bidang-usaha', 'legalitas'] as const;
export type AboutSectionId = (typeof ABOUT_IDS)[number];

export function aboutSections(lang: Locale) {
  const a = getDictionary(lang).about;
  const labels: Record<AboutSectionId, string> = { profil: a.profile, 'visi-misi': a.visionMission, 'bidang-usaha': a.fields, legalitas: a.legal };
  return ABOUT_IDS.map((id) => ({ id, label: labels[id] }));
}

export const aboutNav = (lang: Locale): NavItem[] =>
  aboutSections(lang).map((s) => ({ label: s.label, href: lp(lang, s.id === 'profil' ? '/tentang' : `/tentang#${s.id}`) }));

export function mainNav(lang: Locale): NavItem[] {
  const n = getDictionary(lang).nav;
  return [
    { label: n.home, href: lp(lang, '/') },
    { label: n.about, href: lp(lang, '/tentang'), children: aboutNav(lang) },
    { label: n.brands, href: lp(lang, '/brand') },
    { label: n.legal, href: lp(lang, '/legalitas') },
    { label: n.contact, href: lp(lang, '/kontak') },
  ];
}
