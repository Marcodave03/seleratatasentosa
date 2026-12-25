'use client';
import Image from 'next/image';
import { useEffect, useState, type CSSProperties } from 'react';

/** Time each drink stays on stage. */
const DURATION = 4500;
import type { MenuItem } from '@/lib/data';
import { formatRupiah } from '@/lib/site';
import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

type Drink = MenuItem & { series: string };

/** Bubble layout (left %, size px, delay s, duration s); a few are gold accents. */
const BUBBLES: [number, number, number, number, boolean?][] = [
  [12, 18, 0, 7], [22, 10, 2.4, 6], [30, 26, 4.1, 9, true], [68, 14, 1.2, 7.5], [76, 22, 3.3, 8],
  [84, 9, 5.2, 6.5, true], [58, 12, 6.1, 7], [40, 8, 1.8, 5.5],
];

/**
 * Tianlala drink spotlight: the cut-out floats over a fine ring with rising
 * bubbles and the series name set large in outline behind it. With several
 * cut-outs the numbered list switches (and auto-cycles) between them.
 */
export default function DrinkSpotlight({ drinks, menuHref, lang = 'id' }: { drinks: Drink[]; menuHref?: string; lang?: Locale }) {
  const t = getDictionary(lang).drink;
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const many = drinks.length > 1;

  const [still, setStill] = useState(false);
  useEffect(() => setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches), []);
  // The timer is the active item's progress bar: when its fill finishes, the next drink comes on.
  const next = () => setActive((a) => (a + 1) % drinks.length);

  if (!drinks.length) return null;
  const d = drinks[active];
  const word = d.series.replace(/\(.*?\)/g, '').trim();

  return (
    <section className="drink-stage" data-held={held || undefined} style={{ '--drink-duration': `${DURATION}ms` } as CSSProperties} aria-labelledby="h-drink">
      <div className="container drink-stage__inner">
        <div className="drink-stage__copy" key={d.id}>
          <p className="eyebrow">{t.eyebrow} · {d.series}</p>
          <h2 id="h-drink">{d.name}</h2>
          {d.description && <p className="drink-stage__desc">{d.description}</p>}
          <p className="drink-stage__price">{d.priceLabel ?? (d.price != null ? formatRupiah(d.price) : '')}</p>
          {menuHref && <a className="button" href={menuHref}>{t.fullMenu}</a>}
          {many && (
            <ol className="drink-stage__list" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
              {drinks.map((x, i) => (
                <li key={x.id}>
                  <button type="button" aria-current={i === active ? 'true' : undefined} onClick={() => setActive(i)}>
                    <span>{String(i + 1).padStart(2, '0')}</span>{x.name}
                    {i === active && !still && <b className="drink-stage__timer" key={active} onAnimationEnd={next} />}
                  </button>
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="drink-stage__visual" aria-hidden="true">
          <span className="drink-stage__word" key={`w-${d.id}`}>{word}</span>
          <span className="drink-stage__ring"><span className="drink-stage__orbit" /></span>
          <span className="drink-stage__bubbles">
            {BUBBLES.map(([left, size, delay, dur, gold], i) => (
              <i key={i} data-gold={gold || undefined} style={{ '--l': `${left}%`, '--s': `${size}px`, '--d': `${delay}s`, '--t': `${dur}s` } as CSSProperties} />
            ))}
          </span>
          <span className="drink-stage__cup" key={`c-${d.id}`}>
            <Image src={d.cutout!.src} alt="" width={d.cutout!.width} height={d.cutout!.height} sizes="(min-width: 1024px) 26vw, 60vw" />
          </span>
          <span className="drink-stage__shadow" />
        </div>
      </div>
    </section>
  );
}
