import localFont from "next/font/local";

/** Anton, huruf judul sampul. Terpisah dari temanya karena beranda juga memakainya. */
export const masthead = localFont({
  src: "../../public/fonts/anton.woff2",
  display: "swap",
  variable: "--font-anton",
});
