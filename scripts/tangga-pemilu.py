"""Tangga beton melayang untuk poster "Naik bersama" di halaman "sudah memilih".

    python3 scripts/tangga-pemilu.py public/pemilihan [pratinjau.png]

Setiap anak tangga dihitung sebagai balok tiga dimensi yang dilihat dari bawah, lalu
digunting seperti kertas. Hasilnya tangga-*.webp; letak tiap potongan dalam persen
panggung 1200 x 2100 dicetak untuk disalin ke `stairs-poster.tsx`.
"""

import importlib.util
import math
import os
import random
import sys

from PIL import Image, ImageChops, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("sudah", os.path.join(HERE, "sudah-memilih-pemilu.py"))
V = importlib.util.module_from_spec(spec)
spec.loader.exec_module(V)
S = V.S

W, H = 1200, 2100
# Ruang di luar panggung, untuk anak tangga terdekat di layar yang lebih lebar.
SIDE, FOOT = 800, 420
FOCAL = 2000
PITCH = math.radians(31)
LENGTH, DEPTH, THICK = 3.3, 1.45, 0.62
# Tengah anak tangga di panggung (bagian lebar dan tinggi), dari yang terdekat.
PATH = [
    (0.23, 0.965), (0.235, 0.782), (0.41, 0.638), (0.585, 0.515), (0.70, 0.418), (0.765, 0.352),
    (0.785, 0.297), (0.77, 0.251), (0.74, 0.212), (0.715, 0.179), (0.71, 0.150), (0.725, 0.124),
    (0.755, 0.100), (0.79, 0.078), (0.825, 0.058), (0.855, 0.040), (0.878, 0.024), (0.895, 0.010),
]
# Putarannya, derajat; positif berarti ujung kanannya menjauh.
YAW = [36, 24, -7, -19, -27, -30, -27, -20, -9, 4, 15, 22, 24, 20, 12, 4, -4, -8]
# Yang jauh digabung supaya gambarnya tidak terlalu banyak.
GROUPS = [[0], [1], [2], [3], [4], [5], [6], [7], [8, 9], [10, 11, 12], [13, 14, 15, 16, 17]]


def project(p):
    """Titik dunia ke panggung; kameranya di titik nol, mendongak sebesar PITCH."""
    x, y, z = p
    c, s = math.cos(PITCH), math.sin(PITCH)
    up, far = y * c - z * s, y * s + z * c
    return W / 2 + FOCAL * x / far + SIDE, H / 2 - FOCAL * up / far


def unproject(sx, sy, far):
    x, up = (sx - W / 2) * far / FOCAL, (H / 2 - sy) * far / FOCAL
    c, s = math.cos(PITCH), math.sin(PITCH)
    return x, up * c + far * s, far * c - up * s


def solve(quad, size):
    """Koefisien transformasi perspektif dari empat sudut hasil ke gambar tekstur."""
    w, h = size
    rows = []
    for (x, y), (u, v) in zip(quad, [(0, 0), (w, 0), (w, h), (0, h)]):
        rows.append([x, y, 1, 0, 0, 0, -u * x, -u * y, u])
        rows.append([0, 0, 0, x, y, 1, -v * x, -v * y, v])
    for i in range(8):
        k = max(range(i, 8), key=lambda r: abs(rows[r][i]))
        rows[i], rows[k] = rows[k], rows[i]
        rows[i] = [v / rows[i][i] for v in rows[i]]
        for r in range(8):
            if r != i:
                rows[r] = [a - rows[r][i] * b for a, b in zip(rows[r], rows[i])]
    return [row[8] for row in rows]


