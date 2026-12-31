"use client";

import type { ComponentProps } from "react";

import { CurtainLink } from "@/features/pemilihan-ketua/curtain-link";
import { editorialTheme } from "@/features/pemilihan-ketua/editorial-theme";
import { div, findCover, move, pause, SETTLE, speedUpOnTap, watchDetour } from "@/features/pemilihan-ketua/paper-screen";
import merah from "@/public/pemilihan/sudah-memilih-merah.webp";

/**
 * Dari terima kasih ke sampul "sudah memilih" (`voted-cover.tsx`), tanpa pergantian layar:
 * halaman terima kasih menjadi bahan sampulnya. Kertas merahnya turun membawa kerumunan
 * dan berhenti sebagai tebing merah, piringan hitamnya naik menjadi matahari, S-U-A-R-A
 * terbang ke judul sambil digunting menjadi hurufnya, lalu jembatan dan orangnya berdiri dari balik tebing.
 *
 * Yang bergerak salinan kedua halaman, dan akhirnya selalu letak asli di sampulnya.
 */

const HREF = "/home/pemilihan";
const LEAVE = "cubic-bezier(0.6, 0, 0.8, 0.4)";
/** Berangkat dan mendarat sama lembutnya; untuk kertas merah dan matahari. */
const DRIFT = "cubic-bezier(0.62, 0.02, 0.2, 1)";
/** Pesan dan judul lama pergi dulu, supaya tidak dilewati apa pun. */
const CLEAR = 520;
const FALL = 1900;
/** Saat kertas merah sudah melewati matahari, jembatannya boleh mulai naik. */
const RISE_AT = 1150;
const RISE = 1500;
const FLY = 1500;
const FLY_STEP = 90;
/** Jarak dari puncak tebing sampai ke bawah sobekannya, bagian dari tinggi gambarnya. */
const TORN = 0.52;
const FRAME = 32;
/** Tinggi kertas suara dibanding huruf guntingan yang hurufnya sama besar; dari ukuran di kedua skripnya. */
const PAPER = (360 * 344) / 226 / 420;

type TBox = { x: number; y: number; width: number; height: number };

const smooth = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** Tengah dan ukuran tanpa kemiringannya, dihitung dari sudut layar peralihan. */
const boxOf = (el: HTMLElement, top: number): TBox => {
  const { left, top: y, width, height } = el.getBoundingClientRect();
  return { x: left + width / 2, y: y + height / 2 - top, width: el.offsetWidth, height: el.offsetHeight };
};

/** Salinan sebuah halaman, tepat di atas aslinya. */
function copyOf(el: HTMLElement, top: number) {
  const box = el.getBoundingClientRect();
  const copy = el.cloneNode(true) as HTMLElement;
  copy.querySelectorAll("[id]").forEach((child) => child.removeAttribute("id"));
  Object.assign(copy.style, {
    position: "absolute",
    margin: "0",
    minHeight: "0",
    maxWidth: "none",
    left: `${box.left}px`,
    top: `${box.top - top}px`,
    width: `${box.width}px`,
    height: `${box.height}px`,
  });
  return copy;
}

const layer = (root: ParentNode, name: string) => root.querySelector<HTMLElement>(`[data-lapis='${name}']`);

const decoded = (el: Element) =>
  Promise.race([Promise.all([...el.querySelectorAll("img")].map((img) => img.decode().catch(() => {}))), pause(700)]);

