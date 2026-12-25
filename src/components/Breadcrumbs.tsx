import Link from 'next/link';
import JsonLd from './JsonLd';
import { breadcrumbLd } from '@/lib/jsonld';
import { lp, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

/** Paths are given without language prefix; the home crumb is prepended automatically. */
export type Crumb = { name: string; path: string };

export default function Breadcrumbs({ items, lang = 'id' }: { items: Crumb[]; lang?: Locale }) {
  const all = [{ name: getDictionary(lang).nav.home, path: '/' }, ...items].map((c) => ({ ...c, path: lp(lang, c.path) }));
  return (
    <>
      <JsonLd data={breadcrumbLd(all)} />
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <ol>
          {all.map((c, i) => (
            <li key={c.path}>
              {i < all.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
