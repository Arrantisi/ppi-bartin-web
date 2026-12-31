"""Gambar kolase untuk bagian "Aturan main": pemilih yang kepalanya tertutup surat suara.

Pakai:
  python3 scripts/aturan-pemilu.py FOTO.jpg POTONGAN.png FOLDER_HASIL

FOTO: foto setengah badan 736 x 1097. POTONGAN: foto yang sama, latarnya sudah dihapus.
Hasilnya, semua berlatar transparan:
  aturan-orang    pemilih besar dengan bayangan cetak merah, 1200 x 2050
  aturan-mekar    kertas yang menutup kepala dan wajahnya, ukuran sama supaya pas ditumpuk
  aturan-arus     aliran kertas suara di dalam pita berkelok, 1200 x 1650
  aturan-sambung  pita kertas mendatar, penyambung ke surat suara, 1200 x 520
  aturan-paku     paku pencoblos menembus surat suara
"""

import importlib
import math
import random
import sys

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

S = importlib.import_module("sampul-pemilu")
INK, CREAM, RED = S.INK, S.CREAM, S.RED
RED_DEEP = (143, 20, 32)
rnd = random.Random(11)

def person(photo, cut, scale, box=None, light=(246, 246, 238), dark=INK):
    """Orang tanpa latar, dicetak dua warna."""
    box = box or (0, 0, photo.width, photo.height)
    size = (int((box[2] - box[0]) * scale), int((box[3] - box[1]) * scale))
    solid = cut.getchannel("A").filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(0.8))
    g = photo.convert("L").resize(size, Image.LANCZOS, box=box)
    g = ImageOps.autocontrast(g, cutoff=1).point(lambda v: int(255 * (v / 255) ** 0.78))
    out = S.duotone(g, dark, light)
    out = S.grain(out, 24)
    out.putalpha(solid.resize(size, Image.LANCZOS, box=box))
    return out


def sheet(kind, size, gray):
    """Satu lembar kertas pengganti kepala."""
    w, h = size
    im = S.paper(size)
    draw = ImageDraw.Draw(im)
    if kind == "merah":
        im = S.paper(size, RED)
    elif kind == "jari":
        im = S.fingerprint((224, 236)).resize(size, Image.LANCZOS)
    elif kind == "turus":
        im = S.tally((270, 230)).resize(size, Image.LANCZOS)
    elif kind == "koran":
        im = S.newsprint((330, 330)).resize(size, Image.LANCZOS)
    elif kind == "suara":
        im = S.ballot((290, 236)).resize(size, Image.LANCZOS)
    elif kind == "bintik":
        ramp = Image.linear_gradient("L").rotate(rnd.choice((0, 90, 180))).resize(size)
        im = S.duotone(S.halftone(ramp, 6), INK, CREAM)
    elif kind == "pita":
        t = h * 0.16
        draw.polygon([(0, h * 0.28), (w, h * 0.56), (w, h * 0.56 + t), (0, h * 0.28 + t)], fill=RED)
    elif kind == "hitam":
        im = S.paper(size, INK)
        S.printed(im, (int(w * 0.1), int(h * 0.24)), "SUARA", S.font("anton", int(w * 0.34)), CREAM)
    elif kind == "coblos":
        r = w * 0.085
        pts = [
            (w / 2 + r * rnd.uniform(0.85, 1.1) * math.cos(math.radians(d)),
             h / 2 + r * rnd.uniform(0.85, 1.1) * math.sin(math.radians(d)))
            for d in range(0, 360, 15)
        ]
        draw.polygon(pts, fill=INK)
    return im


def stick(board, im, center, angle):
    """Tempel lembar dengan titik tengah tertentu."""
    a = math.radians(abs(angle))
    w = im.width * math.cos(a) + im.height * math.sin(a)
    h = im.width * math.sin(a) + im.height * math.cos(a)
    S.place(board, im, (max(0, int(center[0] - w / 2)), max(0, int(center[1] - h / 2))), angle)


def curve(pts, steps=40):
    """Kurva Catmull-Rom lewat titik-titik."""
    p = [pts[0], *pts, pts[-1]]
    out = []
    for i in range(1, len(p) - 2):
        a, b, c, d = p[i - 1 : i + 3]
        for k in range(steps):
            t = k / steps
            out.append(tuple(
                0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t
                       + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t**3)
                for j in (0, 1)
            ))
    return [*out, pts[-1]]


