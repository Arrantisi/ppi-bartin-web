import localFont from "next/font/local";

import { masthead } from "@/features/pemilihan-ketua/masthead-font";

// Huruf judul buatan sendiri; sumbernya scripts/huruf-pemilihan.py.
const poster = localFont({
  src: "../../public/fonts/pemilihan-judul.woff2",
  display: "swap",
  variable: "--font-judul",
  adjustFontFallback: false,
});

// TeX Gyre Adventor, versi bebas Avant Garde (public/fonts/adventor-LICENSE.txt).
const text = localFont({
  src: [
    { path: "../../public/fonts/adventor-regular.woff2", weight: "400" },
    { path: "../../public/fonts/adventor-bold.woff2", weight: "700" },
  ],
  display: "swap",
  variable: "--font-adventor",
});

// Teks isi halaman pemilihan; judulnya Anton.
const profile = localFont({
  src: [
    { path: "../../public/fonts/instrument-sans-regular.woff2", weight: "400" },
    { path: "../../public/fonts/instrument-sans-bold.woff2", weight: "700" },
  ],
  display: "swap",
  variable: "--font-instrument",
});

/**
 * Kelas tema editorial (lihat `.editorial` di globals.css) beserta fontnya.
 * Pasang juga di isi dialog, karena dialog dirender di luar layout ini.
 */
export const editorialTheme = `editorial ${poster.variable} ${text.variable} ${masthead.variable} ${profile.variable}`;
