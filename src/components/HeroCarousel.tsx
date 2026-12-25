'use client';

import Image from 'next/image';
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

/**
 * Full-bleed hero slideshow. Photos cross-fade behind the headline with a slow
 * zoom; the gold progress bar under the caption drives the timing (its CSS
 * animation ending advances the slide), so pausing on hover/focus/button stays
 * in sync. With reduced motion nothing auto-advances.
 * Images are built by scripts/prepare-hero-slides.mjs.
 */
type Text = { id: string; en: string };
type Slide = { src: string; brand: string; caption: Text; alt: Text; pos?: string; posMobile?: string };

const slides: Slide[] = [
  { src: '/images/hero/gadang-dining.webp', brand: 'Gadang Barubah', caption: { id: 'Ruang makan yang hangat untuk keluarga & rombongan', en: 'A warm dining room for families and groups' }, alt: { id: 'Ruang makan Gadang Barubah dengan sofa melengkung merah dan lampu hangat', en: 'Gadang Barubah dining room with curved red banquettes and warm lighting' }, pos: 'center', posMobile: '30% center' },
  { src: '/images/hero/tianlala-fruit-tea.webp', brand: 'Tianlala', caption: { id: 'Fruit Tea Series dengan potongan buah segar', en: 'Fruit Tea Series with fresh-cut fruit' }, alt: { id: 'Tiga gelas fruit tea dan milk tea Tianlala dengan irisan jeruk dan boba', en: 'Three Tianlala fruit teas and milk teas with orange slices and boba' }, pos: 'right center', posMobile: '78% center' },
  { src: '/images/hero/gadang-minang.webp', brand: 'Gadang Barubah', caption: { id: 'Ragam sajian khas Minangkabau', en: 'A spread of Minangkabau specialities' }, alt: { id: 'Lima hidangan khas Minang Gadang Barubah dalam piring saji di atas meja merah', en: 'Five Gadang Barubah Minang dishes on serving plates on a red table' }, pos: 'center 45%', posMobile: '55% center' },
  { src: '/images/hero/tianlala-series-warm.webp', brand: 'Tianlala', caption: { id: 'Milk Tea & Sundae favorit', en: 'Favourite milk teas & sundaes' }, alt: { id: 'Full Topping Milk Tea, Mango Sundae dan Coconut Jelly Milk Tea Tianlala', en: 'Tianlala Full Topping Milk Tea, Mango Sundae and Coconut Jelly Milk Tea' }, pos: 'center', posMobile: 'center' },
  { src: '/images/hero/gadang-counter.webp', brand: 'Gadang Barubah', caption: { id: 'Rendang kemasan & area penyajian', en: 'Packaged rendang & serving counter' }, alt: { id: 'Rak kemasan rendang Gadang Barubah dengan pencahayaan hangat di atas area penyajian', en: 'Gadang Barubah packaged rendang shelves, warmly lit above the serving counter' }, pos: 'center 40%', posMobile: '45% center' },
  { src: '/images/hero/tianlala-premium.webp', brand: 'Tianlala', caption: { id: 'Blooming Jasmine & Peach Oolong Milk Tea', en: 'Blooming Jasmine & Peach Oolong Milk Tea' }, alt: { id: 'Dua gelas Blooming Jasmine Milk Tea dan Peach Oolong Milk Tea Tianlala', en: 'Tianlala Blooming Jasmine Milk Tea and Peach Oolong Milk Tea' }, pos: 'right center', posMobile: '76% center' },
  { src: '/images/hero/tianlala-series-fresh.webp', brand: 'Tianlala', caption: { id: 'Fresh Tea Series untuk hari yang terik', en: 'Fresh Tea Series for hot days' }, alt: { id: 'Passion Fruit Pineapple Breeze, Ice Fresh Lemonade dan Peach Crystal Tea Tianlala', en: 'Tianlala Passion Fruit Pineapple Breeze, Ice Fresh Lemonade and Peach Crystal Tea' }, pos: 'center', posMobile: 'center' },
];

const DURATION = 4500;

export default function HeroCarousel({ children, lang }: { children: ReactNode; lang: Locale }) {
  const t = getDictionary(lang).hero;
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const go = (i: number) => setActive((i + slides.length) % slides.length);
  const running = !reducedMotion;
  const slide = slides[active];

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label={t.label}
      style={{ '--hero-duration': `${DURATION}ms` } as CSSProperties}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(active - 1);
        if (e.key === 'ArrowRight') go(active + 1);
      }}
    >
      <div className="hero__slides">
        {slides.map((s, i) => (
          <div
            key={s.src}
            className="hero__slide"
            data-active={i === active}
            aria-hidden={i !== active}
            style={{ '--pos': s.pos ?? 'center', '--pos-m': s.posMobile ?? s.pos ?? 'center' } as CSSProperties}
          >
            <Image src={s.src} alt={s.alt[lang]} fill sizes="100vw" preload={i === 0} loading={i === 0 ? undefined : 'lazy'} quality={80} />
          </div>
        ))}
      </div>

      <div className="container hero__inner">{children}</div>

      <div className="container hero__bar">
        <p className="hero__caption" aria-live={running ? 'off' : 'polite'} key={active}>
          <span className="hero__caption-brand">{slide.brand}</span>
          <span className="hero__caption-text">{slide.caption[lang]}</span>
        </p>
        <div className="hero__nav">
          <span className="hero__count" aria-hidden="true">
            <b>{String(active + 1).padStart(2, '0')}</b> / {String(slides.length).padStart(2, '0')}
          </span>
          <ol className="hero__progress" data-running={running}>
            {slides.map((s, i) => (
              <li key={s.src}>
                <button type="button" onClick={() => go(i === active ? active + 1 : i)} aria-label={i === active ? t.next : `${t.slide} ${i + 1}: ${s.brand} — ${s.caption[lang]}`} aria-current={i === active ? 'true' : undefined}>
                  <span
                    className="hero__progress-fill"
                    data-state={i === active ? 'active' : i < active ? 'done' : 'todo'}
                    onAnimationEnd={i === active ? () => go(active + 1) : undefined}
                  />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
