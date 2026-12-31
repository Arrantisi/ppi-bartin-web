"""Tekstur kertas kusut untuk "Kenali pilihanmu".

Pakai (matikan dulu server dev):
  python3 scripts/kertas-kusut.py FOLDER_HASIL

Hasilnya:
  kertas-kusut    kerut kertas yang diremas, abu-abu tengah; dicampur dengan mode hard-light
  kertas-foto     kerut yang sama untuk permukaan foto; hampir rata di daerah wajah
  kertas-gunting  bidang warna acak untuk menggeser tepi guntingan (feDisplacementMap)
"""

import math
import random
import sys

from PIL import Image, ImageChops, ImageDraw, ImageFilter

rnd = random.Random(11)
N = 1200


def split(poly):
    """Belah poligon cembung dengan garis acak di dekat titik tengahnya."""
    xs, ys = [p[0] for p in poly], [p[1] for p in poly]
    w, h = max(xs) - min(xs), max(ys) - min(ys)
    cx = sum(xs) / len(xs) + rnd.uniform(-0.18, 0.18) * w
    cy = sum(ys) / len(ys) + rnd.uniform(-0.18, 0.18) * h
    # Belah melintang sisi panjangnya, supaya bidangnya tidak jadi serpihan tipis.
    turn = (0 if h > w else math.pi / 2) + rnd.gauss(0, 0.6)
    nx, ny = -math.sin(turn), math.cos(turn)
    side = [(x - cx) * nx + (y - cy) * ny for x, y in poly]
    parts, cut = ([], []), []
    for i, a in enumerate(poly):
        b, da, db = poly[(i + 1) % len(poly)], side[i], side[(i + 1) % len(poly)]
        parts[da < 0].append(a)
        if (da < 0) != (db < 0):
            t = da / (da - db)
            p = (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
            parts[0].append(p)
            parts[1].append(p)
            cut.append(p)
    return parts, cut


def crumple():
    """Tiap titik ikut puncak remasan terdekat; bidang yang menghadap cahaya lebih terang."""
    size = N // 2
    light = math.atan2(-0.8, -0.6)
    # Besar sel, bobot, dan kuatnya garis lipatan: remasan besar sampai kerut kecil.
    layers = [(190, 0.5, 40), (92, 0.4, 26), (44, 0.16, 8)]
    peaks = []
    for cell, *_ in layers:
        count = size // cell + 4
        peaks.append([
            [((x - 1 + rnd.random()) * cell, (y - 1 + rnd.random()) * cell, rnd.uniform(-1, 1), rnd.uniform(0, 6.3), rnd.choice((3, 4, 5)))
             for x in range(count)] for y in range(count)
        ])
    phase = [rnd.uniform(0, 6.3) for _ in range(6)]
    out = bytearray(size * size)
    for py in range(size):
        for px in range(size):
            # Garisnya dibengkokkan sedikit supaya tidak lurus seperti kaca pecah.
            x = px + 4 * math.sin(py / 41 + phase[0]) + 1.5 * math.sin(py / 13 + px / 29 + phase[1])
            y = py + 4 * math.sin(px / 37 + phase[2]) + 1.5 * math.sin(px / 15 - py / 31 + phase[3])
            shade = 128.0
            for (cell, weight, crease), grid in zip(layers, peaks):
                gx, gy = int(x // cell) + 1, int(y // cell) + 1
                near = far = 1e9
                best = None
                for row in grid[max(gy - 1, 0):gy + 2]:
                    for peak in row[max(gx - 1, 0):gx + 2]:
                        d = (x - peak[0]) ** 2 + (y - peak[1]) ** 2
                        if d < near:
                            near, far, best = d, near, peak
                        elif d < far:
                            far = d
                r = math.sqrt(near) or 1.0
                # Sisi remasan berupa beberapa bidang datar yang bertemu di puncaknya.
                step = 2 * math.pi / best[4]
                turn = (math.atan2(y - best[1], x - best[0]) - best[3]) / step
                facing = math.cos((math.floor(turn) + 0.5) * step + best[3] - light)
                shade += weight * (88 * facing + 34 * best[2] + 26 * (r / cell - 0.4))
                edge = math.sqrt(far) - r
                if edge < 5:
                    shade += (1 - edge / 5) * crease * (1 if facing < 0 else -0.8)
            out[py * size + px] = max(24, min(232, int(shade)))
    im = Image.frombytes("L", (size, size), bytes(out)).resize((N, N), Image.BICUBIC)
    grain = Image.effect_noise((N, N), 10)
    return ImageChops.add(im.filter(ImageFilter.GaussianBlur(1)), grain, 1, -128)


def soften(paper, keep, crease):
    """Sisakan sedikit bidang lipatan (`keep`) dan tonjolkan garis lipatnya saja (`crease`)."""
    base = paper.filter(ImageFilter.GaussianBlur(26))
    lines = ImageChops.subtract(paper.filter(ImageFilter.GaussianBlur(1.2)), base, 1, 128)
    broad = base.point(lambda v: int(128 + (v - 128) * keep))
    return ImageChops.add(broad, lines.point(lambda v: int(128 + (v - 128) * crease)), 1, -128)


def for_photo(paper):
    """Hanya garis lipat tipis, dan nyaris hilang di wajah pada foto setengah badan 842 x 1380."""
    w, h = 800, 1200
    soft = soften(paper.crop((200, 0, 1000, 1200)), 0.12, 0.26)
    calm = soft.point(lambda v: int(128 + (v - 128) * 0.2))
    mask = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mask).ellipse((215, 75, 535, 425), fill=255)
    return Image.composite(calm, soft, mask.filter(ImageFilter.GaussianBlur(28)))


def snips():
    im = Image.new("RGB", (600, 600), (128, 128, 128))
    draw = ImageDraw.Draw(im)

    def cut(poly, depth):
        (a, b), _ = split(poly)
        if depth == 0 or len(a) < 3 or len(b) < 3:
            draw.polygon(poly, fill=(rnd.randrange(20, 236), rnd.randrange(20, 236), 128))
            return
        cut(a, depth - 1)
        cut(b, depth - 1)

    cut([(-20, -20), (620, -20), (620, 620), (-20, 620)], 7)
    return im.filter(ImageFilter.GaussianBlur(7))


def main(folder):
    paper = crumple()
    soften(paper, 0.45, 0.5).save(f"{folder}/kertas-kusut.webp", quality=72, method=6)
    for_photo(paper).save(f"{folder}/kertas-foto.webp", quality=72, method=6)
    snips().save(f"{folder}/kertas-gunting.png", optimize=True)


if __name__ == "__main__":
    main(sys.argv[1])
