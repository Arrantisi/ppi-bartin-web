/** Pelukis guntingan kertas untuk paper-cut.tsx. */
import { MARGIN } from "./paper-cut-margin";

export type TPaperCutJob = {
  photo: string;
  /** Tekstur dari scripts/kertas-kusut.py. */
  crumple: string;
  photoCrumple: string;
  edges: string;
  /** Lebar hasil, dan piksel hasil per piksel layar. */
  width: number;
  unit: number;
  /** Tinggi gambar dibagi lebarnya. */
  ratio: number;
  cream: string;
  ink: string;
};

/** Kurva kontras foto cetak, dari hitam sampai putih. */
const TONE = [0, 0.2, 0.54, 0.84, 1];

/** Tanpa `Accept` ini pengoptimal gambar Next mengirim JPEG, dan latar kosongnya jadi hitam. */
const load = async (src: string) =>
  createImageBitmap(await (await fetch(src, { headers: { Accept: "image/avif,image/webp,image/png" } })).blob());

const sheet = (width: number, height: number) =>
  new OffscreenCanvas(width, height).getContext("2d", { willReadFrequently: true })!;

/** Warna CSS sebagai angka 0 sampai 255. */
function channels(color: string) {
  const ctx = sheet(1, 1);
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  return ctx.getImageData(0, 0, 1, 1).data;
}

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const hardLight = (top: number, under: number) =>
  top <= 0.5 ? 2 * top * under : 1 - 2 * (1 - top) * (1 - under);

async function cut(job: TPaperCutJob) {
  const { width, unit } = job;
  const [image, crumple, photoCrumple, edges] = await Promise.all(
    [job.photo, job.crumple, job.photoCrumple, job.edges].map(load),
  );
  const photoWidth = width / (1 + 2 * MARGIN.x);
  const photoHeight = photoWidth * job.ratio;
  const height = Math.round(photoHeight * (1 + 2 * MARGIN.y));

  const photo = sheet(width, height);
  photo.drawImage(image, photoWidth * MARGIN.x, photoHeight * MARGIN.y, photoWidth, photoHeight);
  // Siluet yang ditebalkan 8 piksel ke segala arah.
  const wide = sheet(width, height);
  for (let y = -8; y <= 8; y += 4) {
    for (let x = -8; x <= 8; x += 4) wide.drawImage(photo.canvas, x * unit, y * unit);
  }
  const shifts = sheet(width, height);
  shifts.drawImage(edges, 0, 0, width, height);
  const folds = sheet(width, height);
  const cover = Math.max(width, height);
  folds.drawImage(crumple, (width - cover) / 2, (height - cover) / 2, cover, cover);
  const photoFolds = sheet(width, height);
  photoFolds.drawImage(photoCrumple, 0, 0, width, height);

  const read = (ctx: OffscreenCanvasRenderingContext2D) => ctx.getImageData(0, 0, width, height).data;
  const photoData = read(photo);
  const wideData = read(wide);
  const shiftData = read(shifts);
  const foldData = read(folds);
  const photoFoldData = read(photoFolds);
  const cream = channels(job.cream);
  const out = photo.createImageData(width, height);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const solid = clamp((photoData[i + 3] / 255) * 3 - 1.4);
      let shape = solid;
      if (solid < 1) {
        // Tiap ruas tepi digeser ke arah acak, seperti bekas gunting.
        const fromX = Math.round(x + 20 * unit * (shiftData[i] / 255 - 0.5));
        const fromY = Math.round(y + 20 * unit * (shiftData[i + 1] / 255 - 0.5));
        if (fromX >= 0 && fromX < width && fromY >= 0 && fromY < height) {
          shape = Math.max(solid, clamp((wideData[(fromY * width + fromX) * 4 + 3] / 255) * 5 - 2));
        }
      }
      if (!shape) continue;
      const gray =
        ((photoData[i] * 0.213 + photoData[i + 1] * 0.715 + photoData[i + 2] * 0.072) / 255) * 4;
      const step = Math.min(3, Math.floor(gray));
      const tone = TONE[step] + (TONE[step + 1] - TONE[step]) * (gray - step);
      const print = hardLight(photoFoldData[i] / 255, tone);
      for (let c = 0; c < 3; c++) {
        const paper = hardLight(foldData[i] / 255, cream[c] / 255);
        out.data[i + c] = 255 * (paper + (print - paper) * solid);
      }
      out.data[i + 3] = 255 * shape;
    }
  }

  const piece = sheet(width, height);
  piece.putImageData(out, 0, 0);
  const backing = sheet(width, height);
  backing.drawImage(piece.canvas, 0, 0);
  backing.globalCompositeOperation = "source-in";
  backing.fillStyle = job.ink;
  backing.fillRect(0, 0, width, height);

  const ctx = sheet(width, height);
  ctx.shadowColor = "rgb(0 0 0 / 0.6)";
  ctx.shadowBlur = 8 * unit;
  ctx.shadowOffsetX = -4 * unit;
  ctx.shadowOffsetY = -2 * unit;
  ctx.drawImage(backing.canvas, 9 * unit, 8 * unit);
  ctx.shadowColor = "transparent";
  ctx.drawImage(piece.canvas, 0, 0);
  return ctx.canvas.transferToImageBitmap();
}

self.onmessage = async ({ data }: MessageEvent<TPaperCutJob>) => {
  const picture = await cut(data).catch(() => null);
  if (picture) self.postMessage(picture, { transfer: [picture] });
  else self.postMessage(null);
};
