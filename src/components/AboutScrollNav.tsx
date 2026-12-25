'use client';
import { useEffect, useRef, useState } from 'react';

type Section = { id: string; label: string };

/**
 * Scroll-spy for the Tentang Kami page. Each item has a thin bar that fills as its
 * section is read; the item whose section crosses the reading line is highlighted.
 * Desktop: sticky side list. Mobile: sticky horizontal strip under the header.
 */
export default function AboutScrollNav({ sections, label }: { sections: readonly Section[]; label: string }) {
  const [progress, setProgress] = useState<number[]>(() => sections.map(() => 0));
  const [active, setActive] = useState(0);
  const stripRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * 0.35; // reading line, 35% from the top
      const els = sections.map((s) => document.getElementById(s.id));
      const next = els.map((el) => {
        if (!el) return 0;
        const r = el.getBoundingClientRect();
        return Math.min(1, Math.max(0, (line - r.top) / Math.max(1, r.height)));
      });
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) next[next.length - 1] = 1; // a short last section never crosses the line on its own
      let idx = 0;
      els.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= line) idx = i; });
      if (atBottom) idx = els.length - 1;
      setProgress(next);
      setActive(idx);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [sections]);

  // keep the active pill visible in the mobile strip
  useEffect(() => {
    const strip = stripRef.current;
    const item = strip?.children[active] as HTMLElement | undefined;
    if (strip && item && strip.scrollWidth > strip.clientWidth) {
      strip.scrollTo({ left: item.offsetLeft - strip.offsetLeft - (strip.clientWidth - item.offsetWidth) / 2, behavior: 'smooth' }); // keep active item centred
    }
  }, [active]);

  return (
    <nav aria-label={label} className="scroll-nav">
      <ul ref={stripRef}>
        {sections.map((s, i) => (
          <li key={s.id} data-state={i === active ? 'active' : progress[i] >= 1 ? 'done' : 'todo'}>
            <a href={`#${s.id}`} aria-current={i === active ? 'location' : undefined}>
              <span className="scroll-nav__index">{String(i + 1).padStart(2, '0')}</span>
              <span className="scroll-nav__label">{s.label}</span>
            </a>
            <span className="scroll-nav__bar" aria-hidden="true">
              <span style={{ transform: `scaleX(${progress[i]})` }} />
            </span>
          </li>
        ))}
      </ul>
    </nav>
  );
}
