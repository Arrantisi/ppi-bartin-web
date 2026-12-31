"""Gambar poster di bawah sampul "sudah memilih": orang yang matanya ditutup pita,
angka satu berisi sidik jari, dan kertas huruf A-J-A-K-!.

    python3 scripts/sesudah-memilih-pemilu.py public/pemilihan

Bahannya gambar yang sudah ada di folder itu; tidak ada foto baru. Hasilnya
sesudah-*.webp.
"""

import importlib.util
import math
import os
import random
import sys

from PIL import Image, ImageChops, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))


def load(name):
    spec = importlib.util.spec_from_file_location(name, os.path.join(HERE, f"{name}.py"))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


V = load("sudah-memilih-pemilu")
T = load("terima-kasih-pemilu")
S = V.S


def person(folder):
    """Orang sampul dari kepala sampai dada, dengan tepi guntingan krem."""
    im = Image.open(f"{folder}/sampul-orang.webp").convert("RGBA").crop((0, 0, 1200, 1700))
    board = Image.new("RGBA", (1200, 1740), (0, 0, 0, 0))
    board.paste(im, (0, 40))
    solid = board.getchannel("A").filter(ImageFilter.MedianFilter(9)).point(lambda v: 255 if v > 120 else 0)
    # Diperkecil dulu supaya pelebarannya ringan.
    small = solid.resize((300, 435), Image.BOX)
    rim = small.filter(ImageFilter.MaxFilter(9)).resize(board.size, Image.BICUBIC)
    rough = Image.effect_noise((150, 218), 120).resize(board.size, Image.BICUBIC)
    rim = ImageChops.add(rim.filter(ImageFilter.GaussianBlur(7)), rough.point(lambda v: v // 4), offset=-32)
    rim = rim.point(lambda v: max(0, min(255, (v - 118) * 7)))
    out = S.grain(Image.new("RGB", board.size, S.CREAM), 34).convert("RGBA")
    out.putalpha(rim)
    out.alpha_composite(board)
    return out.resize((900, 1305), Image.LANCZOS)


def tape(text, color, ink, seed):
    """Pita kertas panjang bertulisan berulang, sobek di atas dan bawahnya."""
    size = (1800, 190)
    body = V.sheet(size, color, 0.5, 1.0, seed)
    face = S.font("anton", 118)
    draw = ImageDraw.Draw(body)
    layer = Image.new("L", size, 0)
    pen = ImageDraw.Draw(layer)
    x = -60
    while x < size[0]:
        pen.text((x, 95), text, font=face, fill=255, anchor="lm")
        x += draw.textlength(text, font=face) + 34
        pen.ellipse((x, 83, x + 24, 107), fill=255)
        x += 58
    body.paste(ink, (0, 0), ImageChops.multiply(layer, S.worn(size, 0.5)))
    top, low = V.rough(seed, [(90, 5), (23, 3), (7, 1.6)]), V.rough(seed + 9, [(90, 5), (23, 3), (7, 1.6)])
    masks = []
    for inset in (7, 0):
        line = [(x, 14 + inset + top(x + 90)) for x in range(0, size[0] + 3, 3)]
        line += [(x, size[1] - 18 - inset + low(x + 90)) for x in range(size[0], -3, -3)]
        mask = Image.new("L", size, 0)
        ImageDraw.Draw(mask).polygon(line, fill=255)
        masks.append(V.smooth(mask))
    return V.stack(body, *masks, shadow=0.5, drop=(0, 7), blur=6)


def one():
    """Angka satu dari kertas krem, dan sidik jari seukurannya di lapisan terpisah."""
    size = (820, 1240)
    glyph = Image.new("L", size, 0)
    face = S.font("anton", 1330)
    x0, y0, x1, y1 = ImageDraw.Draw(glyph).textbbox((0, 0), "1", font=face)
    ImageDraw.Draw(glyph).text(((size[0] - x0 - x1) / 2, (size[1] - y0 - y1) / 2), "1", font=face, fill=255)
    wobble = Image.effect_noise((82, 124), 110).resize(size, Image.BICUBIC).point(lambda v: v // 3)

    def edge(grow):
        soft = glyph.resize((205, 310), Image.BOX).filter(ImageFilter.MaxFilter(grow)).resize(size, Image.BICUBIC)
        soft = ImageChops.add(soft.filter(ImageFilter.GaussianBlur(6)), wobble, offset=-42)
        return soft.point(lambda v: max(0, min(255, (v - 120) * 8)))

    inner, outer = edge(3), edge(7)
    paper = V.stack(V.sheet(size, S.CREAM, 0.42, 1.0, 5), inner, outer, shadow=0.5, drop=(8, 14), blur=12)

    ridges = Image.new("L", size, 0)
    draw = ImageDraw.Draw(ridges)
    cx, cy = size[0] * 0.53, size[1] * 0.47
    for i in range(1, 62):
        pts = []
        for d in range(0, 361, 2):
            a = math.radians(d)
            wave = 1 + 0.06 * math.sin(3 * a + i * 0.21) + 0.035 * math.sin(7 * a - i * 0.6) + 0.02 * math.sin(11 * a + i)
            r = i * 15.5 * wave
            pts.append((cx + r * 0.74 * math.cos(a), cy + r * 1.12 * math.sin(a) - i * 2.4))
        draw.line(pts, fill=255, width=8, joint="curve")
    # Sidik jari asli punya garis yang putus.
    gaps = Image.effect_noise((110, 165), 130).resize(size, Image.BICUBIC).point(lambda v: 0 if v > 205 else 255)
    ink = ImageChops.multiply(ImageChops.multiply(ridges, gaps), S.worn(size, 0.6))
    ink = ImageChops.multiply(ink, inner.filter(ImageFilter.MinFilter(9)))
    print_ = Image.new("RGBA", size, (*S.INK, 0))
    print_.putalpha(ink.filter(ImageFilter.GaussianBlur(0.7)))
    return paper, print_


def main(folder):
    def save(name, im, quality=80):
        im.save(f"{folder}/sesudah-{name}.webp", quality=quality, method=6)
        print(name, im.size)

    save("orang", person(folder))
    # Di sampulnya mataharinya terpotong pinggir layar; di sini utuh.
    save("matahari", V.sun(400), 74)
    save("pita-1", tape("TANPA NAMA", S.CREAM, S.INK, 4))
    save("pita-2", tape("RAHASIA", S.RED, S.CREAM, 6))
    paper, print_ = one()
    save("satu", paper)
    save("sidik", print_, 70)
    circle = Image.new("RGBA", (900, 640), (0, 0, 0, 0))
    S.scribble(circle, 450, 320, 372, 248, S.RED, turns=1.9, width=17)
    save("lingkar", circle)
    for name, sign in {"huruf-j": ("J", S.INK, S.CREAM, 4), "huruf-k": ("K", S.INK, S.CREAM, -4), "huruf-seru": ("!", S.RED, S.CREAM, 5)}.items():
        save(name, T.letter(*sign), 82)


if __name__ == "__main__":
    main(sys.argv[1])
