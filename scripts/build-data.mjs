// Expand the hand-transcribed data in docs/data into the app's data files and Markdown docs.
// Usage: node scripts/build-data.mjs   (runs automatically before `npm run build`? no — run it after editing docs/data)
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';

const read = async (f) => JSON.parse(await fs.readFile(f, 'utf8'));
const company = await read('docs/data/company.json');
const brands = await read('docs/data/brands.json');
const { menus: rawMenus } = await read('docs/data/menus.json');
// Research provenance lives in a local, gitignored file (not in the public repo); optional.
const provenance = existsSync('docs/data/provenance.local.json') ? await read('docs/data/provenance.local.json') : { menus: {} };

export const slugify = (s) => s.toLowerCase()
  .replace(/½/g, 'setengah').replace(/\(.*?\)/g, ' ').replace(/&/g, ' dan ')
  .normalize('NFKD').replace(/[^\w\s-]/g, ' ').trim().replace(/[\s_-]+/g, '-');

// Name variants across branches -> photo slug in public/images/menu/gadang
const PHOTO_ALIAS = {
  'rendang-daging-1-porsi': 'rendang-daging', 'rendang-daging-setengah-kg': 'rendang-daging', 'rendang-daging-1-kg': 'rendang-daging',
  'rendang-1-2-kilo': 'rendang-daging', 'rendang-1-kilo': 'rendang-daging',
  'gulai-kepala-kakap': 'gulai-kepala-ikan-kakap', 'gulai-ikan-kepala-kakap': 'gulai-kepala-ikan-kakap', 'ikan-bilis-sambal-ijo': null,
  'gulai-daun-singkong-tumbuk': 'gulai-daun-singkong-tumbuk', 'terong-sambalado-terong-utuh': 'terong-sambalado',
  'es-teh-tarik': 'teh-tarik', 'teh-tawar-free-refill': 'teh-tawar', 'puding-srikaya': 'pudding-srikaya',
  'kopi-susu-gula-aren': 'es-kopi-susu-gula-aren', 'sunkist': 'sunkist-potong', 'buah-potong-campur-semangka-melon-nanas': 'buah-potong-campur',
  'rancak-cilik-ayam-pop': 'ayam-pop', 'rancak-cilik-ayam-goreng': 'ayam-goreng', 'rancak-cilik-telur-barendo': 'telur-barendo',
};
function photoFor(slug) {
  const key = slug in PHOTO_ALIAS ? PHOTO_ALIAS[slug] : slug;
  if (!key) return null;
  const path = `/images/menu/gadang/${key}.webp`;
  return existsSync('public' + path) ? path : null;
}

const rupiah = (k) => Math.round(Number(k) * 1000);
const BADGES = { chef: "Chef's Recommendation", new: 'Menu Baru', soon: 'Segera Hadir', bestseller: 'Best Seller' };

const menus = rawMenus.map((m) => {
  const seen = new Map();
  const sections = m.sections.map((s) => ({
    id: slugify(s.title),
    title: s.title,
    note: s.note ?? null,
    isPackage: Boolean(s.package),
    items: s.items.map(([name, price, flags = '', description = null]) => {
      let slug = slugify(name);
      const n = seen.get(slug) ?? 0; seen.set(slug, n + 1);
      const id = n ? `${slug}-${n + 1}` : slug;
      let prices = null, priceLabel = null, value = null;
      if (typeof price === 'string') {
        prices = price.split('/').map((p) => rupiah(p.trim()));
        value = Math.min(...prices);
      } else if (price != null) value = rupiah(price);
      if (prices) priceLabel = prices.map((p) => 'Rp' + p.toLocaleString('id-ID')).join(' / ');
      const isGadang = m.brand === 'gadang-barubah';
      const image = isGadang ? photoFor(slug) : null;
      return {
        id, slug, name, price: value, prices, priceLabel,
        badges: flags.split(',').map((f) => f.trim()).filter(Boolean),
        description,
        image: image ?? s.image ?? null,
        imageKind: image ? 'product' : s.image ? 'category' : null,
      };
    }),
  }));
  const items = sections.flatMap((s) => s.items);
  return { ...m, sections, stats: { items: items.length, withPhoto: items.filter((i) => i.imageKind === 'product').length } };
});

await fs.mkdir('src/data', { recursive: true });
await fs.writeFile('src/data/company.json', JSON.stringify(company, null, 2));
const publicBrands = brands;
const publicMenus = menus;
await fs.writeFile('src/data/brands.json', JSON.stringify(publicBrands, null, 2));
await fs.writeFile('src/data/menus.json', JSON.stringify(publicMenus, null, 2));

