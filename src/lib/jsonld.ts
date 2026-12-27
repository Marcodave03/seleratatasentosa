import { site, absoluteUrl, siteDescription } from './site';
import { company, brands, outletAddress, type Brand, type Menu, type Outlet } from './data';
import { lp, bcp47, type Locale } from '@/i18n/config';

const addr = company.contact.address;
const orgId = `${site.url}/#organization`;

export function organizationLd(lang: Locale = 'id') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId,
    name: company.name,
    legalName: company.name,
    alternateName: company.shortName,
    url: site.url,
    logo: absoluteUrl('/images/company/logo-sts.png'),
    description: siteDescription[lang],
    foundingDate: company.legal.foundingDate,
    foundingLocation: 'Jakarta Utara, Indonesia',
    identifier: [{ '@type': 'PropertyValue', propertyID: 'NIB', value: company.legal.nib }],
    email: company.contact.email,
    telephone: '+' + company.contact.phoneIntl,
    address: {
      '@type': 'PostalAddress', streetAddress: addr.street, addressLocality: `${addr.district}, ${addr.city}`,
      addressRegion: addr.region, postalCode: addr.postalCode, addressCountry: addr.country,
    },
    contactPoint: [{
      '@type': 'ContactPoint', contactType: 'customer service', telephone: '+' + company.contact.whatsapp,
      email: company.contact.email, areaServed: 'ID', availableLanguage: ['Indonesian', 'English'],
    }],
    brand: brands.map((b) => ({ '@type': 'Brand', name: b.name, url: absoluteUrl(lp(lang, `/brand/${b.slug}`)) })),
  };
}

export function websiteLd(lang: Locale = 'id') {
  return {
    '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${site.url}/#website`,
    name: site.name, url: absoluteUrl(lp(lang, '/')), inLanguage: bcp47[lang], publisher: { '@id': orgId },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

function outletLd(brand: Brand, o: Outlet, lang: Locale) {
  return {
    '@type': 'Restaurant',
    name: o.name,
    servesCuisine: brand.cuisine,
    priceRange: brand.priceRange,
    image: absoluteUrl(brand.heroImage),
    address: {
      '@type': 'PostalAddress', streetAddress: o.street, addressLocality: [o.district, o.city].filter(Boolean).join(', '),
      addressRegion: o.region, postalCode: o.postalCode || undefined, addressCountry: 'ID',
    },
    ...(o.openingHours && { openingHours: o.openingHours }),
    hasMenu: absoluteUrl(lp(lang, `/brand/${brand.slug}/menu`)),
    parentOrganization: { '@id': orgId },
    description: outletAddress(o),
  };
}

export function brandLd(brand: Brand, lang: Locale = 'id') {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Brand', name: brand.name, description: brand.summary, url: absoluteUrl(lp(lang, `/brand/${brand.slug}`)),
        ...(brand.logo && { logo: absoluteUrl(brand.logo) }), image: absoluteUrl(brand.heroImage),
      },
      ...brand.outlets.map((o) => outletLd(brand, o, lang)),
    ],
  };
}

export function menuLd(brand: Brand, menu: Menu, lang: Locale = 'id') {
  return {
    '@context': 'https://schema.org', '@type': 'Menu', name: `${brand.name} — ${menu.title}`,
    url: absoluteUrl(lp(lang, `/brand/${brand.slug}/menu`)), inLanguage: bcp47[lang],
    hasMenuSection: menu.sections.map((s) => ({
      '@type': 'MenuSection', name: s.title,
      hasMenuItem: s.items.map((i) => ({
        '@type': 'MenuItem', name: i.name,
        ...(i.description && { description: i.description }),
        ...(i.imageKind === 'product' && i.image && { image: absoluteUrl(i.image) }),
        ...(i.price != null && { offers: { '@type': 'Offer', price: i.price, priceCurrency: 'IDR' } }),
      })),
    })),
  };
}