def ribbon(size):
    """Topeng pita berkelok: masuk dari kiri atas, berbelok di kanan, keluar di kiri bawah."""
    upper = curve([(-60, -40), (160, 70), (420, 130), (760, 140), (1060, 270), (1185, 560),
                   (1175, 900), (1020, 1220), (700, 1400), (340, 1480), (-60, 1640)])
    lower = curve([(-60, 1400), (300, 1240), (640, 1150), (850, 980), (905, 760), (860, 560),
                   (680, 430), (400, 390), (130, 330), (-60, 210)])
    big = Image.new("L", (size[0] * 2, size[1] * 2), 0)
    ImageDraw.Draw(big).polygon([(x * 2, y * 2) for x, y in upper + lower], fill=255)
    return big.resize(size, Image.LANCZOS)


def strip(size):
    """Topeng pita mendatar bergelombang untuk menyambung dua bagian halaman."""
    upper = curve([(-60, 60), (240, 20), (560, 130), (880, 190), (1260, 60)])
    lower = curve([(1260, 330), (900, 490), (560, 440), (240, 330), (-60, 400)])
    big = Image.new("L", (size[0] * 2, size[1] * 2), 0)
    ImageDraw.Draw(big).polygon([(x * 2, y * 2) for x, y in upper + lower], fill=255)
    return big.resize(size, Image.LANCZOS)


# Bentuk tiap lembar (lebar, tinggi). Tanpa lembar merah: menyatu dengan latar dan merusak tepi pita.
SHEETS = [
    ("suara", 290, 236), ("koran", 280, 300), ("jari", 214, 226), ("turus", 280, 224),
    ("coblos", 220, 236), ("pita", 240, 200), ("suara", 260, 212), ("bintik", 220, 200),
    ("hitam", 230, 150), ("koran", 300, 210), ("hitam", 270, 170), ("turus", 230, 184),
]


