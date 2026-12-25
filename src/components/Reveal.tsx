'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Scroll-reveal: fades/slides content in as it enters the viewport.
 * Content stays visible without JS — the hidden state only applies once
 * <html data-reveal> is set here. Siblings get a small stagger via --reveal-i.
 */
const SELECTOR = [
  'main .eyebrow', 'main h1', 'main h2', '.section__lead', '.page-head__lead', '.about-head__tagline',
  '.brand-card', '.feature-grid > li', '.field-list > li', '.numbered-list > li', '.value-list > section',
  '.split__media', '.article__hero', '.prose', '.chip-list', '.data-table tr', '.cta-row', '.contact-form',
  '.intro__media', '.stats > div', '.gallery__item', 'main .cta-link',
].join(',');

export default function Reveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter(
      (el) => !el.closest('.hero') && !el.parentElement?.closest(SELECTOR) && !el.classList.contains('is-revealed'),
    );

    // Stagger items that share a parent (cards in a grid, rows in a table…).
    const counts = new Map<Element, number>();
    for (const el of els) {
      const parent = el.parentElement!;
      const n = counts.get(parent) ?? 0;
      counts.set(parent, n + 1);
      el.style.setProperty('--reveal-i', String(Math.min(n, 6)));
      el.setAttribute('data-reveal-item', '');
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('is-revealed');
          io.unobserve(e.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    root.setAttribute('data-reveal', '');
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
