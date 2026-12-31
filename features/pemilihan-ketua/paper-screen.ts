import { mastheadSize } from "@/features/pemilihan-ketua/poster";
import kusut from "@/public/pemilihan/kertas-kusut.webp";

/**
 * Lembar kertas sobek untuk peralihan halaman, dipakai portal-link.tsx, portal-exit.tsx,
 * dan reopen-link.tsx. Dibuat langsung di `body`, supaya tetap hidup saat halamannya berganti.
 */

export const SETTLE = "cubic-bezier(0.22, 1, 0.36, 1)";
/** Berangkat pelan, mendarat lebih pelan lagi. */
export const GLIDE = "cubic-bezier(0.6, 0, 0.12, 1)";
/** Batas menunggu sampulnya, supaya layar tidak pernah tertutup terus. */
const PATIENCE = 10_000;

export const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const move = (el: Element, frames: Keyframe[], duration: number, easing: string, delay = 0) =>
  el.animate(frames, { duration, easing, delay, fill: "both" }).finished;

/** Pinggir sobekan, dalam satuan 100 x 4; `lift` menggeser serat putihnya ke atas. */
export function tornEdge(seed: number, lift: number) {
  const points = Array.from({ length: 61 }, (_, i) => {
    const n = Math.sin(i * 12.99 + seed * 78.23) * 43758.55;
    const wave = Math.sin(i * 0.31 + seed) * 0.7;
    return `${(i / 0.6).toFixed(2)} ${(2.3 + wave + (n - Math.floor(n)) * 0.8 - lift).toFixed(2)}`;
  });
  return `M0 4.2L${points.join("L")}L100 4.2Z`;
}

export const div = (className: string, ...children: Node[]) => {
  const el = document.createElement("div");
  el.className = className;
  el.append(...children);
  return el;
};

/** Kata raksasa yang hurufnya naik satu per satu dari balik garisnya. */
export function buildWord(word: string, className: string) {
  const line = document.createElement("p");
  line.className = `-ml-[0.03em] w-max overflow-clip font-sampul leading-[1.12] whitespace-nowrap uppercase ${className}`;
  line.style.fontSize = `${mastheadSize(word).toFixed(2)}cqw`;
  const letters = [...word].map((letter) => {
    const span = document.createElement("span");
    span.className = "inline-block will-change-transform";
    span.textContent = letter;
    return span;
  });
  line.append(...letters);
  return { line, letters };
}

/**
 * Selembar kertas, lebih lebar dari layar supaya sudutnya tidak terlihat saat miring.
 * Sobekannya di sisi atas, atau di sisi bawah bila `down`.
 */
export function buildSheet(seed: number, tone: string, edge: string, edgeClass = "", down = false) {
  const back = div(`absolute -inset-x-[12%] ${down ? "-top-[25%] bottom-0" : "top-0 -bottom-[25%]"} ${tone}`);
  back.innerHTML = `<svg viewBox="0 0 100 4" preserveAspectRatio="none" class="absolute inset-x-0 ${down ? "top-[calc(100%-1px)] -scale-y-100" : "bottom-[calc(100%-1px)]"} h-[max(1.75rem,4vw)] w-full ${edgeClass}"><path d="${tornEdge(seed, 0.7)}" class="fill-paper"/><path d="${tornEdge(seed, 0)}" class="${edge}"/></svg>`;
  return div("absolute inset-0 will-change-transform", back);
}

export function buildWordSheet(word: string, seed: number, tone: string, edge: string, ink: string, blend: string, picture: HTMLElement, down = false) {
  const sheet = buildSheet(seed, tone, edge, "", down);
  const { line, letters } = buildWord(word, ink);
  const drift = div(
    "@container absolute inset-0 mx-auto flex flex-col items-center justify-center px-[4.5vw] will-change-transform md:max-w-3xl md:px-0",
    line,
    picture,
  );
  const crease = document.createElement("img");
  crease.src = kusut.src;
  crease.alt = "";
  crease.className = `absolute inset-0 size-full object-cover ${blend}`;
  sheet.firstElementChild?.append(crease);
  sheet.append(drift);
  /** Dibesarkan sampai selebar halaman; baru bisa diukur setelah terpasang. */
  const fit = () => {
    const width = drift.clientWidth - 2 * parseFloat(getComputedStyle(drift).paddingLeft);
    const room = Math.min(width, window.innerHeight * 0.72);
    line.style.fontSize = `${(parseFloat(getComputedStyle(line).fontSize) * room) / line.offsetWidth}px`;
  };
  return { sheet, letters, drift, fit, picture };
}

export function buildPicture(src: string, className: string) {
  const img = document.createElement("img");
  img.src = src;
  img.alt = "";
  img.className = `relative h-auto max-w-none will-change-transform ${className}`;
  return img;
}

/**
 * Menjawab `true` begitu pengguna menekan tombol mundur atau maju sejak pemantauan dimulai,
 * supaya layar peralihan tidak terus menunggu halaman yang sudah ditinggalkan.
 */
export function watchDetour() {
  let detoured = false;
  window.addEventListener("popstate", () => (detoured = true), { once: true });
  return () => detoured;
}

/** Sampul halaman tujuan, setelah gambarnya siap dan letaknya diam; `null` bila tidak jadi ke sana. */
export async function findCover(path: string, detoured: () => boolean) {
  const until = performance.now() + PATIENCE;
  let before = "";
  while (performance.now() < until) {
    await pause(50);
    if (detoured()) return null;
    const cover = location.pathname === path && document.querySelector("header[data-poster]");
    if (!cover) continue;
    const { top, height } = cover.getBoundingClientRect();
    const now = `${top.toFixed(1)} ${height.toFixed(1)}`;
    const ready = [...cover.querySelectorAll("img")].every((img) => img.complete);
    if (ready && now === before) return cover;
    before = now;
  }
  return null;
}

/** Isi sampul menyusul setelah lembar merahnya terbuka: orangnya, lalu keterangannya. */
export function wakeCover(cover: Element) {
  const rise = (el: Element | null | undefined, frames: Keyframe[], duration: number, delay: number) =>
    el?.animate(frames, { duration, delay, easing: SETTLE, fill: "backwards" });
  const hidden = { opacity: 0, transform: "translateY(1.5rem)" };
  const shown = { opacity: 1, transform: "none" };

  cover.querySelector(".dalam")?.animate([{ translate: "0 42%" }, { translate: "0 0" }], {
    duration: 1700,
    easing: SETTLE,
    fill: "backwards",
  });
  rise(cover.querySelector("[data-judul]")?.previousElementSibling, [{ opacity: 0 }, { opacity: 1 }], 900, 500);
  cover
    .querySelectorAll(".tertinggal > :not(:first-child, .tempel)")
    .forEach((note, i) => rise(note, [hidden, shown], 900, 1000 + i * 140));
}

/** Ketukan di layar, atau di `surface` di atasnya, mempercepat semua geraknya. */
export function speedUpOnTap(screen: HTMLElement, surface = screen) {
  const born = performance.now();
  surface.addEventListener("pointerdown", () => {
    // Ketukan kedua dari ketuk ganda di tombolnya tidak dihitung.
    if (performance.now() - born < 600) return;
    for (const motion of screen.getAnimations({ subtree: true })) motion.updatePlaybackRate(4);
  });
}
