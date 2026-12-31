"""Pemandangan kertas sobek untuk halaman "sudah memilih": matahari merah, jembatan air
batu seperti di Türkiye, tebing kertas, dan sosok bermantel yang berdiri di balok beton.

    python3 scripts/sudah-memilih-pemilu.py public/pemilihan [lapisan ...]

Sosoknya digambar di sini, bukan foto. Hasilnya lapisan sudah-memilih-*.webp; tanpa
nama lapisan semuanya dibuat ulang. Letak tiap lapisan di kanvas 1200 x 1500 dicetak dalam persen
lebar kanvas, untuk disalin ke `voted-cover.tsx`.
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

W, H = 1200, 1500
FIBRE = (255, 255, 244)
CREASE = Image.open("public/pemilihan/kertas-kusut.webp").convert("L")


def rough(seed, octaves):
    """Fungsi derau halus satu dimensi; `octaves` berisi (panjang gelombang, tinggi)."""
    rnd = random.Random(seed)
    rows = [([rnd.uniform(-1, 1) for _ in range(int(4000 / size) + 4)], size, high) for size, high in octaves]

    def at(x):
        total = 0
        for values, size, high in rows:
            i, t = divmod(x / size, 1)
            t = t * t * (3 - 2 * t)
            a, b = values[int(i) % len(values)], values[(int(i) + 1) % len(values)]
            total += high * (a + (b - a) * t)
        return total

    return at


def crumple(size, strength, zoom=1.0, seed=0):
    """Terang gelap lipatan kertas, 128 berarti datar."""
    w, h = (round(v / zoom) for v in size)
    x, y = (seed * 137) % max(1, CREASE.width - w), (seed * 211) % max(1, CREASE.height - h)
    tile = CREASE.crop((x, y, x + w, y + h)) if x + w <= CREASE.width and y + h <= CREASE.height else CREASE
    tile = ImageOps.autocontrast(tile.resize(size, Image.LANCZOS), cutoff=1)
    return tile.point(lambda v: int(128 + (v - 128) * strength))


def sheet(size, color, strength, zoom=1.0, seed=0):
    im = Image.new("RGB", size, color)
    fold = crumple(size, strength, zoom, seed)
    im = ImageChops.overlay(im, Image.merge("RGB", [fold] * 3)) if sum(color) > 90 else ImageChops.add(
        im, Image.merge("RGB", [fold.point(lambda v: max(0, int((v - 105) * 0.42)))] * 3))
    return S.grain(im, 30)


def smooth(mask):
    return mask.filter(ImageFilter.GaussianBlur(0.8))


def stack(body, body_mask, rim_mask, shadow=0.42, drop=(-3, -9), blur=13, rim=FIBRE):
    """Lembar kertas dengan serat putih di sobekannya dan bayangan di belakangnya."""
    out = Image.new("RGBA", body.size, (0, 0, 0, 0))
    dark = Image.new("L", body.size, 0)
    dark.paste(rim_mask, drop)
    out.putalpha(dark.filter(ImageFilter.GaussianBlur(blur)).point(lambda v: int(v * shadow)))
    fibre = S.grain(Image.new("RGB", body.size, rim), 34).convert("RGBA")
    fibre.putalpha(rim_mask)
    out.alpha_composite(fibre)
    # Bayangan tipis di pinggir warnanya, supaya seratnya terasa tebal.
    edge = ImageChops.subtract(body_mask, body_mask.filter(ImageFilter.GaussianBlur(5)))
    body = Image.composite(Image.new("RGB", body.size, S.INK), body, edge.point(lambda v: int(v * 0.5)))
    top = body.convert("RGBA")
    top.putalpha(body_mask)
    out.alpha_composite(top)
    return out


def ridge(points, seed, color, strength=0.6, rim=(5, 24), zoom=1.0, wild=1.0, fibre=FIBRE):
    """Tebing kertas: sobekannya mengikuti `points`, lalu penuh sampai ke dasar kanvas."""
    small = rough(seed, [(170, 24 * wild), (61, 13 * wild), (23, 6 * wild), (9, 3.2), (4, 1.6)])
    wide = rough(seed + 50, [(90, 1), (31, 0.7), (11, 0.4)])

    def base(x):
        for (x0, y0), (x1, y1) in zip(points, points[1:]):
            if x0 <= x <= x1:
                t = (x - x0) / (x1 - x0)
                t = t * t * (3 - 2 * t)
                return y0 + (y1 - y0) * t
        return points[-1][1]

    top = [(x, base(x) + small(x + 100)) for x in range(0, W + 3, 2)]
    inner = [(x, y + rim[0] + (rim[1] - rim[0]) * min(1, abs(wide(x + 100)))) for x, y in top]
    masks = []
    for line in (inner, top):
        mask = Image.new("L", (W, H), 0)
        ImageDraw.Draw(mask).polygon([(-5, H + 5), (-5, line[0][1]), *line, (W + 5, H + 5)], fill=255)
        masks.append(smooth(mask))
    return stack(sheet((W, H), color, strength, zoom, seed), *masks, rim=fibre)


def sun(r=330):
    size = (r * 2 + 70, r * 2 + 70)
    c = size[0] / 2
    wave = rough(8, [(140, 7), (47, 5), (17, 3), (6, 1.8)])
    wide = rough(9, [(120, 1), (40, 0.7), (13, 0.4)])
    outer, inner = [], []
    for i in range(1440):
        a = math.radians(i / 4)
        # Ujung deraunya disambung ke awalnya supaya lingkarannya tertutup rapi.
        t = max(0, (i - 1240) / 200)
        far = r + wave(i * 1.5) * (1 - t) + wave(0) * t
        thin = 2 + 11 * min(1, abs(wide(i * 1.5) * (1 - t) + wide(0) * t))
        outer.append((c + far * math.cos(a), c + far * math.sin(a)))
        inner.append((c + (far - thin) * math.cos(a), c + (far - thin) * math.sin(a)))
    masks = []
    for line in (inner, outer):
        mask = Image.new("L", size, 0)
        ImageDraw.Draw(mask).polygon(line, fill=255)
        masks.append(smooth(mask))
    return stack(sheet(size, S.RED, 0.62, 1.0, 3), *masks, shadow=0.34, drop=(4, 8), rim=(240, 178, 165))


def aqueduct():
    """Dinding batu berlengkung, dirender dengan menembakkan sinar dari mata ke dindingnya."""
    w, h = 800, 1070
    thick, span, pier = 1.15, 2.5, 0.75
    pitch = span + pier

    def solid(u, v):
        if u < 0 or v > 5.6:
            return False
        s = (u - 0.55) % pitch
        if u < 0.55 or s > span:
            return True
        r = span / 2
        return v > 3.35 and (s - r) ** 2 + (v - 3.35) ** 2 > r * r

    # Dinding di sumbu u, tinggi v, tebal z. Kamera di kiri depan, rendah, menghadap menyusur dinding.
    eye = (11.6, 1.15, -5.2)
    yaw = math.radians(-47)
    gray, alpha = Image.new("L", (w, h), 0), Image.new("L", (w, h), 0)
    px, pa = gray.load(), alpha.load()
    f = 1.18
    for y in range(h):
        for x in range(w):
            dx, dy = ((x + 0.5) / w - 0.5) / f, (0.7598 - (y + 0.5) / h) * h / w / f
            ru = dx * math.cos(yaw) + math.sin(yaw)
            rz = -dx * math.sin(yaw) + math.cos(yaw)
            if rz <= 0.02:
                continue
            t0 = -eye[2] / rz
            u, v = eye[0] + ru * t0, eye[1] + dy * t0
            far = max(0, min(1, (t0 - 4) / 14))
            if v < -3:
                continue
            if solid(u, v):
                px[x, y] = int(188 - 22 * far + 6 * math.sin(u * 3.1))
                pa[x, y] = 255
                continue
            steps = 20
            for i in range(1, steps + 1):
                t = t0 + thick / rz * i / steps
                u2, v2 = eye[0] + ru * t, eye[1] + dy * t
                if solid(u2, v2):
                    # Bagian dalam lengkungan: makin dalam makin gelap.
                    px[x, y] = int(66 - 34 * i / steps + 14 * far)
                    pa[x, y] = 255
                    break
    size = (w, h)
    gray, alpha = (im.filter(ImageFilter.GaussianBlur(0.9)) for im in (gray, alpha))
    return concrete(gray, alpha)


def concrete(gray, alpha):
    """Beton: bercak besar, aliran air ke bawah, lalu pori."""
    size = gray.size
    blotch = Image.effect_noise((size[0] // 20, size[1] // 20), 90).resize(size, Image.BICUBIC)
    streak = Image.effect_noise((size[0] // 4, max(4, size[1] // 76)), 80).resize(size, Image.BICUBIC)
    pores = Image.effect_noise(size, 70).filter(ImageFilter.GaussianBlur(1.1))
    for layer, power in ((blotch, 0.34), (streak, 0.26), (pores, 0.6)):
        gray = ImageChops.overlay(gray, layer.point(lambda v, p=power: int(128 + (v - 128) * p)))
    out = S.grain(S.duotone(gray, S.INK, (246, 246, 232)), 34).convert("RGBA")
    out.putalpha(alpha)
    return out


def ledge():
    """Balok beton tempat sosoknya berdiri: sisi kirinya gelap, sisi depannya menurun ke jembatan."""
    k = 2
    gray, alpha = (Image.new("L", (W * k, H * k), 0) for _ in range(2))
    front = [(92, 956), (620, 1062), (620, H), (92, H)]
    side = [(-4, 976), (92, 956), (92, H), (-4, H)]
    for shape, tone in ((side, 52), (front, 172)):
        points = [(x * k, y * k) for x, y in shape]
        ImageDraw.Draw(gray).polygon(points, fill=tone)
        ImageDraw.Draw(alpha).polygon(points, fill=255)
    # Sisi depannya menggelap ke bawah, tempat kertas merahnya menutupi.
    fall = Image.linear_gradient("L").resize((W * k, 260 * k)).point(lambda v: 255 - v // 3)
    shade = Image.new("L", gray.size, 170)
    shade.paste(fall, (0, 950 * k))
    shade.paste(255, (0, 0, W * k, 950 * k))
    gray = ImageChops.multiply(gray, shade)
    # Bibir atasnya menangkap cahaya; bayangan sosoknya jatuh di dekat kakinya.
    ImageDraw.Draw(gray).line([(92 * k, 957 * k), (620 * k, 1063 * k)], fill=226, width=3 * k)
    return concrete(*(im.resize((W, H), Image.LANCZOS) for im in (gray, alpha)))


def curve(points, steps=10):
    """Garis lengkung Catmull-Rom tertutup lewat semua titiknya; titik ganda menjadi sudut."""
    out, n = [], len(points)
    for i in range(n):
        a, b, c, d = (points[(i + j) % n] for j in (-1, 0, 1, 2))
        if b == c:
            continue
        for s in range(steps):
            t = s / steps
            out.append(tuple(
                0.5 * (2 * q + (r - p) * t + (2 * p - 5 * q + 4 * r - u) * t * t + (3 * q - p - 3 * r + u) * t ** 3)
                for p, q, r, u in zip(a, b, c, d)
            ))
    return out


def figure(height=305):
    """Sosok bermantel panjang yang tertiup angin, menengadah ke mataharinya."""
    size = (1000, 1680)
    ink = Image.new("L", size, 0)
    pen = ImageDraw.Draw(ink)
    rnd = random.Random(12)
    # Wajah dari samping yang menengadah: dahi, hidung, bibir, dagu, lalu leher.
    pen.polygon(curve([
        (560, 160), (604, 168), (622, 188), (630, 206), (651, 220), (653, 229), (641, 238), (649, 250),
        (645, 257), (652, 267), (650, 285), (634, 297), (612, 304), (607, 330), (622, 372), (520, 372), (508, 300), (500, 220),
    ]), fill=255)
    # Rambut ikal: gumpalan kecil yang tidak rata di tepinya.
    pen.ellipse((474, 140, 604, 300), fill=255)
    for _ in range(420):
        a, r = rnd.uniform(2.0, 5.55), rnd.uniform(2.5, 9)
        x, y = 541 + 70 * math.cos(a) + rnd.gauss(0, 7), 218 + 84 * math.sin(a) + rnd.gauss(0, 7)
        pen.ellipse((x - r, y - r, x + r, y + r), fill=255)
    for x, y, r in ((600, 154, 15), (612, 166, 9), (588, 144, 14), (613, 152, 7), (622, 160, 5), (463, 228, 6), (470, 250, 8)):
        pen.ellipse((x - r, y - r, x + r, y + r), fill=255)
    # Celana dan sepatu.
    pen.polygon(curve([(446, 1180), (446, 1180), (440, 1330), (442, 1440), (438, 1462), (450, 1490), (520, 1500), (590, 1480), (603, 1448), (602, 1400), (622, 1280), (634, 1180), (634, 1180)]), fill=255)
    pen.polygon(curve([(448, 1478), (444, 1520), (444, 1520), (520, 1535), (620, 1556), (690, 1566), (708, 1560), (700, 1546), (650, 1530), (612, 1500), (590, 1470)]), fill=255)
    # Mantel: kerah tegak, punggung lurus, ekornya terangkat angin.
    pen.polygon(curve([
        (498, 322), (486, 350), (496, 362), (440, 410), (410, 462), (392, 560), (366, 680), (372, 760), (384, 812),
        (362, 878), (290, 940), (205, 1020), (150, 1076), (150, 1076), (196, 1100), (240, 1138), (240, 1138), (276, 1120), (304, 1132),
        (286, 1186), (286, 1186), (360, 1216), (450, 1232), (560, 1212), (620, 1218), (640, 1232), (640, 1232), (686, 1232), (686, 1232),
        (700, 1080), (712, 960), (712, 866), (732, 822), (722, 756), (704, 700), (700, 590), (690, 470), (680, 404),
        (640, 356), (606, 324), (560, 336),
    ]), fill=255)

    # Lipatan kain dan tepi yang kena cahaya, sangat samar supaya tetap terbaca sebagai siluet.
    light = Image.new("L", size, 0)
    brush = ImageDraw.Draw(light)
    folds = [
        ([(486, 420), (470, 560), (452, 720), (420, 850), (330, 990), (250, 1110)], 5, 74),
        ([(520, 430), (505, 600), (480, 780), (400, 930), (300, 1080)], 3, 52),
        ([(432, 460), (408, 600), (388, 720), (396, 800)], 4, 46),
        ([(690, 900), (676, 1040), (650, 1200)], 6, 78),
        ([(660, 900), (640, 1060), (616, 1190)], 4, 50),
        ([(642, 380), (664, 480), (676, 600), (672, 690), (700, 760)], 4, 58),
        ([(640, 690), (668, 686), (698, 700)], 3, 60),
        ([(516, 1250), (514, 1380), (520, 1480)], 4, 52),
        ([(598, 1250), (580, 1360), (586, 1440)], 4, 44),
        ([(508, 352), (560, 372), (640, 392)], 3, 56),
    ]
    for path, width, tone in folds:
        brush.line(path, fill=tone, width=width, joint="curve")
    light = light.filter(ImageFilter.GaussianBlur(4))
    face = Image.new("L", size, 0)
    ImageDraw.Draw(face).line([(618, 186), (632, 210), (652, 224), (640, 240), (650, 262), (646, 284)], fill=120, width=9, joint="curve")
    light = ImageChops.lighter(light, face.filter(ImageFilter.GaussianBlur(5)))

    box = ink.getbbox()
    scale = height / (box[3] - box[1])
    small = (round((box[2] - box[0]) * scale), height)
    out = S.grain(S.duotone(light.crop(box).resize(small, Image.LANCZOS), S.INK, (246, 246, 238)), 14).convert("RGBA")
    out.putalpha(ink.crop(box).resize(small, Image.LANCZOS))
    return out


def main(folder, only=()):
    empty = lambda: Image.new("RGBA", (W, H), (0, 0, 0, 0))
    layers = {}

    layers["matahari"] = empty()
    layers["matahari"].alpha_composite(sun(), (560, 60))

    mist = ridge([(0, 760), (260, 860), (620, 700), (1200, 560)], 21, S.CREAM, 0.24, (3, 13), wild=0.8)
    mist.alpha_composite(ridge([(0, 940), (300, 985), (640, 880), (1200, 760)], 25, (243, 244, 214), 0.26, (3, 13), wild=0.8))
    layers["kabut"] = mist

    layers["jembatan"] = empty()
    layers["jembatan"].alpha_composite(aqueduct(), (400, 135))
    layers["tebing"] = ridge([(0, 1330), (470, 1240), (760, 1010), (1000, 880), (1200, 640)], 31, S.INK, 0.9, (8, 26))
    # Sosok dan baloknya satu lapisan, supaya kakinya selalu menapak.
    layers["orang"] = ledge()
    layers["orang"].alpha_composite(figure(), (200, 700))
    layers["merah"] = ridge([(0, 1130), (240, 1090), (560, 1180), (860, 1040), (1200, 960)], 44, S.RED, 0.62, (6, 24))
    layers["dasar"] = ridge([(0, 1420), (330, 1350), (640, 1210), (840, 1230), (1200, 1090)], 57, S.INK, 1.15, (3, 12), wild=1.25, fibre=(92, 90, 84))

    whole = Image.new("RGBA", (W, H), (*S.CREAM, 255))
    for name, im in layers.items():
        whole.alpha_composite(im)
        if only and name not in only:
            continue
        x0, y0, x1, y1 = im.getchannel("A").point(lambda v: 255 if v > 3 else 0).getbbox()
        im.crop((x0, y0, x1, y1)).save(f"{folder}/sudah-memilih-{name}.webp", quality=80, method=6)
        print(f"{name}: left {x0 / 12:.2f} top {y0 / 12:.2f} width {(x1 - x0) / 12:.2f}")
    return whole


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2:])