def river(gray, size=(1200, 1650), shape=ribbon, bank=0):
    """Kertas-kertas suara yang bertumpuk rapat mengisi pita. `bank`: tebal tepian merah."""
    pool = []
    for kind, w, h in SHEETS * 2:
        side = int(math.hypot(w, h)) + 24
        tile = Image.new("RGBA", (side, side), (0, 0, 0, 0))
        stick(tile, sheet(kind, (w, h), gray), (side / 2, side / 2), rnd.uniform(-24, 24))
        pool.append((kind, tile))
    spots = [
        (col * 150 + (75 if row % 2 else 0) + rnd.uniform(-26, 26), row * 118 + rnd.uniform(-22, 22))
        for row in range(-1, size[1] // 118 + 2)
        for col in range(-1, size[0] // 150 + 2)
    ]
    rnd.shuffle(spots)
    board = Image.new("RGBA", size, INK + (255,))
    placed = []
    for x, y in spots:
        near = {k for k, px, py in placed if math.hypot(px - x, py - y) < 300}
        kind, tile = rnd.choice([p for p in pool if p[0] not in near] or pool)
        placed.append((kind, x, y))
        layer = Image.new("RGBA", size, (0, 0, 0, 0))
        layer.paste(tile, (int(x - tile.width / 2), int(y - tile.height / 2)), tile)
        board.alpha_composite(layer)
    mask = shape(size)
    if bank:
        inner = ImageChops.darker(ImageChops.offset(mask, 0, bank), ImageChops.offset(mask, 0, -bank))
        board = Image.composite(board, Image.new("RGBA", size, RED + (255,)), inner)
    board.putalpha(mask)
    return board


HERO, HERO_SCALE, HERO_TOP = (1200, 2050), 1.6, 295


def hero(photo, cut):
    """Pemilih besar; di belakangnya bayangan bintik merah yang tergeser, seperti salah cetak."""
    b = person(photo, cut, HERO_SCALE)
    board = Image.new("RGBA", HERO, (0, 0, 0, 0))
    ghost = Image.new("L", HERO, 0)
    ghost.paste(b.getchannel("A"), (74, HERO_TOP - 34))
    ramp = Image.linear_gradient("L").resize(HERO).point(lambda v: 60 + int(v * 0.5))
    dots = ImageOps.invert(S.halftone(ramp, 15))
    red = Image.new("RGBA", HERO, RED_DEEP + (0,))
    red.putalpha(ImageChops.multiply(ghost, dots))
    board.alpha_composite(red)
    board.alpha_composite(b, (0, HERO_TOP))
    return board


def bloom(gray):
    """Lembar-lembar kertas yang mekar dari rambut lalu turun menutup wajahnya."""
    board = Image.new("RGBA", HERO, (0, 0, 0, 0))
    petals = [
        ("bintik", (250, 270), (320, 420), 28), ("koran", (300, 300), (450, 270), 16),
        ("merah", (250, 250), (690, 170), -5), ("bintik", (240, 250), (900, 260), -24),
        ("coblos", (250, 260), (590, 300), 7), ("pita", (270, 260), (1000, 420), -16),
        ("hitam", (330, 220), (380, 560), 12), ("koran", (340, 330), (900, 680), -11),
        ("koran", (360, 330), (880, 960), 7), ("bintik", (330, 300), (690, 880), -5),
        ("turus", (330, 264), (420, 800), -9), ("coblos", (250, 260), (930, 1010), 12),
        ("jari", (320, 338), (650, 1010), -8), ("suara", (480, 390), (700, 680), 5),
    ]
    for kind, size, center, angle in petals:
        stick(board, sheet(kind, size, gray), center, angle)
    return board


def spike():
    """Batang paku yang miring, ujungnya di kiri bawah."""
    w, length = 64, 640
    shaft = Image.new("L", (w * 3, length + 90), 0)
    mask = Image.new("L", shaft.size, 0)
    md = ImageDraw.Draw(mask)
    x0 = w
    md.polygon([(x0, 40), (x0 + w, 40), (x0 + w, length - 60), (x0 + w / 2, length + 60), (x0, length - 60)], fill=255)
    sd = ImageDraw.Draw(shaft)
    for x in range(w):
        u = x / w
        v = 40 + 200 * math.exp(-((u - 0.3) ** 2) / 0.012) + 70 * math.exp(-((u - 0.82) ** 2) / 0.01)
        sd.line((x0 + x, 0, x0 + x, length + 90), fill=int(min(255, v)))
    for y in range(70, 130, 14):
        sd.line((x0, y, x0 + w, y + 3), fill=30, width=4)
    md.ellipse((x0 - 44, 4, x0 + w + 44, 66), fill=255)
    sd.ellipse((x0 - 44, 14, x0 + w + 44, 66), fill=46)
    sd.ellipse((x0 - 44, 4, x0 + w + 44, 50), fill=196)
    metal = S.grain(S.duotone(shaft, INK, (246, 246, 238)), 30)
    metal.putalpha(mask.filter(ImageFilter.GaussianBlur(0.8)))
    return metal.rotate(-28, Image.BICUBIC, expand=True)


def nail(gray):
    """Paku pencoblos di atas surat suara."""
    board = Image.new("RGBA", (900, 1000), (0, 0, 0, 0))
    stick(board, sheet("koran", (420, 460), gray), (330, 640), -14)
    stick(board, S.ballot((290, 236)).resize((580, 472), Image.LANCZOS), (420, 700), 7)

    metal = spike()
    tip = (392, 690)
    draw = ImageDraw.Draw(board)
    draw.polygon([
        (tip[0] + rnd.uniform(26, 38) * math.cos(math.radians(d)), tip[1] + rnd.uniform(26, 38) * math.sin(math.radians(d)))
        for d in range(0, 360, 18)
    ], fill=INK + (255,))
    # Ujung paku ada di kiri bawah gambar yang diputar.
    bbox = metal.getchannel("A").point(lambda v: 255 if v > 128 else 0).getbbox()
    pos = (tip[0] - bbox[0] - 6, tip[1] - bbox[3] + 8)
    shade = Image.new("RGBA", board.size, (0, 0, 0, 0))
    dark = Image.new("RGBA", metal.size, (0, 0, 0, 255))
    dark.putalpha(metal.getchannel("A").point(lambda v: int(v * 0.4)))
    shade.paste(dark, (pos[0] + 26, pos[1] + 20), dark)
    board.alpha_composite(shade.filter(ImageFilter.GaussianBlur(12)))
    layer = Image.new("RGBA", board.size, (0, 0, 0, 0))
    layer.paste(metal, pos, metal)
    board.alpha_composite(layer)
    return board


def main(photo_path, cut_path, folder):
    photo = Image.open(photo_path)
    cut = Image.open(cut_path).convert("RGBA")
    gray = ImageOps.autocontrast(photo.convert("L"), cutoff=1)
    for name, im in {
        "arus": river(gray),
        "sambung": river(gray, (1200, 520), strip, 34),
        "orang": hero(photo, cut),
        "mekar": bloom(gray),
        "paku": nail(gray),
    }.items():
        im = im.crop(im.getbbox()) if name == "paku" else im
        im.save(f"{folder}/aturan-{name}.webp", quality=78, method=6)
        print(name, im.size)


if __name__ == "__main__":
    main(*sys.argv[1:4])
