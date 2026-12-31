"""Huruf S-U-A-R-A-M-U untuk judul sampul "sudah memilih": tiap huruf digunting dari
kertas kusut, dengan serat putih di tepinya.

    python3 scripts/judul-sudah-memilih.py public/pemilihan [pratinjau.png]

Hasilnya sudah-memilih-huruf-1..7.webp. Semua gambarnya setinggi HEIGHT dengan huruf di
tengah, jadi `voted-cover.tsx` cukup menjajarkannya.
"""

import importlib.util
import os
import sys

from PIL import Image, ImageChops, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("sudah", os.path.join(HERE, "sudah-memilih-pemilu.py"))
V = importlib.util.module_from_spec(spec)
spec.loader.exec_module(V)
S = V.S

SIZE = 400
PAD = 30
HEIGHT = 420


def cut(text, color, seed):
    face = S.font("anton", SIZE)
    x0, y0, x1, y1 = face.getbbox(text)
    _, flat0, _, flat1 = face.getbbox("M")
    size = (x1 - x0 + PAD * 2, HEIGHT)
    glyph = Image.new("L", size, 0)
    # Tengahnya huruf datar, supaya lengkung S dan U duduk di garis yang sama.
    ImageDraw.Draw(glyph).text((PAD - x0, (HEIGHT - flat0 - flat1) / 2), text, font=face, fill=255)

    def trim(grow, wobble, cell):
        """Tepi guntingan: dilebarkan `grow` piksel, bergelombang pelan sebesar `wobble`."""
        soft = glyph.resize((size[0] // 2, HEIGHT // 2), Image.BOX).filter(ImageFilter.MaxFilter(grow + 1 | 1))
        soft = soft.resize(size, Image.BICUBIC).filter(ImageFilter.GaussianBlur(3))
        noise = Image.effect_noise((size[0] // cell + 2, HEIGHT // cell + 2), 90).resize(size, Image.BICUBIC)
        soft = ImageChops.add(soft, noise.point(lambda v: int((v - 128) * wobble) + 128), offset=-128)
        return soft.point(lambda v: max(0, min(255, (v - 112) * 7)))

    body = trim(0, 0.35, 26)
    # Seratnya selebar 5 sampai 9 piksel, lebih kasar dari guntingannya.
    rim = ImageChops.lighter(trim(6, 0.5, 14), body.filter(ImageFilter.MaxFilter(7)))
    paper = V.sheet(size, color, 0.95 if color == S.INK else 0.6, 0.8, seed)
    return V.stack(paper, V.smooth(body), V.smooth(rim), shadow=0.5, drop=(5, 9), blur=7)


def main(folder, preview=None):
    letters = [cut(ch, S.RED if i > 4 else S.INK, 3 + i * 5) for i, ch in enumerate("SUARAMU")]
    for i, im in enumerate(letters, 1):
        im.save(f"{folder}/sudah-memilih-huruf-{i}.webp", quality=82, method=6)
        print(i, im.size)
    if preview:
        whole = Image.new("RGBA", (sum(im.width - 44 for im in letters) + 60, HEIGHT + 20), (*S.CREAM, 255))
        x = 10
        for im in letters:
            whole.alpha_composite(im, (x, 10))
            x += im.width - 44
        whole.convert("RGB").save(preview)


if __name__ == "__main__":
    main(*sys.argv[1:])