// ---------- Markdown docs ----------
const fmt = (i) => i.priceLabel ?? (i.price != null ? 'Rp' + i.price.toLocaleString('id-ID') : '—');
const badge = (i) => i.badges.map((b) => BADGES[b] ?? b).join(', ');
function menuMd(m) {
  let md = `## ${m.title}\n\nLokasi: ${m.location}  \n${provenance.menus[m.slug] ? `Sumber: [${provenance.menus[m.slug].label}](${provenance.menus[m.slug].url})  \n` : ""}Jumlah item: ${m.stats.items} (foto produk: ${m.stats.withPhoto})\n\n`;
  for (const n of m.notes) md += `> ${n}\n`;
  for (const s of m.sections) {
    md += `\n### ${s.title}${s.isPackage ? ' — paket' : ''}\n\n${s.note ? s.note + '\n\n' : ''}| Nama | Harga | Keterangan | Foto |\n| --- | --- | --- | --- |\n`;
    for (const i of s.items) {
      const img = i.image ? (i.imageKind === 'product' ? `[foto](../public${i.image})` : `kategori`) : '—';
      md += `| ${i.name} | ${fmt(i)} | ${[badge(i), i.description].filter(Boolean).join(' — ') || '—'} | ${img} |\n`;
    }
  }
  return md + '\n';
}
const byBrand = (b) => menus.filter((m) => m.brand === b);
const g = brands.find((b) => b.slug === 'gadang-barubah');
const t = brands.find((b) => b.slug === 'tianlala');

await fs.writeFile('docs/menu-gadang-barubah.md',
  `# Menu Gadang Barubah\n\n_Dibuat otomatis oleh scripts/build-data.mjs dari docs/data/menus.json. Jangan edit manual._\n\n${g.summary}\n\n` +
  `**Outlet**\n\n${g.outlets.map((o) => `- ${o.name} — ${[o.street, o.district, o.city, o.region, o.postalCode].filter(Boolean).join(', ')}${o.hours ? ` (${o.hours})` : ''}`).join('\n')}\n\n` +
  byBrand('gadang-barubah').map(menuMd).join('\n'));

await fs.writeFile('docs/menu-tianlala.md',
  `# Menu Tianlala\n\n_Dibuat otomatis oleh scripts/build-data.mjs dari docs/data/menus.json. Jangan edit manual._\n\n${t.summary}\n\n` +
  `**Outlet**: ${t.outlets.map((o) => `${o.name}, ${o.street}, ${o.district}, ${o.city} ${o.postalCode} (${o.hours})`).join('; ')}\n\n` +
  `**Best seller (poster)**: ${t.highlights.map((h, i) => `TOP ${i + 1} ${h}`).join(' · ')}\n\n` +
  `**Paket**: Bucket Series 1 liter — Fresh Fruit Tea Bucket & Happy Family Bucket (Rp26.000). Paket promo lain tidak ditemukan pada sumber.\n\n` +
  `Foto: poster per kategori (bukan foto per produk) di public/images/menu/tianlala/.\n\n` +
  byBrand('tianlala').map(menuMd).join('\n'));

const c = company;
await fs.writeFile('docs/company-profile.md', `# ${c.name}

_Dibuat otomatis oleh scripts/build-data.mjs dari docs/data/company.json.${provenance.company ? ` Sumber: ${provenance.company}` : ""}_

**${c.tagline}** — ${c.headline}

${c.intro}

${c.stats.map((s) => `- **${s.value}** ${s.label}`).join('\n')}

## Tentang Kami — ${c.aboutHeading}

${c.about.join('\n\n')}

**Visi** — ${c.vision}

**Misi** — ${c.mission}

## Cakupan Bidang Usaha

${c.businessFields.intro}

${c.businessFields.items.map((i) => `- **${i.title}** — ${i.description}`).join('\n')}

## Unit Usaha

${brands.map((b) => `### ${b.name}\n\n${b.category} · ${b.tagline}\n\n${b.summary}\n\n${b.outlets.map((o) => `- ${o.name}: ${[o.street, o.district, o.city, o.region, o.postalCode].filter(Boolean).join(', ')}${o.hours ? ` — ${o.hours}` : ''}${o.services?.length ? ` — ${o.services.join(', ')}` : ''}`).join('\n')}\n\n${b.kbli}`).join('\n\n')}

## Legalitas

${c.legal.intro}

| Data | Nilai | Keterangan |
| --- | --- | --- |
${c.legal.items.map((i) => `| ${i.label} | ${i.value} | ${i.note} |`).join('\n')}

## Kontak

${c.contact.intro}

- Alamat kantor pusat: ${c.contact.address.full}
- Telepon / WhatsApp: ${c.contact.phone}
- Email: ${c.contact.email}
- Topik formulir: ${c.contact.topics.join(', ')}
`);

console.log(menus.map((m) => `${m.slug}: ${m.stats.items} item, ${m.stats.withPhoto} foto`).join('\n'));
const unused = (await fs.readdir('public/images/menu/gadang')).filter((f) => !menus.some((m) => m.sections.some((s) => s.items.some((i) => i.image?.endsWith('/' + f)))));
if (unused.length) console.log('Foto belum terpakai:', unused.join(', '));
