// Pure helpers untuk konten rich text (HTML dari Tiptap).
// Tidak bergantung pada DOM, aman dipakai di server, client, dan Zod schema.
// - Ubah HTML -> teks polos: pakai `stripHtml` dari `utils/meta-description.ts`.
// - Sanitasi HTML: `utils/sanitize-rich-text.ts` (memakai DOMPurify).
// Unit tests: __tests__/rich-text.test.ts

import { stripHtml } from "./meta-description";

const HTML_TAG_PATTERN = /<\/?[a-z][a-z0-9]*\b[^>]*>/i;

const escapeHtml = (text: string): string =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** true bila string berisi tag HTML (bukan teks biasa). */
export function looksLikeHtml(value: string): boolean {
  return HTML_TAG_PATTERN.test(value);
}

/** true bila konten kosong, termasuk output Tiptap kosong seperti `<p></p>`. */
export function isRichTextEmpty(html: string | null | undefined): boolean {
  return stripHtml(html) === "";
}

/** Bungkus teks biasa (data lama) menjadi paragraf HTML yang sudah di-escape. */
export function plainTextToHtml(text: string): string {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => `<p>${escapeHtml(line)}</p>`)
    .join("");
}

/**
 * Normalisasi nilai field rich text: HTML dibiarkan, teks biasa (data lama
 * sebelum rich text) diubah menjadi paragraf agar baris barunya tetap terjaga.
 */
export function toRichTextHtml(value: string | null | undefined): string {
  if (!value) return "";
  return looksLikeHtml(value) ? value : plainTextToHtml(value);
}
