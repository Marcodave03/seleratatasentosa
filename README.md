# PT Selera Tata Sentosa — Company Profile

Website company profile grup F&B **PT Selera Tata Sentosa**, rumah bagi dua brand:

- **Tian Lala** — modern tea, ice cream & dessert bar (Trans Studio Mall Cibubur)
- **Gadang Barubah** — restoran Padang autentik (Puri Indah, Jakarta Barat)

Dibangun dengan **Next.js 16 (App Router)**, React 19 dan TypeScript. Semua halaman di-generate statis dan siap di-deploy ke Vercel. Tersedia dalam **Bahasa Indonesia dan English**.

## Fitur

- Hero carousel layar penuh (ganti otomatis 4,5 detik, klik bar untuk lanjut)
- Spotlight minuman signature Tian Lala dengan foto cut-out
- Halaman brand, menu lengkap dengan harga, pencarian dan filter kategori
- Gambar default yang rapi untuk menu yang belum punya foto
- Halaman Tentang Kami satu halaman dengan navigasi progres scroll
- Halaman Legalitas yang detail (NIB, KBLI, status PMDN)
- Formulir kontak yang dikirim lewat WhatsApp
- Toggle bahasa **ID / EN** di navbar
- Halaman 404 dua bahasa
- Animasi hover dan scroll-reveal; tema putih, hitam `#212121`, aksen emas `#d4af37`

## Menjalankan di lokal

Butuh Node.js 22 atau lebih baru.

```sh
npm install
npm run dev        # http://localhost:3000
npm run build      # build produksi
npm run start      # jalankan hasil build
npm run typecheck
```

## Struktur halaman

| Indonesia | English | Isi |
| --- | --- | --- |
| `/` | `/en` | Beranda: hero, tentang singkat, brand, galeri, hidangan & minuman signature |
| `/tentang` | `/en/tentang` | Profil, visi & misi, bidang usaha, legalitas singkat |
| `/legalitas` | `/en/legalitas` | Detail legalitas perusahaan |
| `/brand` | `/en/brand` | Daftar unit usaha |
| `/brand/[slug]` | `/en/brand/[slug]` | Profil brand: cerita, menu favorit, lokasi outlet |
| `/brand/[slug]/menu` | `/en/brand/[slug]/menu` | Menu lengkap + harga |
| `/kontak` | `/en/kontak` | Alamat, telepon, email, formulir WhatsApp |

## Dua bahasa (i18n)

- Semua halaman berada di `src/app/[lang]/` dengan locale `id` dan `en`.
- Bahasa Indonesia memakai URL tanpa prefix (di-rewrite ke `/id` di `next.config.ts`); English di `/en/...`. URL `/id/...` di-redirect ke versi tanpa prefix.
- Teks antarmuka: [`src/i18n/dictionaries.ts`](src/i18n/dictionaries.ts).
- Konten English (profil, brand, deskripsi menu): [`src/i18n/content-en.ts`](src/i18n/content-en.ts).
- Copy English ditulis ulang agar natural, bukan terjemahan harfiah. Nama hidangan tetap memakai nama aslinya.

## Struktur folder

```
src/
  app/[lang]/     halaman (layout, beranda, brand, menu, tentang, legalitas, kontak, 404)
  components/     header, footer, hero, menu browser, spotlight, form, dll.
  data/           JSON hasil generate (jangan diedit langsung)
  i18n/           konfigurasi locale, kamus UI, konten English
  lib/            akses data, metadata/SEO, JSON-LD, navigasi
docs/data/        sumber data konten (company, brands, menus)
public/images/    foto brand, hero, menu, legalitas
scripts/          build data dan pengolahan gambar
```

## Mengubah konten

Sumber konten ada di `docs/data/*.json`. Setelah mengedit, jalankan:

```sh
npm run data:build     # docs/data → src/data/*.json
```

Jika menambah teks atau menu baru, tambahkan juga versi English-nya di `src/i18n/content-en.ts`.

## SEO

- Metadata per halaman dan per bahasa: title, description, canonical, Open Graph, Twitter card
- `hreflang` (id, en, x-default) di setiap halaman dan di `sitemap.xml`
- OG image otomatis per bahasa dan per brand
- `robots.txt`, `manifest.webmanifest`, ikon
- JSON-LD: `Organization`, `WebSite`, `BreadcrumbList`, `Restaurant` per outlet, `Menu` → `MenuItem` + `Offer`
- `next/image` (AVIF/WebP), font via `next/font`, header keamanan
- **Indexing opt-in**: default `noindex`; preview Vercel tidak pernah diindeks

## Deploy ke Vercel

1. Import repo ini di Vercel (framework Next.js terdeteksi otomatis).
2. Atur environment variables (lihat `.env.example`):
   - `NEXT_PUBLIC_SITE_URL` — domain produksi, `https://…` tanpa slash di akhir
   - `SITE_INDEXABLE=true` — **hanya di Production**, setelah konten disetujui
   - `GOOGLE_SITE_VERIFICATION` (opsional) — untuk Google Search Console
3. Deploy, lalu cek `/robots.txt`, `/sitemap.xml`, dan halaman `/en`.

## Lisensi

Hak cipta © PT Selera Tata Sentosa. Seluruh logo, foto, dan konten merupakan milik perusahaan dan tidak boleh digunakan tanpa izin.
