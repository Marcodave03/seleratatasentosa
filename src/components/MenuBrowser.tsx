'use client';
import Image from 'next/image';
import { useState } from 'react';
import type { Menu } from '@/lib/data';
import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import MenuPlaceholder, { placeholderKind } from '@/components/MenuPlaceholder';
import { formatRupiah } from '@/lib/site';

/**
 * Every menu (all branches) is rendered into the HTML for crawlers; inactive tabs are only `hidden`.
 * The client just switches tabs and filters by name.
 */
export default function MenuBrowser({ menus, lang }: { menus: Menu[]; lang: Locale }) {
  const t = getDictionary(lang).menu;
  const [active, setActive] = useState(menus[0]?.slug);
  const [query, setQuery] = useState('');
  const tabs = menus.length > 1;

  return (
    <div className="menu-browser">
      <div className="menu-tools">
        {tabs && (
          <div className="menu-tabs" role="tablist" aria-label={t.choose}>
            {menus.map((m) => (
              <button key={m.slug} role="tab" type="button" id={`tab-${m.slug}`} aria-selected={m.slug === active} aria-controls={`panel-${m.slug}`} onClick={() => setActive(m.slug)}>
                {m.title}
              </button>
            ))}
          </div>
        )}
        <label className="menu-search">
          <span className="sr-only">{t.search}</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.searchPlaceholder} />
        </label>
      </div>
      {menus.map((m) => (
        <MenuPanel key={m.slug} menu={m} query={query} hidden={m.slug !== active} tabs={tabs} lang={lang} />
      ))}
    </div>
  );
}

function MenuPanel({ menu, query, hidden, tabs, lang }: { menu: Menu; query: string; hidden: boolean; tabs: boolean; lang: Locale }) {
  const t = getDictionary(lang).menu;
  const q = query.trim().toLowerCase();
  const sections = menu.sections
    .map((s) => ({ ...s, items: q ? s.items.filter((i) => i.name.toLowerCase().includes(q)) : s.items }))
    .filter((s) => s.items.length);
  const count = sections.reduce((n, s) => n + s.items.length, 0);
  const pid = (id: string) => `${menu.slug}-${id}`;

  return (
    <div role={tabs ? 'tabpanel' : undefined} id={`panel-${menu.slug}`} aria-labelledby={tabs ? `tab-${menu.slug}` : undefined} hidden={hidden}>
      <nav aria-label={`${t.categories} — ${menu.title}`} className="menu-cats">
        {sections.map((s) => <a key={s.id} href={`#${pid(s.id)}`}>{s.title}</a>)}
      </nav>
      <p className="menu-count" aria-live="polite">{t.count(count)} · {menu.location}</p>

      {sections.map((s) => (
        <section key={s.id} id={pid(s.id)} className="menu-section" aria-labelledby={`h-${pid(s.id)}`}>
          <h2 id={`h-${pid(s.id)}`}>{s.title}{s.isPackage && <span className="tag">{t.set}</span>}</h2>
          {s.note && <p className="menu-section__note">{s.note}</p>}
          <ul className="menu-grid">
            {s.items.map((i) => (
              <li key={i.id} id={`item-${i.slug}`} className={i.cutout ? 'menu-card menu-card--drink' : 'menu-card'} data-has-photo={i.imageKind === 'product'}>
                {i.cutout ? (
                  <div className="drink-card" aria-hidden="true">
                    <span className="drink-card__ring" />
                    <span className="drink-card__word">{i.name.split(' ')[0]}</span>
                    <span className="drink-card__cup">
                      <Image src={i.cutout.src} alt="" width={i.cutout.width} height={i.cutout.height} sizes="(min-width: 1024px) 12vw, 30vw" />
                    </span>
                    <span className="drink-card__shadow" />
                  </div>
                ) : i.imageKind === 'product' && i.image ? (
                  <div className="menu-card__photo">
                    <Image src={i.image} alt={i.name} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw" />
                  </div>
                ) : (
                  <MenuPlaceholder kind={placeholderKind(s.title, i.name)} label={menu.location} />
                )}
                <div className="menu-card__body">
                  <h3>{i.name}</h3>
                  {i.badges.length > 0 && (
                    <p className="menu-card__badges">{i.badges.map((b) => <span key={b} className={`badge badge--${b}`}>{t.badges[b] ?? b}</span>)}</p>
                  )}
                  {i.description && <p className="menu-card__desc">{i.description}</p>}
                  <p className="menu-card__price">{i.priceLabel ?? (i.price != null ? formatRupiah(i.price) : t.soon)}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {!count && <p className="empty">{t.empty}</p>}

      <footer className="menu-notes">
        <ul>{menu.notes.map((n) => <li key={n}>{n}</li>)}</ul>
        <p>{t.priceNote}</p>
      </footer>
    </div>
  );
}
