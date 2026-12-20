import sanitizeHtml from "sanitize-html";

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

const ARTICLE_ALLOWED_TAGS = Array.from(
  new Set([
    ...sanitizeHtml.defaults.allowedTags,
    "h1",
    "h2",
    "img",
    "s",
    "del",
    "u",
    "span",
  ]),
);

/**
 * Sanitasi HTML rich text: hanya paragraf, bold/italic, dan list.
 * Semua atribut (style, class, on*, href) dibuang. Teks biasa (data lama)
 * dibungkus menjadi paragraf terlebih dahulu.
 * Dipakai di server action (sebelum simpan) dan saat render.
 */
export function sanitizeRichText(value: string | null | undefined): string {
  const html = toRichTextHtml(value);
  if (!html) return "";
  return sanitizeHtml(html, {
    allowedTags: BASIC_RICH_TEXT_TAGS,
    allowedAttributes: {},
  });
}

/**
 * Sanitasi HTML artikel (berita & acara): mendukung heading, list, tautan,
 * gambar, tanpa atribut style/font, dan memastikan tautan eksternal aman.
 */
export function sanitizeArticleHtml(html: string): string {
  if (!html) return "";
  return sanitizeHtml(html, {
    allowedTags: ARTICLE_ALLOWED_TAGS,
    allowedAttributes: {
      a: ["href", "name", "target", "rel", "class"],
      img: ["src", "alt", "title", "width", "height", "class"],
      "*": ["class"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    transformTags: {
      a: sanitizeHtml.simpleTransform(
        "a",
        { target: "_blank", rel: "noopener noreferrer" },
        true,
      ),
    },
  });
}
