"""Kertas kalender sobek di halaman "sudah memilih" dan turus yang ditulis di atasnya.

    python3 scripts/kalender-pemilu.py public/pemilihan

Hasilnya kalender-kertas.webp: kertas tebal berserat dengan gelombang dan lipatan
yang sangat halus. Ditarik mengikuti ukuran lembarnya, jadi tidak berisi tulisan.

Turusnya lima sapuan spidol, kalender-turus-1..5.webp, dipotong pas supaya ringan.
Letaknya (persen dari bidang TALLY) dicetak untuk PENS di calendar-poster.tsx.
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

SIZE = (900, 1260)
TALLY = (1000, 820)


def paper():
    rnd = random.Random(28)
    w, h = SIZE
    flat = Image.new("RGB", SIZE, (243, 239, 224))
    # Gelombang kertas yang lama tergantung, lalu bintik seratnya.
    wave = Image.effect_noise((5, 9), 60).resize(SIZE, Image.BICUBIC).filter(ImageFilter.GaussianBlur(40))
    fine = Image.effect_noise(SIZE, 34).filter(ImageFilter.GaussianBlur(0.9))
    tone = ImageChops.add(wave.point(lambda v: int((v - 128) * 0.3) + 128), fine.point(lambda v: int((v - 128) * 0.9) + 128), offset=-128)
    fold = Image.open("public/pemilihan/kertas-kusut.webp").convert("L").resize(SIZE, Image.BICUBIC)
    fold = ImageOps.autocontrast(fold, cutoff=1).filter(ImageFilter.GaussianBlur(1.6))
    tone = ImageChops.add(tone, fold.point(lambda v: int((v - 128) * 0.34) + 128), offset=-128)
    out = ImageChops.overlay(flat, Image.merge("RGB", [tone] * 3))
    fibre = Image.new("L", SIZE, 0)
    draw = ImageDraw.Draw(fibre)
    for _ in range(300):
        x, y, a, r = rnd.uniform(0, w), rnd.uniform(0, h), rnd.uniform(0, 6.28), rnd.uniform(30, 90)
        # Serat pendek yang melengkung, seperti pada kertas daur ulang.
        draw.arc((x - r, y - r, x + r, y + r), a * 57, a * 57 + rnd.uniform(5, 16), fill=rnd.randint(30, 90), width=1)
    out.paste((150, 138, 112), (0, 0), fibre.filter(ImageFilter.GaussianBlur(0.5)))
    # Pinggirnya sedikit lebih gelap karena sering dipegang.
    edge = Image.new("L", SIZE, 70)
    ImageDraw.Draw(edge).rectangle((26, 26, w - 26, h - 26), fill=0)
    out.paste((196, 184, 154), (0, 0), edge.filter(ImageFilter.GaussianBlur(24)))
    # Lubang perforasi tempat lembarnya disobek; letaknya sama dengan PERFORATION di paper-tear.ts.
    holes = Image.new("L", SIZE, 0)
    draw = ImageDraw.Draw(holes)
    for x in range(6, w, 15):
        draw.ellipse((x, h * 0.045 - 2, x + 6, h * 0.045 + 2), fill=150)
    out.paste((104, 92, 70), (0, 0), holes.filter(ImageFilter.GaussianBlur(0.7)))
    return out


def swipe(length, width, seed):
    """Satu sapuan spidol tebal dari atas ke bawah: pangkalnya basah, ujungnya mengering."""
    rnd = random.Random(seed)
    pad = 24
    size = (width + pad * 2, length + pad * 2)
    body = Image.new("L", size, 0)
    draw = ImageDraw.Draw(body)
    a, b, c = (rnd.uniform(0, 6.28) for _ in range(3))
    left, right = [], []
    for y in range(0, length + 1, 4):
        t = y / length
        # Tangan tidak pernah lurus sempurna, tetapi tetap mantap.
        mid = size[0] / 2 + 5 * math.sin(t * 3.1 + a)
        half = width / 2 * (0.93 + 0.05 * math.sin(t * 5 + b) + 0.02 * math.sin(t * 23 + c))
        # Pangkal dan ujungnya membulat seperti mata spidol pahat.
        half *= min(1, 0.72 + y / 40) * min(1, 0.8 + (length - y) / 60)
        left.append((mid - half, y + pad + 6 * math.sin(a)))
        right.append((mid + half, y + pad - 6 * math.sin(a)))
    draw.polygon(left + right[::-1], fill=255)
    body = body.filter(ImageFilter.GaussianBlur(1.4))
    # Serat spidol: garis panjang searah sapuan, makin renggang di ujung.
    streak = Image.effect_noise((size[0] // 3, 9), 90).resize(size, Image.BICUBIC)
    fine = Image.effect_noise((size[0], length // 14), 70).resize(size, Image.BICUBIC)
    dry = Image.linear_gradient("L").resize(size).point(lambda v: int(max(0, v - 120) ** 1.25 / 10))
    ink = ImageChops.subtract(ImageChops.blend(streak, fine, 0.45), dry)
    ink = ink.point(lambda v: max(0, min(255, int((v - 62) * 9))))
    return ImageChops.multiply(body, ink)


def tallies(folder):
    """Empat garis tegak berjarak sama dan satu coretan merah yang membelahnya tepat di tengah."""
    pens = [
        ((236, 52), (224, 762), 104), ((414, 66), (408, 748), 104),
        ((588, 48), (594, 768), 104), ((766, 62), (772, 752), 104),
        ((40, 640), (960, 176), 108),
    ]
    for i, ((x0, y0), (x1, y1), width) in enumerate(pens):
        mask = swipe(int(math.hypot(x1 - x0, y1 - y0)), width, 50 + i)
        mask = mask.rotate(math.degrees(math.atan2(x1 - x0, y1 - y0)), Image.BICUBIC, expand=True)
        full = Image.new("L", TALLY, 0)
        full.paste(mask, (round((x0 + x1 - mask.width) / 2), round((y0 + y1 - mask.height) / 2)))
        if i == 4:
            # Percikan tinta di ujung coretannya.
            rnd, dots = random.Random(9), ImageDraw.Draw(full)
            for _ in range(9):
                x, y, r = rnd.uniform(930, 992), rnd.uniform(110, 215), rnd.uniform(1.5, 5)
                dots.ellipse((x - r, y - r, x + r, y + r), fill=255)
        box = full.getbbox()
        im = Image.new("RGBA", TALLY, (*(S.RED if i == 4 else S.INK), 0))
        im.putalpha(full)
        im.crop(box).save(f"{folder}/kalender-turus-{i + 1}.webp", quality=84, method=6)
        w, h = TALLY
        print([round(v, 2) for v in (box[0] / w * 100, box[1] / h * 100, (box[2] - box[0]) / w * 100, (box[3] - box[1]) / h * 100)])


if __name__ == "__main__":
    tallies(sys.argv[1])
    paper().save(f"{sys.argv[1]}/kalender-kertas.webp", quality=86, method=6)
