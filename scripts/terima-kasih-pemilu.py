"""Orang-orang di halaman terima kasih: lima guntingan foto, wajahnya tertutup sobekan
kertas bertuliskan satu huruf dari kata SUARA.

Fotonya dari Pexels (lisensi bebas pakai dan ubah) dan tidak disimpan di repo.

    python3 scripts/terima-kasih-pemilu.py FOLDER_FOTO public/pemilihan

FOLDER_FOTO berisi terima-kasih-pexels-NOMOR.jpg dan potongannya, -topeng.png.
Hasilnya, dengan N dari 1 sampai 5:
  terima-kasih-orang-N.webp   guntingan foto, menghadap ke tengah
  terima-kasih-huruf-N.webp   sobekan kertas berisi hurufnya
  terima-kasih-cap.webp       cap tinta sidik jari, "Sudah memilih"
  terima-kasih-kartu.webp     sobekan kertas yang sudah dicap
"""

import importlib.util
import math
import os
import random
import sys

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("sampul", os.path.join(HERE, "sampul-pemilu.py"))
S = importlib.util.module_from_spec(spec)
spec.loader.exec_module(S)
S.rnd = random.Random(5)

SIZE = (780, 1080)
HEAD = (390, 175)  # letak tengah wajah di semua gambar
# Nomor foto, tengah wajah, pembesaran, dibalik atau tidak, gamma.
PEOPLE = [
    (7431649, (303, 440), 1.12, False, 0.95),
    (37182764, (574, 395), 1.2, False, 0.72),
    (6704547, (433, 268), 1.34, False, 0.8),
    (6615595, (352, 460), 1.12, False, 0.72),
    (34599441, (486, 590), 1.3, True, 0.62),
]
# Huruf, warna kertas, warna tinta, miring.
LETTERS = [
    ("S", S.CREAM, S.INK, -5),
    ("U", S.INK, S.CREAM, 4),
    ("A", S.CREAM, S.RED, -3),
    ("R", S.RED, S.CREAM, 5),
    ("A", S.CREAM, S.INK, -4),
]


def person(folder, number, face, scale, flip, gamma):
    photo = Image.open(f"{folder}/terima-kasih-pexels-{number}.jpg").convert("L")
    mask = Image.open(f"{folder}/terima-kasih-pexels-{number}-topeng.png").convert("L")
    w, h = SIZE[0] / scale, SIZE[1] / scale
    x, y = round(face[0] - HEAD[0] / scale), round(face[1] - HEAD[1] / scale)
    box = (x, y, round(x + w), round(y + h))
    gray, mask = (im.crop(box).resize(SIZE, Image.LANCZOS) for im in (photo, mask))
    if flip:
        gray, mask = ImageOps.mirror(gray), ImageOps.mirror(mask)
    gray = ImageOps.autocontrast(gray, cutoff=1, mask=mask.point(lambda v: 255 if v > 200 else 0))
    gray = gray.point(lambda v: int(255 * (v / 255) ** gamma)).filter(ImageFilter.UnsharpMask(3, 90, 2))
    print_ = S.grain(S.duotone(gray, S.INK, (246, 246, 238)), 28)

    # Tepi guntingan krem, lalu lembar hitam yang mengintip di kanan bawahnya.
    solid = mask.filter(ImageFilter.GaussianBlur(1.5)).point(lambda v: max(0, min(255, (v - 110) * 5)))
    rim = solid.filter(ImageFilter.MaxFilter(13)).filter(ImageFilter.GaussianBlur(3))
    rim = rim.point(lambda v: max(0, min(255, (v - 100) * 6)))
    out = Image.new("RGBA", SIZE, (*S.INK, 0))
    under = Image.new("L", SIZE, 0)
    under.paste(rim, (7, 7))
    out.putalpha(under)
    for color, alpha in ((Image.new("RGB", SIZE, S.CREAM), rim), (print_, solid)):
        layer = color.convert("RGBA")
        layer.putalpha(alpha)
        out.alpha_composite(layer)
    return out


def letter(text, color, ink, angle):
    size = (270, 300)
    im = S.paper(size, color)
    face = S.font("anton", 262)
    x0, y0, x1, y1 = ImageDraw.Draw(im).textbbox((0, 0), text, font=face)
    S.printed(im, ((size[0] - x1 - x0) / 2, (size[1] - y1 - y0) / 2), text, face, ink)
    board = Image.new("RGBA", (330, 360), (0, 0, 0, 0))
    S.place(board, im, (18, 16), angle)
    return board


def stamp(size=560):
    """Cap bundar: tulisan melingkari sidik jari, tintanya tidak rata."""
    ink = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(ink)
    c = size / 2
    for r, w in ((272, 13), (178, 6)):
        draw.ellipse((c - r, c - r, c + r, c + r), outline=255, width=w)
    face = S.font("anton", 74)

    def around(text, middle, radius, inward):
        """Tulis melingkar; `middle` sudut tengahnya, derajat dari atas searah jarum jam."""
        widths = [draw.textlength(ch, font=face) + 7 for ch in text]
        turn = -sum(widths) / 2
        for ch, w in zip(text, widths):
            shift = math.degrees((turn + w / 2) / radius)
            turn += w
            angle = middle - shift if inward else middle + shift
            tile = Image.new("L", (140, 140), 0)
            ImageDraw.Draw(tile).text((70, 70), ch, font=face, fill=255, anchor="mm")
            tile = tile.rotate(-angle + (180 if inward else 0), Image.BICUBIC)
            t = math.radians(angle)
            at = (round(c + radius * math.sin(t) - 70), round(c - radius * math.cos(t) - 70))
            ink.paste(255, at, tile)

    around("SUDAH MEMILIH", 0, 224, False)
    around("PPI BARTIN", 180, 224, True)
    for side in (-1, 1):
        x, y = c + side * 224 * math.sin(math.radians(112)), c - 224 * math.cos(math.radians(112))
        draw.ellipse((x - 11, y - 11, x + 11, y + 11), fill=255)
    # Merah sidik jarinya diambil sebagai topeng, lalu dicetak bersama lingkarannya.
    print_ = S.fingerprint((224, 236)).getchannel("G").point(lambda v: 255 - v).resize((290, 306), Image.LANCZOS)
    print_ = print_.point(lambda v: max(0, min(255, (v - 20) * 2)))
    ink.paste(255, (round(c - 145), round(c - 168)), print_)
    ink = ImageChops.multiply(ink, S.worn((size, size), 0.62))
    out = Image.new("RGBA", (size, size), (*S.RED, 0))
    out.putalpha(ink)
    return out


def card(seal):
    """Sobekan kertas krem dengan capnya; tintanya sedikit keluar dari tengah."""
    im = S.paper((372, 372), S.CREAM).convert("RGBA")
    ink = seal.resize((330, 330), Image.LANCZOS).rotate(-13, Image.BICUBIC)
    im.alpha_composite(ink, (23, 19))
    board = Image.new("RGBA", (460, 460), (0, 0, 0, 0))
    S.place(board, im, (34, 34), 7)
    return board


def main(folder, out):
    seal = stamp()
    seal.save(f"{out}/terima-kasih-cap.webp", quality=82, method=6)
    card(seal).save(f"{out}/terima-kasih-kartu.webp", quality=84, method=6)
    for i, (row, sign) in enumerate(zip(PEOPLE, LETTERS), 1):
        person(folder, *row).save(f"{out}/terima-kasih-orang-{i}.webp", quality=80, method=6)
        letter(*sign).save(f"{out}/terima-kasih-huruf-{i}.webp", quality=82, method=6)


if __name__ == "__main__":
    main(*sys.argv[1:3])
