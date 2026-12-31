"use client";

import { getImageProps } from "next/image";
import type { ComponentProps } from "react";

import { CurtainLink } from "@/features/pemilihan-ketua/curtain-link";
import { masthead } from "@/features/pemilihan-ketua/masthead-font";
import {
  buildPicture,
  buildSheet,
  buildWord,
  buildWordSheet,
  div,
  findCover,
  GLIDE,
  move,
  pause,
  SETTLE,
  speedUpOnTap,
  wakeCover,
  watchDetour,
} from "@/features/pemilihan-ketua/paper-screen";
import mata from "@/public/pemilihan/pilihan-mata.webp";
import kertas1 from "@/public/pemilihan/sampul-kertas-1.webp";
import kertas2 from "@/public/pemilihan/sampul-kertas-2.webp";
import kertas3 from "@/public/pemilihan/sampul-kertas-3.webp";
import paku from "@/public/pemilihan/aturan-paku.webp";
import kusut from "@/public/pemilihan/kertas-kusut.webp";
import latar from "@/public/pemilihan/sampul-latar.webp";
import orang from "@/public/pemilihan/sampul-orang.webp";

/**
 * Pintu masuk ke halaman pemilihan. Tiga lembar kertas sobek naik bertumpuk: krem
 * "Satu" dengan surat suara tercoblos, hitam "Suara" dengan mata yang juga ada di sampul,
 * lalu merah berisi judul. Lembar merahnya sudah seletak dengan
 * sampul, jadi halamannya berganti di baliknya tanpa terlihat, lalu orangnya naik.
 *
 * Semua geraknya hanya `transform` dan `opacity`, supaya tetap mulus walaupun halaman
 * berikutnya sedang disiapkan. Layarnya dibuat langsung di `body`, supaya tetap hidup
 * saat halamannya berganti. Ketukan di layar ini mempercepat geraknya.
 */

/** Jeda antarlembar dan lama satu lembar naik. */
const BEAT = 1150;
const RISE = 1400;
/** Lembar merah dengan ukuran dan letak judul yang sama dengan EditorialCover. */
function buildPoster(word: string) {
  const sheet = buildSheet(3, "bg-red-main md:inset-x-0", "fill-red-main", "md:hidden");
  sheet.classList.add("mx-auto", "md:max-w-2xl");
  // Di desktop sampulnya mulai di bawah kepala halaman.
  const bar = document.querySelector<HTMLElement>("header.sticky");
  if (bar?.offsetHeight) sheet.style.top = `${bar.offsetHeight + 24}px`;

  const paper = document.createElement("img");
  paper.src = latar.src;
  paper.alt = "";
  paper.className = "absolute inset-0 size-full object-cover";
  const small = document.createElement("p");
  small.className = "text-[max(0.8125rem,3.2cqw)] leading-tight font-bold";
  small.textContent = "\u00a0";
  const { line, letters } = buildWord(word, "text-paper");
  const cover = div(
    "@container relative font-profil md:h-full max-md:h-[calc(100svh)]",
    paper,
    // Tempat tombol kembali ke portal di sampul.
    div("relative bg-ink pt-[env(safe-area-inset-top)]", div("h-11")),
    div("relative px-[4.5cqw] pt-[3.5cqw]", small, line),
  );
  sheet.append(cover);
  return { sheet, letters, line, cover };
}

/** Gambar dan huruf sampul diambil begitu tombolnya disentuh. */
let warmed = false;
function warm() {
  if (warmed) return;
  warmed = true;
  for (const { src } of [latar, kusut, paku, mata]) new Image().src = src;
  for (const src of [latar, orang, kertas1, kertas2, kertas3]) {
    // Ukurannya sama dengan di EditorialCover, supaya berkas yang sama terpakai lagi.
    const { props } = getImageProps({ src, alt: "", sizes: "(min-width: 1024px) 640px, 100vw" });
    const img = new Image();
    img.sizes = props.sizes ?? "";
    img.srcset = props.srcSet ?? "";
  }
  void document.fonts.load(`40px ${masthead.style.fontFamily}`).catch(() => {});
}

