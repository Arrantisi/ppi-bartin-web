"use client";

import { IconArrowLeft } from "@tabler/icons-react";

import { CurtainLink } from "@/features/pemilihan-ketua/curtain-link";
import { masthead } from "@/features/pemilihan-ketua/masthead-font";
import {
  buildPicture,
  buildSheet,
  buildWordSheet,
  div,
  GLIDE,
  move,
  pause,
  SETTLE,
  speedUpOnTap,
  watchDetour,
} from "@/features/pemilihan-ketua/paper-screen";
import buket from "@/public/pemilihan/aturan-mekar.webp";
import kusut from "@/public/pemilihan/kertas-kusut.webp";
import mata from "@/public/pemilihan/pilihan-mata.webp";

/**
 * Jalan pulang ke portal, kebalikan dari portal-link.tsx: lembar kertasnya turun dari
 * atas. Hitam "Sampai", krem "Jumpa", lalu selembar berwarna latar portal dengan logo
 * PPI. Lembar terakhir itu menyatu dengan halamannya, lalu isi portal naik satu per satu.
 */

const LOGO = "/logo-ppi-webp.webp";
/** Jeda antarlembar dan lama satu lembar turun. */
const BEAT = 950;
const FALL = 1300;
const PATIENCE = 8000;

function warm() {
  for (const src of [kusut.src, mata.src, buket.src, LOGO]) new Image().src = src;
}

/** Tunggu beranda portal terpasang. */
async function findPortal(detoured: () => boolean) {
  const until = performance.now() + PATIENCE;
  while (performance.now() < until) {
    await pause(50);
    if (detoured()) return false;
    if (location.pathname === "/home" && document.getElementById("home-greeting-heading")) return true;
  }
  return false;
}

/** Isi portal naik berurutan, lalu navigasinya menyusul dari bawah. */
function wakePortal() {
  const rise = (el: Element, from: string, delay: number) =>
    el.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: "none" }], {
      duration: 1000,
      delay,
      easing: SETTLE,
      fill: "backwards",
    });
  document
    .querySelectorAll("main > *")
    .forEach((el, i) => rise(el, "translateY(3.5rem)", 150 + Math.min(i, 4) * 130));
  document.querySelectorAll("nav.fixed").forEach((el) => rise(el, "translateY(160%)", 500));
}

