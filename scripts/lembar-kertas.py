"""Lembar kertas krem sobek untuk kelas `.lembar` (alas tulisan di halaman pemilihan).

Pakai (matikan dulu server dev):
  python3 scripts/lembar-kertas.py FOLDER_HASIL

Hasilnya:
  lembar-tepi  bingkai sembilan potong untuk `border-image`: tepi sobek dan lembar hitam
               di bawahnya. 2 piksel gambar = 1 piksel layar; potongannya 80.
  lembar-isi   permukaan kertas kusut yang bisa diulang, dari kertas-kusut.webp

Bagian dalam bingkai memudar, supaya kerutnya tidak terpotong tajam di tepi kertas.
"""

import random
import sys

from PIL import Image, ImageChops, ImageDraw

CREAM, INK = (250, 251, 223), (0, 0, 0)
SIZE, SLICE, BOX, DROP = 760, 80, 24, 12
FADE = 36  # mulai memudar; habis di batas potongan
SCALE = 4  # digambar besar lalu dikecilkan supaya tepinya halus
rnd = random.Random(7)


def edge():
    """Geseran satu sisi: ruas lurus patah-patah, nol di kedua batas potongan."""
    points, at = [(0, 0), (54, rnd.uniform(-7, 7)), (SLICE, 0)], SLICE
    while at < SIZE - SLICE - 90:
        at += rnd.randint(26, 90)
        shift = rnd.uniform(-9, 9)
        points.append((at, shift))
        if rnd.random() < 0.3:
            at += rnd.randint(3, 8)
            points.append((at, shift + rnd.uniform(-6, 6)))
    return points + [(SIZE - SLICE, 0), (SIZE - 54, rnd.uniform(-7, 7)), (SIZE, 0)]


def outline():
    far = SIZE - BOX
    inside = lambda side: [(a, s) for a, s in side if BOX < a < far]
    top = [(a, BOX + s) for a, s in inside(edge())]
    right = [(far + s, a) for a, s in inside(edge())]
    bottom = [(a, far + s) for a, s in inside(edge())][::-1]
    left = [(BOX + s, a) for a, s in inside(edge())][::-1]
    return [(BOX, BOX), *top, (far, BOX), *right, (far, far), *bottom, (BOX, far), *left]


def main(folder):
    big = Image.new("RGBA", (SIZE * SCALE,) * 2, (*INK, 0))
    draw, shape = ImageDraw.Draw(big), outline()
    draw.polygon([((x + DROP) * SCALE, (y + DROP) * SCALE) for x, y in shape], fill=(*INK, 255))
    draw.polygon([(x * SCALE, y * SCALE) for x, y in shape], fill=(*CREAM, 255))
    frame = big.resize((SIZE, SIZE), Image.LANCZOS)
    side = [min(255, max(0, round(255 * (SLICE - 2 - i) / (SLICE - 2 - FADE)))) for i in range(SIZE)]
    across = Image.new("L", (SIZE, 1))
    across.putdata([max(a, b) for a, b in zip(side, side[::-1])])
    across = across.resize((SIZE, SIZE))
    fade = ImageChops.lighter(across, across.rotate(90))
    frame.putalpha(ImageChops.multiply(frame.getchannel("A"), fade))
    frame.save(f"{folder}/lembar-tepi.webp", quality=90, method=6)

    # Sama dengan campuran hard-light: di bawah tengah menggelapkan, di atasnya menerangkan.
    tone = Image.open(f"{folder}/kertas-kusut.webp").convert("L").resize((960, 960), Image.LANCZOS)

    def channel(c):
        def mix(v):
            s = v / 255 * 0.32 + 0.34
            return round(2 * s * c if s <= 0.5 else 255 - 2 * (1 - s) * (255 - c))
        return tone.point(mix)

    Image.merge("RGB", [channel(c) for c in CREAM]).save(f"{folder}/lembar-isi.webp", quality=82, method=6)


main(sys.argv[1])
