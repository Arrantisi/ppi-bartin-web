"""Gambar untuk bagian "Kenali pilihanmu": piringan cetak dan kardus kosong.

Pakai (matikan dulu server dev, supaya ia tidak membaca berkas setengah jadi):
  python3 scripts/pilihan-pemilu.py FOLDER_HASIL

Hasilnya berlatar transparan:
  pilihan-piringan  piringan bintik cetak di belakang setiap pilihan
  pilihan-kertas-1-kiri, -kanan, pilihan-kertas-2-kiri, -kanan
                    kertas suara di sisi poster; poster 2 cermin letaknya, supaya setara
  pilihan-paku      paku pencoblos untuk pilihan yang diketuk
  pilihan-mata   potongan mata dari sampul-kertas-3.webp (buatan sampul-pemilu.py)
  pilihan-kotak  kardus terbuka yang isinya kosong, untuk kotak kosong
"""

import importlib
import sys

from PIL import Image, ImageChops, ImageDraw, ImageOps

S = importlib.import_module("sampul-pemilu")
A = importlib.import_module("aturan-pemilu")
INK, CREAM = S.INK, S.CREAM

def disc(size, cx, cy, r):
    k = 3
    mask = Image.new("L", (size * k, size * k), 0)
    ImageDraw.Draw(mask).ellipse([v * k for v in (cx - r, cy - r, cx + r, cy + r)], fill=255)
    return mask.resize((size, size), Image.LANCZOS)


def backdrop():
    """Piringan hitam yang luruh menjadi titik cetak, di atas piringan krem yang tergeser."""
    n = 1200
    board = Image.new("RGBA", (n, n), (0, 0, 0, 0))
    ramp = Image.linear_gradient("L").resize((n, n))
    black = (560, 605, 535)
    # Krem hanya tampak sebagai sabit di sisi luar, supaya tidak menabrak nama yang putih.
    for color, (cx, cy, r), start, span in ((CREAM, (630, 545, 535), 0.5, 0.42), (INK, black, 0.42, 0.5)):
        tone = ramp.point(lambda v: max(0, min(255, int((v / 255 - start) / span * 255))))
        dots = ImageOps.invert(S.halftone(tone, 20))
        solid = ramp.point(lambda v: 255 if v / 255 < start else 0)
        shape = ImageChops.multiply(disc(n, cx, cy, r), ImageChops.lighter(solid, dots))
        if color == CREAM:
            shape = ImageChops.subtract(shape, disc(n, *black[:2], black[2] - 3))
        sheet = S.grain(Image.new("RGB", (n, n), color))
        sheet.putalpha(shape)
        board.alpha_composite(sheet)
    return board


# Lembar di tepi piringan: jenis, ukuran, titik tengah, kemiringan. Tengahnya tertutup gambar.
SCRAPS = [
    ("koran", (330, 380), (150, 330), -13), ("bintik", (250, 230), (1075, 260), 15),
    ("turus", (300, 240), (1050, 470), -8), ("hitam", (310, 190), (170, 610), 9),
    ("jari", (250, 264), (1065, 720), 12), ("pita", (290, 240), (140, 820), -10),
    ("koran", (330, 330), (1040, 970), -9), ("coblos", (230, 240), (165, 1020), 14),
]


# Lebar potongan tiap sisi, dari 1200.
SIDE = 420


def scraps(flipped):
    """Lembar di sisi kiri dan kanan, dipisah supaya bisa bergerak sendiri-sendiri."""
    n = 1200
    board = Image.new("RGBA", (n, n), (0, 0, 0, 0))
    for kind, size, (x, y), angle in SCRAPS:
        A.stick(board, A.sheet(kind, size, None), (n - x if flipped else x, y), -angle if flipped else angle)
    return board.crop((0, 0, SIDE, n)), board.crop((n - SIDE, 0, n, n))


def face(board, pts, start, end, vertical=True):
    """Satu sisi kardus: gradasi abu-abu berbutir, dipotong mengikuti `pts`."""
    k = 2
    mask = Image.new("L", (board.width * k, board.height * k), 0)
    ImageDraw.Draw(mask).polygon([(x * k, y * k) for x, y in pts], fill=255)
    mask = mask.resize(board.size, Image.LANCZOS)
    x0, y0, x1, y1 = mask.getbbox()
    ramp = Image.linear_gradient("L")
    if not vertical:
        ramp = ramp.rotate(90)
    ramp = ramp.resize((x1 - x0, y1 - y0)).point(lambda v: int(start + (end - start) * v / 255))
    gray = Image.new("L", board.size, 0)
    gray.paste(ramp, (x0, y0))
    sheet = S.grain(S.duotone(gray, INK, (246, 246, 238)), 34)
    sheet.putalpha(mask)
    board.alpha_composite(sheet)


def box():
    size = (1000, 1000)
    board = Image.new("RGBA", size, (0, 0, 0, 0))
    left, front, right, back = (150, 420), (500, 560), (850, 420), (500, 300)
    deep = 360
    floor_l, floor_f, floor_r = (178, 420 + deep), (500, 560 + deep + 20), (822, 420 + deep)
    # Tutup belakang, lalu bagian dalam yang gelap dan kosong.
    face(board, [left, back, (420, 110), (60, 235)], 235, 150)
    face(board, [right, back, (580, 110), (940, 235)], 190, 105)
    face(board, [left, back, (500, 545), front], 120, 8)
    face(board, [back, right, front, (500, 545)], 70, 4)
    # Dua sisi depan.
    face(board, [left, front, floor_f, floor_l], 222, 150)
    face(board, [front, right, floor_r, floor_f], 128, 58)
    # Tutup depan terlipat keluar.
    face(board, [left, front, (418, 712), (52, 560)], 250, 205)
    face(board, [front, right, (948, 560), (582, 712)], 176, 118)
    return board.crop(board.getbbox())


def eye(folder):
    """Potongan mata yang dilingkari dari sampul, untuk ajakan membaca."""
    strip = Image.open(f"{folder}/sampul-kertas-3.webp").convert("RGBA").crop((285, 340, 1000, 625))
    return strip.crop(strip.getbbox())


def main(folder):
    out = {"piringan": backdrop().resize((960, 960), Image.LANCZOS), "kotak": box(), "mata": eye(folder)}
    for number, flipped in ((1, False), (2, True)):
        out[f"kertas-{number}-kiri"], out[f"kertas-{number}-kanan"] = scraps(flipped)
    spike = A.spike()
    out["paku"] = spike.crop(spike.getbbox()).resize((round(spike.getbbox()[2] / 2), round(spike.getbbox()[3] / 2)), Image.LANCZOS)
    for name, im in out.items():
        im.save(f"{folder}/pilihan-{name}.webp", quality=80, method=6)
        print(name, im.size)


if __name__ == "__main__":
    main(sys.argv[1])