def concrete(size, seed):
    """Beton cor: noda tegak, bercak, dan retak halus."""
    w, h = size
    rnd = random.Random(seed)
    noise = lambda a, b, sigma: Image.effect_noise((max(2, w // a), max(2, h // b)), sigma).resize(size, Image.BICUBIC)
    im = Image.blend(noise(40, 30, 70), noise(7, 90, 80), 0.45)
    im = Image.blend(im, noise(3, 3, 80), 0.14)
    im = Image.blend(im, V.crumple(size, 0.9, 1.0, seed), 0.3)
    draw = ImageDraw.Draw(im)
    for _ in range(4):
        x, y = rnd.uniform(0, w), rnd.choice((0, h))
        for _ in range(rnd.randint(4, 11)):
            nx, ny = x + rnd.uniform(-14, 14), y + (1 if y < h / 2 else -1) * rnd.uniform(6, 20)
            draw.line((x, y, nx, ny), fill=52, width=rnd.choice((1, 2)))
            x, y = nx, ny
    for _ in range(26):
        x, y, r = rnd.uniform(0, w), rnd.uniform(0, h), rnd.uniform(1, 4)
        draw.ellipse((x - r, y - r, x + r, y + r), fill=64)
    return im


def face(board, mask, corners, shade, seed, size, steel=False):
    """Satu sisi balok: tekstur ditarik ke empat sudutnya, terang rata-ratanya `shade`."""
    quad = [project(p) for p in corners]
    area = sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(quad, quad[1:] + quad[:1])) / 2
    if area <= 0:
        return
    x0, y0 = (max(0, int(min(q[i] for q in quad)) - 2) for i in (0, 1))
    x1, y1 = min(board.width, int(max(q[0] for q in quad)) + 3), min(board.height, int(max(q[1] for q in quad)) + 3)
    if x1 <= x0 or y1 <= y0:
        return
    local = [(x - x0, y - y0) for x, y in quad]
    tex = concrete(size, seed)
    if steel:
        tex = tex.point(lambda v: 128 + (v - 128) // 3)
        rivets = ImageDraw.Draw(tex)
        for x in range(size[1] // 5, size[0], max(30, size[1] // 2)):
            for y in (size[1] * 0.14, size[1] * 0.86):
                r = max(2, size[1] * 0.035)
                rivets.ellipse((x - r, y - r, x + r, y + r), fill=230)
    tone = tex.point(lambda v: max(0, min(255, int(shade + (v - 128) * (0.16 + shade / 420)))))
    # Tepinya aus dan lebih terang.
    rim = Image.new("L", size, 0)
    ImageDraw.Draw(rim).rectangle((0, 0, size[0] - 1, size[1] - 1), outline=255, width=3)
    tone = ImageChops.add(tone, ImageChops.multiply(rim.filter(ImageFilter.GaussianBlur(1.4)), S.worn(size, 0.6)).point(lambda v: int(v * 0.34)))
    flat = tone.transform((x1 - x0, y1 - y0), Image.PERSPECTIVE, solve(local, size), Image.BICUBIC)
    cut = Image.new("L", flat.size, 0)
    ImageDraw.Draw(cut).polygon(local, fill=255)
    cut = cut.filter(ImageFilter.MaxFilter(3))
    board.paste(flat, (x0, y0), cut)
    mask.paste(255, (x0, y0), cut)


def box(board, mask, centre, axes, half, shades, seed, res, steel=False):
    """Balok; `axes` arah panjang, atas, dan dalamnya."""
    def at(a, b, c):
        return tuple(centre[k] + axes[0][k] * half[0] * a + axes[1][k] * half[1] * b + axes[2][k] * half[2] * c for k in range(3))

    long, high, deep = (max(24, int(v * res * 2)) for v in half)
    front, side, under = shades
    sides = [
        ([at(-1, -1, -1), at(1, -1, -1), at(1, -1, 1), at(-1, -1, 1)], under, (long, deep)),
        ([at(1, 1, -1), at(1, 1, 1), at(1, -1, 1), at(1, -1, -1)], side, (deep, high)),
        ([at(-1, 1, 1), at(-1, 1, -1), at(-1, -1, -1), at(-1, -1, 1)], side, (deep, high)),
        ([at(-1, 1, -1), at(1, 1, -1), at(1, -1, -1), at(-1, -1, -1)], front, (long, high)),
        ([at(1, 1, 1), at(-1, 1, 1), at(-1, -1, 1), at(1, -1, 1)], front, (long, high)),
    ]
    for k, (corners, shade, size) in enumerate(sides):
        face(board, mask, corners, shade, seed + k, size, steel)


def unit(v):
    n = math.sqrt(sum(a * a for a in v))
    return tuple(a / n for a in v)


def cross(a, b):
    return a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]


def geometry():
    steps = []
    for i, (fx, fy) in enumerate(PATH):
        far = 5.7 * 1.222 ** i
        centre = unproject(fx * W, fy * H, far)
        yaw = math.radians(YAW[i])
        along = (math.cos(yaw), 0, math.sin(yaw))
        steps.append((centre, along, (0, 1, 0), (-math.sin(yaw), 0, math.cos(yaw)), far))
    return steps


def outline(size, lines, width):
    im = Image.new("L", size, 0)
    draw = ImageDraw.Draw(im)
    for a, b in lines:
        draw.line((*a, *b), fill=255, width=width)
    return im


def pieces():
    steps = geometry()
    canvas = (W + SIDE * 2, H + FOOT)
    for group in GROUPS:
        board, mask = Image.new("L", canvas, 0), Image.new("L", canvas, 0)
        for i in reversed(group):
            centre, along, up, deep, far = steps[i]
            res = min(330, FOCAL / far * 1.1)
            if i:
                # Tulang baja dari anak tangga sebelumnya, di balik ujung kanannya.
                grip = lambda s: tuple(s[0][k] + s[1][k] * LENGTH * 0.25 + s[3][k] * DEPTH * 0.18 for k in range(3))
                a, b = grip(steps[i - 1]), grip(steps[i])
                way = unit(tuple(q - p for p, q in zip(a, b)))
                flat = unit(cross(way, (0, 0, 1)))
                mid = tuple((p + q) / 2 for p, q in zip(a, b))
                box(board, mask, mid, (way, flat, unit(cross(way, flat))), (math.dist(a, b) / 2, 0.4, 0.4), (46, 28, 16), 900 + i * 7, min(res, 200), True)
            box(board, mask, centre, (along, up, deep), (LENGTH / 2, THICK / 2, DEPTH / 2), (172, 112, 40), 100 + i * 11, res)
        x0, y0, x1, y1 = mask.getbbox()
        pad = 26
        crop = (max(0, x0 - pad), max(0, y0 - pad), min(canvas[0], x1 + pad), min(canvas[1], y1 + pad))
        body, cut = board.crop(crop), mask.crop(crop)
        near = max(0.25, 1 - group[0] * 0.09)
        grow = max(3, round(9 * near)) | 1
        rough = Image.effect_noise((max(2, cut.width // 12), max(2, cut.height // 12)), 90).resize(cut.size, Image.BICUBIC)
        wide = cut.filter(ImageFilter.MaxFilter(grow)).filter(ImageFilter.GaussianBlur(2.4 * near))
        rim = ImageChops.add(wide, rough.point(lambda v: int((v - 128) * 0.5) + 128), offset=-128).point(lambda v: max(0, min(255, (v - 96) * 6)))
        rim = ImageChops.lighter(rim, cut)
        # Hitam putihnya hangat, sewarna tinta dan krem halamannya.
        tint = S.grain(S.duotone(body, S.INK, (240, 240, 226)), 24).convert("RGB")
        yield V.stack(tint, V.smooth(cut), rim, shadow=0.55, drop=(round(10 * near), round(16 * near)), blur=max(3, 14 * near)), crop[:2]


def title():
    """NAIK / BERSAMA yang menjauh ke kanan; yang kedua garis tepinya, di depan tangganya."""
    size = (1500, 1560)
    flat = Image.new("L", size, 0)
    draw = ImageDraw.Draw(flat)
    y = 0
    for word, high in (("NAIK", 800), ("BERSAMA", 700)):
        face_ = S.font("anton", 700)
        x0, y0, x1, y1 = face_.getbbox(word)
        tile = Image.new("L", (x1 - x0, y1 - y0), 0)
        ImageDraw.Draw(tile).text((-x0, -y0), word, font=face_, fill=255)
        flat.paste(tile.resize((size[0] - 12, high), Image.LANCZOS), (6, y + 6))
        y += high + 48
    # Kiri tinggi dan dekat, kanan mengecil ke titik hilang di belakang tangganya.
    out = (780, 1080)
    quad = [(4, 4), (772, 290), (772, 830), (4, 1072)]
    solid = flat.transform(out, Image.PERSPECTIVE, solve(quad, size), Image.BICUBIC)
    solid = solid.filter(ImageFilter.GaussianBlur(0.6))
    fill = S.grain(Image.new("RGB", out, S.CREAM), 26).convert("RGBA")
    fill.putalpha(ImageChops.multiply(solid, S.worn(out, 0.42)))
    edge = ImageChops.subtract(solid.filter(ImageFilter.MaxFilter(3)), solid.filter(ImageFilter.MinFilter(3)))
    line = Image.new("RGBA", out, (*S.CREAM, 0))
    line.putalpha(edge)
    return fill, line


def sketch():
    """Gambar kerja tangganya: rangka tiap balok, garis bantu, dan titik silang."""
    size = (460, 700)
    steps = geometry()
    im = Image.new("RGBA", size, (*S.INK, 0))
    layer = Image.new("L", size, 0)
    draw = ImageDraw.Draw(layer)
    fit = lambda q: ((q[0] - SIDE + 130) * 0.285 + 28, q[1] * 0.285 + 62)
    for centre, along, up, deep, _ in steps:
        at = lambda a, b, c: fit(project(tuple(centre[k] + along[k] * LENGTH / 2 * a + up[k] * THICK / 2 * b + deep[k] * DEPTH / 2 * c for k in range(3))))
        for a in (-1, 1):
            for b in (-1, 1):
                draw.line((*at(a, b, -1), *at(a, b, 1)), fill=255, width=2)
                draw.line((*at(a, -1, b), *at(a, 1, b)), fill=255, width=2)
                draw.line((*at(-1, a, b), *at(1, a, b)), fill=255, width=2)
    for x in (120, 390):
        for y in range(20, 690, 14):
            draw.line((x, y, x, y + 6), fill=150, width=2)
    for x, y in ((420, 34), (420, 668)):
        draw.line((x - 170, y, x + 34, y), fill=255, width=2)
        draw.line((x, y - 30, x, y + 30), fill=255, width=2)
        draw.ellipse((x - 7, y - 7, x + 7, y + 7), outline=255, width=3)
    im.putalpha(layer)
    return im


def main(folder, preview=None):
    whole = Image.new("RGBA", (W + SIDE * 2, H + FOOT), (*S.RED, 255))
    done = []
    for n, (im, (x, y)) in enumerate(pieces(), 1):
        im.save(f"{folder}/tangga-{n}.webp", quality=78, method=6)
        done.append((im, (x, y)))
        print(f"{{ src: tangga{n}, left: {(x - SIDE) / W * 100:.2f}, top: {y / H * 100:.2f}, width: {im.width / W * 100:.2f} }},")
    fill, line = title()
    fill.save(f"{folder}/tangga-judul.webp", quality=80, method=6)
    line.save(f"{folder}/tangga-judul-garis.webp", quality=80, method=6)
    drawing = sketch()
    drawing.save(f"{folder}/tangga-sketsa.webp", quality=80, method=6)
    whole.alpha_composite(fill, (SIDE + 30, 70))
    for im, at in reversed(done):
        whole.alpha_composite(im, at)
    whole.alpha_composite(line, (SIDE + 30, 70))
    whole.alpha_composite(drawing.resize((300, 456)), (SIDE + 880, 1240))
    if preview:
        ImageDraw.Draw(whole).rectangle((SIDE, 0, SIDE + W, H), outline=(0, 0, 0, 255), width=3)
        whole.convert("RGB").resize((whole.width // 3, whole.height // 3), Image.LANCZOS).save(preview)


if __name__ == "__main__":
    main(*sys.argv[1:])
