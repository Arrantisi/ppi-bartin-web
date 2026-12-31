"""Kolase orang untuk sampul halaman pemilihan: wajahnya tertutup sobekan kertas.

Pakai:
  python3 scripts/sampul-pemilu.py FOTO.jpg POTONGAN.png FOLDER_HASIL

FOTO      foto berlatar terang polos, 736 x 1308.
POTONGAN  foto yang sama tanpa latar (ukuran sama).
Koordinat di bawah mengikuti foto itu. Hasilnya lapisan 1200 x 1900 selebar sampul,
latar transparan: sampul-latar, sampul-orang, dan sampul-kertas-1 sampai 3.
"""

import io
import math
import random
import sys

from fontTools.ttLib import TTFont
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageOps

INK, CREAM, RED, DEEP = (12, 12, 12), (250, 251, 223), (191, 33, 48), (143, 20, 32)
W, H = 1200, 1900
X0, Y0, SCALE = 141, 62, 2.6  # sudut kiri atas potongan pada foto, dan pembesarannya

rnd = random.Random(27)


def font(name, size):
    f = TTFont(f"public/fonts/{name}.woff2")
    f.flavor = None
    buf = io.BytesIO()
    f.save(buf)
    buf.seek(0)
    return ImageFont.truetype(buf, size)


def noise(size, sigma, blur=0.6):
    return Image.effect_noise(size, sigma).filter(ImageFilter.GaussianBlur(blur))


def grain(im, sigma=26):
    n = noise(im.size, sigma)
    return ImageChops.overlay(im.convert("RGB"), Image.merge("RGB", [n] * 3))


def duotone(gray, dark, light):
    return ImageOps.colorize(gray, dark, light)


def person(photo, cut):
    box = (X0, Y0, X0 + W / SCALE, Y0 + H / SCALE)
    gray = photo.convert("L")
    solid = cut.getchannel("A").filter(ImageFilter.MinFilter(11)).filter(ImageFilter.GaussianBlur(1))
    # Tepi (rambut, jas) dihitung dari gelapnya terhadap latar terang, supaya tanpa halo.
    dark = gray.point(lambda v: max(0, min(255, int((165 - v) * 2.4))))
    near = cut.getchannel("A").filter(ImageFilter.MaxFilter(9))
    alpha = ImageChops.lighter(solid, ImageChops.multiply(dark, near))
    size = (W, H)
    gray = ImageOps.autocontrast(gray.resize(size, Image.LANCZOS, box=box), cutoff=1)
    gray = gray.filter(ImageFilter.UnsharpMask(3, 90, 2))
    # Jas nyaris hitam; bayangannya diangkat sedikit supaya lipatannya terbaca.
    gray = gray.point(lambda v: int(255 * (v / 255) ** 0.9))
    out = grain(duotone(gray, INK, (246, 246, 238)), 30)
    out.putalpha(alpha.resize(size, Image.LANCZOS, box=box))
    return out


def torn(size, rough=3):
    """Topeng kertas sobek: persegi yang tepinya bergerigi halus."""
    w, h = size
    m = 10
    step = 14

    def jitter():
        return rnd.gauss(0, rough * 0.35)

    drift = [rnd.uniform(-rough, rough) for _ in range(4)]
    pts = [(x, m + jitter() + drift[0] * x / w) for x in range(m, w - m, step)]
    pts += [(w - m + jitter() + drift[1] * y / h, y) for y in range(m, h - m, step)]
    pts += [(x, h - m + jitter() + drift[2] * x / w) for x in range(w - m, m, -step)]
    pts += [(m + jitter() + drift[3] * y / h, y) for y in range(h - m, m, -step)]
    mask = Image.new("L", size, 0)
    ImageDraw.Draw(mask).polygon(pts, fill=255)
    return mask.filter(ImageFilter.GaussianBlur(0.8))


def place(board, im, xy, angle=0.0):
    """Tempel satu sobekan: tepi kertas terang dan bayangan tipis di bawahnya."""
    mask = torn(im.size)
    sheet = Image.new("RGB", im.size, CREAM)
    sheet.paste(im, (0, 0), mask.filter(ImageFilter.MinFilter(7)))
    sheet = grain(sheet)
    sheet.putalpha(mask)
    sheet = sheet.rotate(angle, Image.BICUBIC, expand=True)
    shade = Image.new("RGBA", board.size, (0, 0, 0, 0))
    dark = Image.new("RGBA", sheet.size, (0, 0, 0, 255))
    dark.putalpha(sheet.getchannel("A").point(lambda v: int(v * 0.45)))
    shade.paste(dark, (xy[0] + 4, xy[1] + 7), dark)
    board.alpha_composite(shade.filter(ImageFilter.GaussianBlur(7)))
    board.alpha_composite(sheet, xy)