async function enter(link: HTMLElement, path: string, word: string, go: () => void) {
  const root = document.documentElement;
  const detoured = watchDetour();
  // Sobekan kertas di sampul menunggu sampai orangnya naik.
  root.dataset.tirai = "";
  warm();

  const one = buildWordSheet("Satu", 1, "bg-cream", "fill-cream", "text-red-main", "mix-blend-multiply opacity-15", buildPicture(paku.src, "-mt-[7vw] w-[min(62vw,36svh)] md:-mt-10"));
  const two = buildWordSheet("Suara", 2, "bg-ink", "fill-ink", "text-cream", "mix-blend-screen opacity-10", buildPicture(mata.src, "-mt-[5vw] w-[min(96vw,64svh)] md:-mt-8"));
  const poster = buildPoster(word);
  const veil = div("absolute inset-0 bg-ink opacity-0");
  const screen = div(
    `editorial ${masthead.variable} fixed inset-0 z-100 touch-none overflow-clip bg-transparent!`,
    veil,
    one.sheet,
    two.sheet,
    poster.sheet,
  );
  screen.ariaHidden = "true";

  // Jeda ikut dipercepat bila layarnya diketuk, karena dihitung sebagai animasi juga.
  const wait = (ms: number) => screen.animate(null, ms).finished;
  speedUpOnTap(screen);

  try {
    // Lembarnya digambar dulu di bawah layar, supaya frame pertamanya tidak tersendat.
    for (const { sheet } of [one, two, poster]) sheet.style.transform = "translateY(130%)";
    document.body.append(screen);
    void link.animate([{ scale: "1" }, { scale: "0.95" }, { scale: "1" }], { duration: 260, easing: "ease-out" });
    await Promise.race([document.fonts.load(`40px ${masthead.style.fontFamily}`).catch(() => {}), pause(200)]);

    const climb = (sheet: Element, tilt: number, delay: number) =>
      move(sheet, [{ transform: `translateY(118%) rotate(${tilt}deg)` }, { transform: "none" }], RISE, GLIDE, delay);
    const spell = (letters: Element[], delay: number) =>
      letters.forEach((letter, i) =>
        move(letter, [{ transform: "translateY(110%)" }, { transform: "none" }], 900, SETTLE, delay + i * 50),
      );

    // Letak judul setelah mendarat, diukur sebelum lembarnya bergerak.
    const homeOf = (el: Element) => {
      const [a, b] = [el.getBoundingClientRect(), poster.sheet.getBoundingClientRect()];
      return [a.left, a.top - b.top + poster.sheet.offsetTop];
    };
    const home = homeOf(poster.line);
    one.fit();
    two.fit();
    void move(veil, [{ opacity: 0 }, { opacity: 0.6 }], RISE, "ease-out");
    void climb(one.sheet, 6, 0);
    void climb(two.sheet, -6, BEAT);
    void climb(poster.sheet, 5, BEAT * 2);
    spell(one.letters, 420);
    spell(two.letters, BEAT + 520);
    spell(poster.letters, BEAT * 2 + 640);
    // Surat suaranya berayun masuk; matanya meluncur dari samping.
    void move(
      one.picture,
      [{ transform: "translateY(70%) rotate(-16deg)" }, { transform: "rotate(-3deg)" }],
      1300,
      SETTLE,
      520,
    );
    void move(
      two.picture,
      [{ transform: "translateX(115%) rotate(9deg)" }, { transform: "rotate(-3deg)" }],
      1300,
      SETTLE,
      BEAT + 560,
    );
    // Isi lembar terus membesar pelan supaya tidak pernah diam, lalu terdorong lembar berikutnya.
    void move(one.drift, [{ scale: 1 }, { scale: 1.08 }], BEAT + RISE, "linear");
    void move(two.drift, [{ scale: 1 }, { scale: 1.08 }], BEAT + RISE, "linear", BEAT);
    void move(one.drift, [{ transform: "none" }, { transform: "translateY(-30%)" }], RISE, GLIDE, BEAT);
    // Di desktop posternya tidak selebar layar, jadi isi di belakangnya didorong sampai keluar.
    void move(two.drift, [{ transform: "none" }, { transform: "translateY(-105%)" }], RISE, GLIDE, BEAT * 2);
    // Ujung geraknya nyaris diam; isi sampul mulai naik di situ supaya tidak ada jeda kosong.
    const landed = wait(BEAT * 2 + RISE + 200);

    // Halamannya mulai disiapkan begitu layar tertutup.
    await wait(RISE);
    go();
    const cover = await findCover(path, detoured);

    if (cover) {
      await landed;
      const target = cover.querySelector("[data-judul]");
      if (target?.textContent?.trim().toLowerCase() === word.toLowerCase()) {
        const { left, top } = target.getBoundingClientRect();
        const [x, y] = [left - home[0], top - home[1]];
        if (Math.hypot(x, y) > 1) {
          void move(poster.cover, [{ transform: "none" }, { transform: `translate(${x}px, ${y}px)` }], 300, SETTLE);
        }
      }
      wakeCover(cover);
      setTimeout(() => delete root.dataset.tirai, 850);
    }
    await move(screen, [{ opacity: 1 }, { opacity: 0 }], 550, "ease-in-out");
  } finally {
    screen.remove();
    setTimeout(() => delete root.dataset.tirai, 850);
  }
}

export function PortalLink({
  href = "/home/pemilihan",
  word = "Pemilihan",
  ...props
}: Omit<ComponentProps<typeof CurtainLink>, "href" | "play" | "warm"> & {
  href?: string;
  /** Kata pertama judul sampul yang dituju. */
  word?: string;
}) {
  return <CurtainLink {...props} href={href} warm={warm} play={(link, go) => enter(link, href, word, go)} />;
}