async function leave(link: HTMLElement, go: () => void) {
  const root = document.documentElement;
  const detoured = watchDetour();
  root.dataset.tirai = "";
  warm();

  const one = buildWordSheet("Sampai", 4, "bg-ink", "fill-ink", "text-cream", "mix-blend-screen opacity-10", buildPicture(buket.src, "-mt-[2vw] w-[min(66vw,38svh)] md:-mt-3"), true);
  const two = buildWordSheet("Jumpa", 5, "bg-cream", "fill-cream", "text-red-main", "mix-blend-multiply opacity-15", buildPicture(mata.src, "-mt-[4vw] w-[min(92vw,60svh)] md:-mt-6"), true);
  const last = buildSheet(6, "bg-landing-bg", "fill-landing-bg", "", true);
  // Tema pemilihan mengosongkan warna latar portal, jadi diambil dari akarnya.
  last.style.setProperty("--landing-bg", getComputedStyle(root).getPropertyValue("--landing-bg"));
  const logo = buildPicture(LOGO, "aspect-square w-[min(44vw,11rem)] rounded-full bg-cream object-contain p-[min(8vw,2rem)]");
  last.append(div("absolute inset-0 grid place-items-center", logo));

  const screen = div(
    `editorial ${masthead.variable} fixed inset-0 z-100 touch-none overflow-clip bg-transparent!`,
    one.sheet,
    two.sheet,
    last,
  );
  screen.ariaHidden = "true";
  const wait = (ms: number) => screen.animate(null, ms).finished;
  speedUpOnTap(screen);

  try {
    for (const sheet of [one.sheet, two.sheet, last]) sheet.style.transform = "translateY(-130%)";
    document.body.append(screen);
    void link.animate([{ scale: "1" }, { scale: "0.97" }, { scale: "1" }], { duration: 260, easing: "ease-out" });
    await Promise.race([document.fonts.load(`40px ${masthead.style.fontFamily}`).catch(() => {}), pause(200)]);
    one.fit();
    two.fit();

    const fall = (sheet: Element, tilt: number, delay: number) =>
      move(sheet, [{ transform: `translateY(-118%) rotate(${tilt}deg)` }, { transform: "none" }], FALL, GLIDE, delay);
    const spell = (letters: Element[], delay: number) =>
      letters.forEach((letter, i) =>
        move(letter, [{ transform: "translateY(-110%)" }, { transform: "none" }], 850, SETTLE, delay + i * 45),
      );
    void fall(one.sheet, -5, 0);
    void fall(two.sheet, 5, BEAT);
    void fall(last, -4, BEAT * 2);
    spell(one.letters, 480);
    spell(two.letters, BEAT + 480);
    void move(one.picture, [{ transform: "translateY(-60%) rotate(14deg)" }, { transform: "rotate(-8deg)" }], 1200, SETTLE, 520);
    void move(two.picture, [{ transform: "translateX(-115%) rotate(-9deg)" }, { transform: "rotate(3deg)" }], 1200, SETTLE, BEAT + 500);
    // Isinya membesar pelan, lalu terdorong ke bawah oleh lembar berikutnya.
    for (const [i, { drift }] of [one, two].entries()) {
      void move(drift, [{ scale: 1 }, { scale: 1.07 }], BEAT + FALL, "linear", BEAT * i);
      void move(drift, [{ transform: "none" }, { transform: "translateY(30%)" }], FALL, GLIDE, BEAT * (i + 1));
    }
    void move(logo, [{ opacity: 0, transform: "translateY(-45%) scale(0.7)" }, { opacity: 1, transform: "none" }], 1100, SETTLE, BEAT * 2 + 620);
    const landed = wait(BEAT * 2 + FALL + 450);

    // Halamannya diganti begitu layar tertutup lembar pertama.
    await wait(FALL);
    go();
    if (!(await findPortal(detoured))) {
      await move(screen, [{ opacity: 1 }, { opacity: 0 }], 500, "ease-in-out");
      return;
    }
    await landed;
    wakePortal();

    // Lembar terakhir sudah menutup keduanya, dan sebentar lagi memudar.
    one.sheet.remove();
    two.sheet.remove();

    // Di desktop logonya terbang ke tempatnya di kepala halaman.
    const home = document.querySelector("header.sticky a img")?.getBoundingClientRect();
    const from = logo.getBoundingClientRect();
    const target = home?.width
      ? `translate(${home.left + home.width / 2 - from.left - from.width / 2}px, ${home.top + home.height / 2 - from.top - from.height / 2}px) scale(${home.width / from.width})`
      : "translateY(-60%) scale(0.8)";
    void move(logo, [{ transform: "none" }, { transform: target }], 850, GLIDE);
    if (!home?.width) void move(logo, [{ opacity: 1 }, { opacity: 0 }], 450, "ease-out");
    await move(last.firstElementChild!, [{ opacity: 1 }, { opacity: 0 }], 650, "ease-in-out", 0).then(() => wait(200));
  } finally {
    screen.remove();
    delete root.dataset.tirai;
  }
}

/** Satu-satunya jalan keluar halaman pemilihan di HP, di tepi atas sampul. */
export function PortalExit() {
  return (
    <CurtainLink
      href="/home"
      warm={warm}
      play={leave}
      className="group/pulang relative z-10 block bg-ink pt-[env(safe-area-inset-top)] text-cream -outline-offset-6 transition-colors duration-300 hover:bg-cream hover:text-ink focus-visible:outline-3 focus-visible:outline-current"
    >
      <span className="flex h-11 items-center gap-2 px-[4.5cqw] text-base font-bold">
        <IconArrowLeft
          className="size-5 transition-transform duration-300 ease-out group-hover/pulang:-translate-x-1"
          stroke={2.5}
          aria-hidden
        />
        Kembali ke portal PPI
      </span>
    </CurtainLink>
  );
}