def crop(im, cx, cy, w, size):
    h = w * size[1] / size[0]
    return im.resize(size, Image.LANCZOS, box=(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2))


def halftone(gray, cell=7):
    small = gray.resize((gray.width // cell + 1, gray.height // cell + 1), Image.BOX)
    out = Image.new("L", gray.size, 255)
    draw = ImageDraw.Draw(out)
    for y in range(small.height):
        for x in range(small.width):
            r = cell * 0.74 * (1 - small.getpixel((x, y)) / 255) ** 0.5
            cx = (x + (0.5 if y % 2 else 0)) * cell
            draw.ellipse((cx - r, y * cell - r, cx + r, y * cell + r), fill=0)
    return out.filter(ImageFilter.GaussianBlur(0.5))


def worn(size, amount=0.5):
    """Topeng tinta yang tercetak tidak rata."""
    n = noise(size, 90, 1.4)
    return n.point(lambda v: 255 if v > 255 * amount * 0.72 else 60)


def printed(im, xy, text, face, color, angle=0):
    layer = Image.new("L", im.size, 0)
    ImageDraw.Draw(layer).text(xy, text, font=face, fill=255)
    if angle:
        layer = layer.rotate(angle, Image.BICUBIC)
    im.paste(color, (0, 0), ImageChops.multiply(layer, worn(im.size)))


def paper(size, color=CREAM):
    return Image.new("RGB", size, color)


def newsprint(size):
    im = paper(size)
    draw = ImageDraw.Draw(im)
    small = font("instrument-sans-regular", 13)
    words = (
        "satu orang satu suara pemilihan ketua PPI Bartin baca profil calon lalu pilih "
        "satu di surat suara kotak kosong tetap dihitung batas memilih periode baru"
    ).split()
    for col in range(size[0] // 122 + 1):
        x = 16 + col * 122
        for y in range(74, size[1], 16):
            line = ""
            while draw.textlength(line, font=small) < 92:
                line += rnd.choice(words) + " "
            draw.text((x, y), line[:17], font=small, fill=INK)
    draw.text((14, 14), "SURAT SUARA", font=font("anton", 42), fill=INK)
    return im


def fingerprint(size):
    im = paper(size)
    layer = Image.new("L", size, 0)
    draw = ImageDraw.Draw(layer)
    cx, cy = size[0] * 0.5, size[1] * 0.56
    for i in range(1, 22):
        pts = []
        for d in range(0, 361, 3):
            t = math.radians(d)
            wave = 1 + 0.05 * math.sin(3 * t + i * 0.35) + 0.03 * math.sin(7 * t - i)
            r = i * 6.2 * wave
            pts.append((cx + r * 0.78 * math.cos(t), cy + r * 1.06 * math.sin(t) - i * 0.9))
        draw.line(pts, fill=255, width=3)
    oval = Image.new("L", size, 0)
    ImageDraw.Draw(oval).ellipse((cx - 84, cy - 112, cx + 84, cy + 88), fill=255)
    ink = ImageChops.multiply(ImageChops.multiply(layer, oval.filter(ImageFilter.GaussianBlur(5))), worn(size, 0.6))
    im.paste(RED, (0, 0), ink)
    return im


def tally(size):
    """Turus penghitungan suara: empat garis lalu satu coretan."""
    im = paper(size)
    layer = Image.new("L", size, 0)
    draw = ImageDraw.Draw(layer)
    for g in range(2):
        x = 34 + g * 118
        for i in range(4):
            top = 34 + rnd.uniform(-6, 6)
            draw.line((x + i * 21, top, x + i * 21 + rnd.uniform(-5, 5), size[1] - 38), fill=255, width=9)
        draw.line((x - 14, size[1] - 56, x + 80, 52), fill=255, width=9)
    im.paste(INK, (0, 0), ImageChops.multiply(layer, worn(size, 0.6)))
    return im


def scribble(board, cx, cy, rx, ry, color, turns=2.3, width=9):
    """Coretan spidol melingkar."""
    layer = Image.new("L", board.size, 0)
    draw = ImageDraw.Draw(layer)
    pts = []
    for d in range(0, int(360 * turns), 4):
        t = math.radians(d - 60)
        k = 1 + 0.05 * d / 360 + 0.02 * math.sin(d / 37)
        pts.append((cx + rx * k * math.cos(t) + d * 0.012, cy + ry * k * math.sin(t + 0.12)))
    for a, b in zip(pts, pts[1:]):
        draw.line((a, b), fill=255, width=width)
        draw.ellipse((b[0] - width / 2, b[1] - width / 2, b[0] + width / 2, b[1] + width / 2), fill=255)
    ink = Image.new("RGBA", board.size, color + (255,))
    ink.putalpha(ImageChops.multiply(layer, worn(board.size, 0.62)))
    board.alpha_composite(ink)


def backdrop():
    """Bintik cetak merah tua yang membesar ke tepi. Tanpa sinar memancar: mirip bendera perang."""
    size = (W, 1800)
    cx, cy = 600, 860
    out = Image.new("L", size, 0)
    draw = ImageDraw.Draw(out)
    cell = 20
    for row in range(size[1] // cell + 2):
        for col in range(size[0] // cell + 2):
            x, y = (col + (0.5 if row % 2 else 0)) * cell, row * cell
            dist = math.hypot(x - cx, (y - cy) * 0.8) / 900
            r = cell * 0.62 * max(0, dist - 0.3) ** 0.9
            if r > 1:
                draw.ellipse((x - r, y - r, x + r, y + r), fill=255)
    im = Image.new("RGBA", size, DEEP + (0,))
    im.putalpha(out)
    return im


def ballot(size):
    """Potongan surat suara: dua kotak, sengaja sama-sama kosong supaya netral."""
    im = paper(size)
    draw = ImageDraw.Draw(im)
    printed(im, (22, 8), "PILIH SATU", font("anton", 60), RED)
    top, side = 98, 104
    for i in range(2):
        x = 22 + i * (side + 20)
        draw.rectangle((x, top, x + side, top + side), outline=INK, width=6)
    return im


def main(photo_path, cut_path, folder):
    photo = Image.open(photo_path)
    gray = ImageOps.autocontrast(photo.convert("L"), cutoff=1)
    asphalt = Image.open("public/pemilihan/aspal.webp").convert("RGB")
    back, middle, front = (Image.new("RGBA", (W, H), (0, 0, 0, 0)) for _ in range(3))

    def scrap(cx, cy, w, size, dark=INK, light=CREAM, dots=False):
        g = ImageOps.autocontrast(crop(gray, cx, cy, w, size), cutoff=1)
        return duotone(halftone(g) if dots else g, dark, light)

    def road(size):
        return asphalt.crop((200, 300, 200 + size[0], 300 + size[1]))

    # Lapis 1: kertas-kertas besar di belakang.
    place(back, newsprint((330, 360)), (770, 150), -2.5)
    place(back, scrap(290, 235, 130, (300, 300), dots=True), (120, 236), 2)
    place(back, tally((270, 180)), (60, 500), -3)

    # Lapis 2: kertas polos tercoblos, surat suara, sidik jari.
    big = paper((400, 330))
    pen = ImageDraw.Draw(big)
    hole = [
        (112 + a * math.cos(math.radians(d)), 66 + a * math.sin(math.radians(d)))
        for d, a in ((d, rnd.uniform(18, 22)) for d in range(0, 360, 12))
    ]
    pen.polygon(hole, fill=INK)
    for d in (35, 155, 275):
        a = math.radians(d)
        pen.line((112, 66, 112 + 38 * math.cos(a), 66 + 38 * math.sin(a)), fill=INK, width=4)
    pen.polygon([(0, 104), (400, 226), (400, 276), (0, 154)], fill=RED)
    place(middle, big, (400, 150), -1)
    place(middle, ballot((290, 236)), (828, 600), 2)
    place(middle, fingerprint((224, 236)), (170, 706), -3)

    # Lapis 3: mata yang dibesarkan, lalu potongan kecil.
    place(middle, road((330, 120)), (330, 560), 1)
    place(front, scrap(405, 227, 118, (600, 218)), (290, 372), -1.6)
    red = paper((240, 150), RED)
    printed(red, (30, -4), "PPI", font("anton", 112), CREAM)
    place(front, red, (90, 648), 2.5)
    place(front, road((230, 104)), (906, 822), -2)
    place(front, paper((150, 54), RED), (1000, 906), 3)
    place(front, paper((300, 50)), (690, 352), 1.5)
    scribble(front, 580, 482, 128, 92, RED)

    layers = {
        "latar": backdrop(),
        "orang": person(photo, Image.open(cut_path).convert("RGBA")),
        "kertas-1": back,
        "kertas-2": middle,
        "kertas-3": front,
    }
    for name, layer in layers.items():
        layer.save(f"{folder}/sampul-{name}.webp", quality=80, method=6)


if __name__ == "__main__":
    main(*sys.argv[1:4])
