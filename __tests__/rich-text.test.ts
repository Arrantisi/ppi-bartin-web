import { describe, expect, it } from "vitest";

import {
  isRichTextEmpty,
  looksLikeHtml,
  plainTextToHtml,
  toRichTextHtml,
} from "../utils/rich-text";

describe("isRichTextEmpty", () => {
  it("menganggap output Tiptap kosong sebagai kosong", () => {
    expect(isRichTextEmpty("<p></p>")).toBe(true);
    expect(isRichTextEmpty("<p> </p><p><br></p>")).toBe(true);
    expect(isRichTextEmpty("")).toBe(true);
    expect(isRichTextEmpty(null)).toBe(true);
  });

  it("tidak kosong bila ada teks", () => {
    expect(isRichTextEmpty("<p>Halo</p>")).toBe(false);
    expect(isRichTextEmpty("teks lama")).toBe(false);
  });
});

describe("looksLikeHtml", () => {
  it("mendeteksi HTML vs teks biasa", () => {
    expect(looksLikeHtml("<p>x</p>")).toBe(true);
    expect(looksLikeHtml("nilai 3 < 5 dan 6 > 2")).toBe(false);
    expect(looksLikeHtml("1. Satu\n2. Dua")).toBe(false);
  });
});

describe("plainTextToHtml / toRichTextHtml", () => {
  it("membungkus tiap baris menjadi paragraf dan meng-escape HTML", () => {
    expect(plainTextToHtml("1. Satu\n\n2. <b>Dua</b>")).toBe(
      "<p>1. Satu</p><p>2. &lt;b&gt;Dua&lt;/b&gt;</p>",
    );
  });

  it("membiarkan HTML apa adanya dan mengubah teks lama", () => {
    expect(toRichTextHtml("<ul><li>a</li></ul>")).toBe("<ul><li>a</li></ul>");
    expect(toRichTextHtml("baris 1\nbaris 2")).toBe("<p>baris 1</p><p>baris 2</p>");
    expect(toRichTextHtml(null)).toBe("");
  });
});
