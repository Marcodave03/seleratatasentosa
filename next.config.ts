import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
];

const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/images/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    ];
  },
  // Indonesian keeps the unprefixed URLs: /tentang is served by app/[lang] as /id/tentang.
  // These run after public files, _next and metadata routes (sitemap, icons) are matched.
  async rewrites() {
    return [
      { source: '/', destination: '/id' },
      { source: '/:path((?!en(?:/|$)|id(?:/|$)).+)', destination: '/id/:path' },
    ];
  },
  async redirects() {
    return [
      // /id/… is the internal path of the Indonesian pages; the public URL has no prefix.
      { source: '/id', destination: '/', permanent: true },
      { source: '/id/:path*', destination: '/:path*', permanent: true },
      { source: '/menu/:brand', destination: '/brand/:brand/menu', permanent: true },
      { source: '/unit-usaha', destination: '/brand', permanent: true },
      { source: '/hubungi-kami', destination: '/kontak', permanent: true },
      // Tentang Kami is now one scrolling page; the old sub-pages land on their section.
      { source: '/tentang/visi-misi', destination: '/tentang#visi-misi', permanent: true },
      { source: '/tentang/bidang-usaha', destination: '/tentang#bidang-usaha', permanent: true },
      { source: '/tentang/legalitas', destination: '/legalitas', permanent: true },
      // Catering now lives on the Gadang Barubah page.
      { source: '/katering', destination: '/brand/gadang-barubah', permanent: true },
    ];
  },
};

export default config;
