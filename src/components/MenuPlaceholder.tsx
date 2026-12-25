/**
 * Default artwork for a menu item without a photo: a fine line icon for the kind
 * of item inside the same ring + gold dot motif as the drink cards, so the grid
 * stays even. Purely decorative.
 */
type Kind = 'drink' | 'coffee' | 'icecream' | 'cake' | 'bowl' | 'dish';

export function placeholderKind(section: string, name: string): Kind {
  const t = `${section} ${name}`.toLowerCase();
  if (/ice cream|sundae|es krim/.test(t)) return 'icecream';
  if (/coffee|kopi|americano|latte|mocha/.test(t)) return 'coffee';
  if (/dessert|cake|pudding|puding|biscoff|klepon/.test(t)) return 'cake';
  if (/tea|teh|milk|juice|jus|drink|minuman|smoothie|shake|bucket|mineral|lemon|jeruk|kelapa|nangka|timun|yoghurt|yogurt|es /.test(t)) return 'drink';
  if (/sambal|gulai|soto|kuah/.test(t)) return 'bowl';
  return 'dish';
}

const ICONS: Record<Kind, React.ReactNode> = {
  drink: (
    <>
      <path d="M20 22h24l-3 34a4 4 0 0 1-4 3.6H27a4 4 0 0 1-4-3.6L20 22Z" />
      <path d="M18 22h28M35 22l5-14 7-2" />
      <path d="M22.5 34h19" />
      <circle cx="29" cy="45" r="1.6" /><circle cx="35" cy="49" r="1.6" /><circle cx="32" cy="41" r="1.6" />
    </>
  ),
  coffee: (
    <>
      <path d="M16 28h28v14a12 12 0 0 1-12 12h-4a12 12 0 0 1-12-12V28Z" />
      <path d="M44 32h3a6 6 0 0 1 0 12h-4M12 58h40" />
      <path d="M25 12c-2 3 2 5 0 8M32 10c-2 3 2 5 0 8M39 12c-2 3 2 5 0 8" />
    </>
  ),
  icecream: (
    <>
      <path d="M22 30h20l-10 28-10-28Z" />
      <path d="M22 30a10 10 0 0 1 1-12 9 9 0 0 1 18 0 10 10 0 0 1 1 12" />
      <path d="M26 38l9 6M28 44l6 4" />
    </>
  ),
  cake: (
    <>
      <path d="M12 54h40M16 54V36h32v18" />
      <path d="M16 44c4 3 8 3 12 0s8-3 12 0 6 2 8 0" />
      <path d="M32 36V26M32 26c-2-2-2-5 0-7 2 2 2 5 0 7Z" />
    </>
  ),
  bowl: (
    <>
      <path d="M10 32h44a22 22 0 0 1-44 0Z" />
      <path d="M24 54h16" />
      <path d="M26 24c-2-3 2-5 0-8M32 22c-2-3 2-5 0-8M38 24c-2-3 2-5 0-8" />
    </>
  ),
  dish: (
    <>
      <ellipse cx="32" cy="44" rx="24" ry="8" />
      <path d="M14 44a18 18 0 0 1 36 0" />
      <path d="M32 26v-4M28 22h8" />
    </>
  ),
};

export default function MenuPlaceholder({ kind, label }: { kind: Kind; label: string }) {
  return (
    <div className="menu-placeholder" aria-hidden="true">
      <span className="menu-placeholder__ring" />
      <svg viewBox="0 0 64 64" className="menu-placeholder__icon" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        {ICONS[kind]}
      </svg>
      <span className="menu-placeholder__label">{label}</span>
    </div>
  );
}
