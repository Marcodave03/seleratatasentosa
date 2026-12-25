/**
 * Typeface — Sushi Tei Group uses Gilroy (Radomir Tinkov), one sans family for everything,
 * weights 300 / 400 / 500 / 700 / 800 / 900.
 *
 * Gilroy is a commercial font, so it can't be copied from their site. Until a licence is bought,
 * Plus Jakarta Sans (free, geometric, very close in proportions) stands in.
 *
 * To switch to licensed Gilroy:
 *   1. Put the .woff2 files in src/fonts/gilroy/ (Gilroy-Light, -Regular, -Medium, -Bold, -ExtraBold).
 *   2. Replace the export below with:
 *
 *   import localFont from 'next/font/local';
 *   export const sans = localFont({
 *     variable: '--font-sans', display: 'swap',
 *     src: [
 *       { path: '../fonts/gilroy/Gilroy-Light.woff2', weight: '300' },
 *       { path: '../fonts/gilroy/Gilroy-Regular.woff2', weight: '400' },
 *       { path: '../fonts/gilroy/Gilroy-Medium.woff2', weight: '500' },
 *       { path: '../fonts/gilroy/Gilroy-Bold.woff2', weight: '700' },
 *       { path: '../fonts/gilroy/Gilroy-ExtraBold.woff2', weight: '800' },
 *     ],
 *   });
 */
import { Plus_Jakarta_Sans } from 'next/font/google';

export const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});
