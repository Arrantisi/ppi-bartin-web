"""Gambar panjang untuk carousel "Cara memilih": satu aliran kertas yang menyeberangi tiga slide.

Pakai:
  python3 scripts/langkah-pemilu.py public/pemilihan

Memakai pilihan-mata.webp dan aturan-paku.webp yang sudah ada di folder itu. Hasilnya
langkah-pita.webp, 2520 x 680 dan berlatar transparan: 840 px per slide. Mata untuk
langkah membaca, paku untuk memilih, lalu surat suara yang masuk kotak suara.
"""

import importlib
import sys

from PIL import Image, ImageDraw, ImageFilter

A = importlib.import_module("aturan-pemilu")
S = A.S
SIZE = (2520, 680)


def wave(size):
    """Topeng pita bergelombang yang keluar dari kedua ujung gambar."""
    upper = A.curve([(-60, 330), (260, 190), (700, 170), (1130, 330), (1600, 300), (1980, 150), (2580, 210)])
    lower = A.curve([(2580, 470), (2000, 440), (1620, 590), (1120, 610), (700, 450), (270, 470), (-60, 610)])
    big = Image.new("L", (size[0] * 2, size[1] * 2), 0)
    ImageDraw.Draw(big).polygon([(x * 2, y * 2) for x, y in upper + lower], fill=255)
    return big.resize(size, Image.LANCZOS)


def drop(board, im, center):
    """Letakkan gambar transparan dengan bayangan lembut."""
    xy = (int(center[0] - im.width / 2), int(center[1] - im.height / 2))
    shade = Image.new("RGBA", board.size, (0, 0, 0, 0))
    dark = Image.new("RGBA", im.size, (0, 0, 0, 255))
    dark.putalpha(im.getchannel("A").point(lambda v: int(v * 0.5)))
    shade.paste(dark, (xy[0] + 10, xy[1] + 16), dark)
    board.alpha_composite(shade.filter(ImageFilter.GaussianBlur(14)))
    layer = Image.new("RGBA", board.size, (0, 0, 0, 0))
    layer.paste(im, xy, im)
    board.alpha_composite(layer)


def ballot_box():
    """Kotak suara hitam bercelah; surat suaranya baru masuk separuh."""
    board = Image.new("RGBA", (640, 660), (0, 0, 0, 0))
    top = [(120, 270), (520, 270), (610, 350), (30, 350)]
    front = [(30, 350), (610, 350), (580, 640), (60, 640)]

    def face(points, tone):
        mask = Image.new("L", board.size, 0)
        ImageDraw.Draw(mask).polygon(points, fill=255)
        im = S.grain(Image.new("RGB", board.size, tone), 40)
        im.putalpha(mask.filter(ImageFilter.GaussianBlur(0.8)))
        board.alpha_composite(im)

    face(top, (92, 92, 88))
    ImageDraw.Draw(board).polygon([(150, 300), (490, 300), (502, 318), (138, 318)], fill=S.INK + (255,))
    # Bagian surat suara di bawah celah tidak terlihat.
    paper = Image.new("RGBA", board.size, (0, 0, 0, 0))
    A.stick(paper, S.ballot((290, 236)).resize((370, 302), Image.LANCZOS), (322, 170), -5)
    paper.paste((0, 0, 0, 0), (0, 311, board.width, board.height))
    board.alpha_composite(paper)
    face(front, (34, 34, 34))
    label = S.paper((400, 140))
    S.printed(label, (24, 12), "KOTAK SUARA", S.font("anton", 66), S.RED)
    A.stick(board, label, (320, 490), -2)
    return board


def main(folder):
    board = A.river(None, SIZE, wave)
    eye = Image.open(f"{folder}/pilihan-mata.webp").convert("RGBA")
    nail = Image.open(f"{folder}/aturan-paku.webp").convert("RGBA")
    drop(board, eye.rotate(3, Image.BICUBIC, expand=True), (430, 330))
    drop(board, nail.resize((536, 661), Image.LANCZOS), (1270, 338))
    drop(board, ballot_box(), (2090, 345))
    board.save(f"{folder}/langkah-pita.webp", quality=78, method=6)
    print(board.size)


if __name__ == "__main__":
    main(sys.argv[1])