async function reopen(go: () => void) {
  const page = document.querySelector<HTMLElement>("[data-halaman='gelap']");
  if (!page) return;
  const root = document.documentElement;
  const detoured = watchDetour();
  root.dataset.tirai = "balik";

  // Dari atas halaman sampai ke dasar layar; di desktop menu atas tetap terlihat.
  const top = Math.max(0, page.getBoundingClientRect().top);

  // Halaman terima kasih dipisah dua: kertas merahnya, dan orang di atasnya.
  const crowd = copyOf(page, top);
  crowd.style.backgroundColor = "transparent";
  const red = div("absolute inset-0 isolate bg-red-main");
  red.append(...crowd.querySelectorAll(":scope > img, :scope > .kilap"));
  const sheet = div("absolute inset-0 will-change-transform", red);
  const people = div("absolute inset-0 will-change-transform", crowd);
  const flying = div("absolute inset-0");
  const screen = div(`${editorialTheme} fixed inset-x-0 bottom-0 z-100 overflow-clip bg-transparent! opacity-0`, sheet, people, flying);
  screen.style.top = `${top}px`;
  screen.ariaHidden = "true";
  screen.inert = true;
  // `inert` meneruskan ketukan ke halaman di baliknya, jadi ditahan lapisan ini.
  const shield = div("fixed inset-0 z-100 touch-none");
  const wait = (ms: number) => screen.animate(null, ms).finished;
  const all = (selector: string) => [...crowd.querySelectorAll<HTMLElement>(selector)];

  try {
    document.body.append(screen, shield);
    // Serpihannya dilanjutkan dari letak yang sama.
    const scraps = all(".serpih");
    page.querySelectorAll(".serpih").forEach((el, i) => {
      const [now, next] = [el.getAnimations()[0], scraps[i]?.getAnimations()[0]];
      if (now && next) next.currentTime = now.currentTime;
    });

    const papers = all("img[data-gerak='tempel']")
      .sort((a, b) => Number(a.dataset.tunda) - Number(b.dataset.tunda))
      .map((photo) => ({ photo, from: boxOf(photo, top) }));
    const disc = all("img[data-gerak='mekar']")[0];
    const discBox = boxOf(disc, top);

    await decoded(screen);
    screen.style.opacity = "1";
    speedUpOnTap(screen, shield);
    go();

    // Yang berupa tulisan pergi lebih dulu; orang, kertas, dan piringannya tetap diam.
    const leave = (els: Element[], to: string, step = 0) =>
      els.forEach((el, i) =>
        void move(el, [{ transform: "none", opacity: 1 }, { transform: to, opacity: 0 }], CLEAR, LEAVE, i * step),
      );
    leave(all("[data-gerak='huruf']").filter((el) => el.offsetWidth), "translateY(-70%)", 18);
    leave(all("[data-poster] p[aria-hidden]"), "translateY(-1rem)");
    leave(all("div[data-gerak='naik'], [data-gerak='cap']"), "translateY(2.5rem)");
    // Di bawah tombolnya hitam, sama dengan dasar kerumunan.
    const action = all("[data-poster] > :last-child")[0];
    action.classList.add("bg-ink", "overflow-clip");
    leave([...action.children], "translateY(100%)");

    const [cover] = await Promise.all([findCover(HREF, detoured) as Promise<HTMLElement | null>, wait(CLEAR + 120)]);
    const spots = cover ? [...cover.querySelectorAll<HTMLImageElement>("[data-suara]")] : [];
    // Bila statusnya ternyata bukan sudah memilih, sampulnya lain: cukup memudar.
    if (!cover || spots.length !== papers.length) {
      await move(screen, [{ opacity: 1 }, { opacity: 0 }], 500, "ease-in-out");
      return;
    }
    // Tempelannya langsung di keadaan akhir; munculnya digantikan kertas yang terbang.
    const rest = [...cover.querySelectorAll<HTMLImageElement>("[data-susul]")];
    [...spots, ...rest].forEach((el) => el.getAnimations().forEach((motion) => motion.finish()));

    // `scene` di belakang kertas merah; `front` hanya tebing hitam dan tombolnya, di depannya.
    const scene = copyOf(cover, top);
    const front = copyOf(cover, top);
    scene.style.isolation = front.style.isolation = "isolate";
    // Tidak terlihat sampai semua gambarnya siap dan geraknya terpasang.
    front.style.opacity = "0";
    front.style.backgroundColor = "transparent";
    front.style.visibility = "hidden";
    front.querySelectorAll<HTMLElement>("[data-depan]").forEach((el) => (el.style.visibility = "visible"));
    scene.querySelectorAll<HTMLElement>("[data-depan], [data-suara], [data-susul]").forEach((el) => (el.style.visibility = "hidden"));
    screen.prepend(scene);
    flying.before(front);

    const place = cover.getBoundingClientRect();
    const [ridge, sun] = [layer(cover, "merah")!, layer(cover, "matahari")!];
    const ridgeBox = ridge.getBoundingClientRect();
    const ridgeTop = ridgeBox.top - top;
    // Kertas merah turun sampai sobekannya tepat di tebing merah sampulnya.
    const drop = ridgeTop + ridgeBox.height * TORN;

    const edges: HTMLElement[] = [];
    // Sobekannya menunggu di atas layar. Di desktop dicerminkan ke kiri dan kanan supaya menerus.
    for (const side of root.clientWidth > ridgeBox.width + 2 ? [-1, 0, 1] : [0]) {
      const edge = document.createElement("img");
      edge.src = ridge.querySelector("img")!.currentSrc || merah.src;
      edge.alt = "";
      edge.className = "absolute max-w-none";
      Object.assign(edge.style, {
        left: `${ridgeBox.left + side * (ridgeBox.width - 1)}px`,
        top: `${-ridgeBox.height * TORN}px`,
        width: `${ridgeBox.width}px`,
        height: `${ridgeBox.height}px`,
        scale: side ? "-1 1" : "",
        maskImage: `linear-gradient(black ${TORN * 100 + 8}%, transparent)`,
      });
      edge.style.opacity = "0";
      sheet.append(edge);
      edges.push(edge);
    }

    // Matahari ada dua dan bergerak bersamaan: satu di depan kertas merah selama melewatinya,
    // satu di belakang jembatan. Yang depan dilepas begitu kertas merahnya lewat.
    const sunBox = boxOf(sun, top);
    const sunFront = sun.cloneNode(true) as HTMLElement;
    Object.assign(sunFront.style, {
      left: `${sunBox.x - sunBox.width / 2}px`,
      top: `${sunBox.y - sunBox.height / 2}px`,
      width: `${sunBox.width}px`,
      height: `${sunBox.height}px`,
    });
    const night = disc.cloneNode() as HTMLElement;
    night.removeAttribute("data-gerak");
    night.className = "absolute max-w-none";
    // Matahari sedikit lebih kecil dari piringannya, supaya tidak mengintip di tepinya.
    const start = (discBox.width * 0.86) / sunBox.width;
    const nightSize = discBox.width / start;
    Object.assign(night.style, {
      left: `${(sunBox.width - nightSize) / 2}px`,
      top: `${(sunBox.height - (discBox.height * nightSize) / discBox.width) / 2}px`,
      width: `${nightSize}px`,
      height: "auto",
    });
    sunFront.append(night);
    sunFront.style.opacity = "0";
    people.before(sunFront);
    await decoded(screen);
    disc.style.visibility = "hidden";
    sunFront.style.opacity = front.style.opacity = "1";

    const orbit = [
      { transform: `translate(${discBox.x - sunBox.x}px, ${discBox.y - sunBox.y}px) scale(${start})` },
      { transform: "none" },
    ];
    void move(sunFront, orbit, FALL - 200, DRIFT);
    void move(layer(scene, "matahari")!, orbit, FALL - 200, DRIFT);
    void move(night, [{ opacity: 1 }, { opacity: 0 }], 800, "ease-in-out", 150);
    void move(sunFront.querySelector("img")!, [{ opacity: 0 }, { opacity: 1 }], 200, "linear");

    edges.forEach((edge) => void move(edge, [{ opacity: 0 }, { opacity: 1 }], 350, "linear"));
    const fall = [{ transform: "none" }, { transform: `translateY(${drop}px)` }];
    void move(sheet, fall, FALL, DRIFT);
    void move(people, fall, FALL, DRIFT);
    if (root.clientWidth > place.width + 2) {
      // Di desktop kertasnya sambil menyempit menjadi selebar sampul.
      const inset = `inset(-100% ${root.clientWidth - place.right}px 0 ${place.left}px)`;
      void move(sheet, [{ clipPath: "inset(-100% 0 0 0)" }, { clipPath: inset }], FALL, DRIFT);
    }

    // Kertas S-U-A-R-A terbang ke judul, terangkat sedikit lalu ditempel satu per satu.
    // Di tengah jalan kotaknya berganti huruf guntingan yang sama besar dan sepusat.
    const landed = papers.map(({ photo, from }, i) => {
      const goal = boxOf(spots[i], top);
      const turn = parseFloat(getComputedStyle(spots[i]).rotate) || 0;
      const paper = photo.cloneNode() as HTMLImageElement;
      paper.removeAttribute("data-gerak");
      paper.className = "absolute inset-0 size-full max-w-none";
      paper.style.cssText = "";
      const height = from.height / PAPER;
      const scale = goal.height / height;
      const width = goal.width / scale;
      const cutout = spots[i].cloneNode() as HTMLImageElement;
      cutout.removeAttribute("data-suara");
      cutout.className = "absolute max-w-none";
      cutout.style.cssText = "";
      Object.assign(cutout.style, {
        left: `${(from.width - width) / 2}px`,
        top: `${(from.height - height) / 2}px`,
        width: `${width}px`,
        height: `${height}px`,
      });
      const el = div("absolute will-change-transform", paper, cutout);
      void move(cutout, [{ opacity: 0 }, { opacity: 1 }], 420, "ease-in-out", i * FLY_STEP + FLY * 0.34);
      void move(paper, [{ opacity: 1 }, { opacity: 0 }], 420, "ease-in-out", i * FLY_STEP + FLY * 0.46);
      Object.assign(el.style, {
        left: `${-from.width / 2}px`,
        top: `${-from.height / 2}px`,
        width: `${from.width}px`,
        height: `${from.height}px`,
      });
      flying.append(el);
      photo.style.visibility = "hidden";
      const steps = Math.ceil(FLY / FRAME);
      const frames = Array.from({ length: steps + 1 }, (_, n) => {
        const t = smooth(n / steps);
        const lift = Math.sin(Math.PI * t);
        const x = from.x + (goal.x - from.x) * t;
        const y = from.y + (goal.y - from.y) * t;
        const size = 1 + (scale - 1) * t + lift * 0.12;
        const tilt = turn * t + lift * (i % 2 ? 9 : -9);
        return { transform: `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) rotate(${tilt.toFixed(2)}deg) scale(${size.toFixed(4)})` };
      });
      return move(el, frames, FLY, "linear", i * FLY_STEP);
    });

    // M dan U ditempel menyusul, begitu huruf terakhirnya mendarat.
    const added = rest.map((spot, i) => {
      const goal = boxOf(spot, top);
      const el = spot.cloneNode() as HTMLImageElement;
      el.className = "absolute max-w-none";
      Object.assign(el.style, {
        margin: "0",
        left: `${goal.x - goal.width / 2}px`,
        top: `${goal.y - goal.height / 2}px`,
        width: `${goal.width}px`,
        height: `${goal.height}px`,
      });
      flying.append(el);
      return move(
        el,
        [{ opacity: 0, transform: "translateY(-12%) scale(1.3)" }, { opacity: 1, transform: "none" }],
        560,
        SETTLE,
        FLY + 200 + i * 120,
      );
    });

    // Tebing hitam dan tombolnya naik dari dasar, menyambut kertas merah yang turun.
    const ground = layer(front, "dasar")!;
    const bar = [...front.querySelectorAll<HTMLElement>("[data-depan]")].at(-1)!;
    const below = `translateY(${place.bottom - layer(cover, "dasar")!.getBoundingClientRect().top + 40}px)`;
    for (const el of [ground, bar]) {
      void move(el, [{ transform: below }, { transform: "none" }], 1500, SETTLE, 650);
    }
    // Tebing merah aslinya menggantikan kertasnya setelah diam di tempat yang sama.
    const still = layer(front, "merah")!;
    still.style.opacity = "0";

    // Dari balik tebing: kabut, jembatan, batu, lalu orangnya.
    const rise = (name: string, from: string, delay: number) =>
      move(layer(scene, name)!, [{ transform: from }, { transform: "none" }], RISE, SETTLE, RISE_AT + delay);
    void rise("kabut", "translateY(70%)", 0);
    void rise("jembatan", "translateY(100%)", 60);
    void rise("tebing", "translateY(85%)", 180);
    const standing = rise("orang", "translateY(100%)", 380);
    scene.querySelectorAll("[data-naik]").forEach((el, i) =>
      void move(el, [{ transform: "translateY(110%)" }, { transform: "none" }], 1000, SETTLE, FLY - 250 + i * 130),
    );
    scene.querySelectorAll("[data-muncul]").forEach((el, i) =>
      void move(el, [{ opacity: 0 }, { opacity: 1 }], 700, "ease-out", FLY + 150 + i * 120),
    );

    void wait(RISE_AT).then(() => (sunFront.style.visibility = "hidden"));
    void wait(FALL).then(() => move(still, [{ opacity: 0 }, { opacity: 1 }], 450, "ease-in-out"));
    await Promise.all([...landed, ...added, standing, wait(FALL + 500)]);
    // Berganti ke halaman aslinya; gambarnya sama persis, jadi tidak terlihat.
    await wait(60);
  } finally {
    screen.remove();
    shield.remove();
    delete root.dataset.tirai;
  }
}

export function ReopenLink(props: Omit<ComponentProps<typeof CurtainLink>, "href" | "play" | "warm">) {
  return <CurtainLink {...props} href={HREF} warm={warm} play={(_, go) => reopen(go)} />;
}

/** Tebing merahnya dimuat begitu tombolnya disentuh. */
function warm() {
  new Image().src = merah.src;
}
