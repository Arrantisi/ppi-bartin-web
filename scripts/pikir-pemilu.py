"""Kolase poster "Pikir sendiri": patung David dan sobekan kertas suara di sekelilingnya.

    python3 scripts/pikir-pemilu.py FOLDER_FOTO public/pemilihan

FOLDER_FOTO berisi pikir-pexels-12371872.jpg (Pexels, bebas pakai dan ubah) dan
potongannya, -topeng.png; keduanya tidak disimpan di repo. Hasilnya pikir-*.webp.
"""

import importlib.util
import os
import random
import sys

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("sampul", os.path.join(HERE, "sampul-pemilu.py"))
S = importlib.util.module_from_spec(spec)
spec.loader.exec_module(S)
S.rnd = random.Random(14)

# Dari atas rambut sampai dada; di bawahnya tertutup kertas hitam.
BOX = (0, 380, 3264, 3560)
WIDTH = 1600


def statue(folder):
    """Marmernya dibiarkan halus, tidak dipertajam."""
    name = f"{folder}/pikir-pexels-12371872"
    size = (WIDTH, round(WIDTH * (BOX[3] - BOX[1]) / (BOX[2] - BOX[0])))
    gray = Image.open(f"{name}.jpg").convert("L").crop(BOX).resize(size, Image.LANCZOS)
    mask = Image.open(f"{name}-topeng.png").convert("L").crop(BOX).resize(size, Image.LANCZOS)
    # Pinggirnya digeser ke dalam sedikit, supaya latar museumnya tidak ikut.
    mask = mask.filter(ImageFilter.GaussianBlur(2)).point(lambda v: max(0, min(255, (v - 160) * 3)))
    gray = ImageOps.autocontrast(gray, cutoff=0.5, mask=mask.point(lambda v: 255 if v > 200 else 0))
    local = ImageChops.subtract(gray, gray.filter(ImageFilter.GaussianBlur(70)), scale=2.4, offset=128)
    gray = ImageChops.overlay(gray.point(lambda v: int(255 * (v / 255) ** 1.25)), local)
    out = S.grain(S.duotone(gray, S.INK, (250, 250, 238)), 14).convert("RGBA")
    out.putalpha(mask)
    return out


def scraps():
    """Sobekan yang sama dengan di sampul dan poster pilihan; tidak menyebut pilihan mana pun."""
    label = S.paper((380, 210), S.INK)
    S.printed(label, (34, 8), "SUARA", S.font("anton", 150), S.CREAM)
    sheets = [
        (S.newsprint((420, 390)), 8),
        (S.tally((290, 250)), -9),
        (S.fingerprint((250, 290)), 7),
        (S.ballot((290, 236)), -7),
        (label, 6),
        (S.newsprint((330, 270)), -10),
    ]
    for im, angle in sheets:
        board = Image.new("RGBA", (im.width + 170, im.height + 170), (0, 0, 0, 0))
        S.place(board, im, (40, 40), angle)
        yield board.crop(board.getchannel("A").point(lambda v: 255 if v > 3 else 0).getbbox())


def main(source, folder):
    # Bahunya tertutup lembar teks; guntingan kertasnya dibuat di browser (paper-cut.tsx).
    figure = statue(source).crop((0, 0, 1320, 1330))
    # Pojok kanan bawahnya digunting miring, karena masih terlihat di samping lembar teks.
    corner = Image.new("L", figure.size, 255)
    ImageDraw.Draw(corner).polygon([(860, 1330), (1010, 1262), (1180, 1212), (1320, 1190), (1320, 1330)], fill=0)
    figure.putalpha(ImageChops.multiply(figure.getchannel("A"), corner.filter(ImageFilter.GaussianBlur(1))))
    parts = {"patung": figure}
    parts.update({f"kertas-{i}": im for i, im in enumerate(scraps(), 1)})
    for name, im in parts.items():
        im.save(f"{folder}/pikir-{name}.webp", quality=80, method=6)
        print(name, im.size)


if __name__ == "__main__":
    main(*sys.argv[1:3])
