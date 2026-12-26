'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { mainNav } from '@/lib/nav';
import { lp, stripLocale, locales, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

export default function SiteHeader({ lang }: { lang: Locale }) {
  const raw = usePathname() ?? '/';
  const path = stripLocale(raw); // same value on the server (/id/…) and in the browser (/…)
  const t = getDictionary(lang);
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [raw]);
  useEffect(() => {
    document.documentElement.dataset.menuOpen = String(open);
  }, [open]);

  const isActive = (href: string) => {
    const p = stripLocale(href.split('#')[0]);
    return p === '/' ? path === '/' : path.startsWith(p);
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href={lp(lang, '/')} className="site-logo" aria-label={`Selera Tata Sentosa — ${t.header.homeSuffix}`}>
          <Image className="site-logo__image" src="/images/company/logo-sts-simple.png" alt="" width={64} height={64} preload />
          <span className="site-logo__text">PT SELERA TATA SENTOSA</span>
        </Link>
        <nav aria-label={t.header.mainNav} className="site-nav" data-open={open}>
          <ul>
            {mainNav(lang).map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(item.href) ? 'page' : undefined}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="lang-switch" role="group" aria-label={t.header.language}>
          {locales.map((l) => (
            <Link
              key={l}
              href={lp(l, path)}
              hrefLang={l}
              lang={l}
              aria-current={l === lang ? 'true' : undefined}
              aria-label={l === 'id' ? 'Bahasa Indonesia' : 'English'}
            >
              {l.toUpperCase()}
            </Link>
          ))}
        </div>
        <button
          type="button"
          className="site-header__toggle"
          aria-expanded={open}
          aria-label={open ? t.header.close : t.header.open}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span />
        </button>
      </div>
    </header>
  );
}
