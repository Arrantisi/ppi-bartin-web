import DOMPurify from "isomorphic-dompurify";

import { toRichTextHtml } from "./rich-text";

/** Tag yang diizinkan untuk rich text profil calon (toolbar "basic"). */
const BASIC_RICH_TEXT_TAGS = [
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "ul",
  "ol",
  "li",
];

/**
 * Sanitasi HTML rich text: hanya paragraf, bold/italic, dan list.
 * Semua atribut (style, class, on*, href) dibuang. Teks biasa (data lama)
 * dibungkus menjadi paragraf terlebih dahulu.
 * Dipakai di server action (sebelum simpan) dan saat render.
 */
export function sanitizeRichText(value: string | null | undefined): string {
  const html = toRichTextHtml(value);
  if (!html) return "";
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: BASIC_RICH_TEXT_TAGS,
    ALLOWED_ATTR: [],
  });
}
