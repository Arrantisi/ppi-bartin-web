"""Huruf judul tebal-tipis untuk halaman pemilihan (kapital, angka, tanda baca).
Semua bentuk digambar sendiri, bukan turunan font lain.
python3 scripts/huruf-pemilihan.py public/fonts/pemilihan-judul"""
import math
import site
import sys

sys.path.append(site.getusersitepackages())
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

out = sys.argv[1]
H = 1000  # tinggi kapital
U = 1400  # satuan per em
S, Z, T = .275, .075, .09  # batang tebal, garis datar, batang tipis


def rect(x0, y0, x1, y1):
    return [(x0, y0), (x0, y1), (x1, y1), (x1, y0)]


def slant(x0, y0, x1, y1, w):
    """Garis miring dengan ujung datar; x adalah tepi kiri."""
    return [(x0, y0), (x1, y1), (x1 + w, y1), (x0 + w, y0)]


def pen(*knots, n=26):
    """Goresan lewat simpul (x, y, arah, tebal); arah dalam derajat."""
    pts = []
    for (x0, y0, a0, w0), (x1, y1, a1, w1) in zip(knots, knots[1:]):
        d = math.dist((x0, y0), (x1, y1))
        t0 = (math.cos(math.radians(a0)), math.sin(math.radians(a0)))
        t1 = (math.cos(math.radians(a1)), math.sin(math.radians(a1)))
        turn = abs((a1 - a0 + 180) % 360 - 180)
        k = d * (4 / 3 * math.tan(math.radians(max(turn, 1)) / 4) / (2 * math.sin(math.radians(max(turn, 1)) / 2)))
        c0 = (x0 + t0[0] * k, y0 + t0[1] * k)
        c1 = (x1 - t1[0] * k, y1 - t1[1] * k)
        for i in range(n + 1):
            if pts and i == 0:
                continue
            t = i / n
            u = 1 - t
            p = [u**3 * q0 + 3 * u * u * t * q1 + 3 * u * t * t * q2 + t**3 * q3 for q0, q1, q2, q3 in zip((x0, y0), c0, c1, (x1, y1))]
            v = [3 * u * u * (q1 - q0) + 6 * u * t * (q2 - q1) + 3 * t * t * (q3 - q2) for q0, q1, q2, q3 in zip((x0, y0), c0, c1, (x1, y1))]
            l = math.hypot(*v) or 1
            s = t * t * (3 - 2 * t)
            pts.append((*p, v[0] / l, v[1] / l, (w0 + (w1 - w0) * s) / 2))
    left = [(x - dy * w, y + dx * w) for x, y, dx, dy, w in pts]
    right = [(x + dy * w, y - dx * w) for x, y, dx, dy, w in pts]
    return left + right[::-1]


def stem(x=0, y0=0, y1=1, w=S):
    return rect(x, y0, x + w, y1)


def path(start, *segs, n=22):
    """Garis luar dari simpul; segmen 1 titik = lurus, 3 titik = kurva Bezier."""
    pts = [start]
    for g_ in segs:
        if len(g_) == 1:
            pts.append(g_[0])
            continue
        (x0, y0), (a, b), (c, d), (x1, y1) = pts[-1], *g_
        for i in range(1, n + 1):
            t, u = i / n, 1 - i / n
            pts.append((u**3 * x0 + 3 * u * u * t * a + 3 * u * t * t * c + t**3 * x1, u**3 * y0 + 3 * u * u * t * b + 3 * u * t * t * d + t**3 * y1))
    return pts


def L(x, y):
    return ((x, y),)


def oval(cx, cy, rx, ry, k=.62):
    """Oval agak persegi; k .55 = elips."""
    a, b = rx * k, ry * k
    return path((cx, cy + ry), ((cx + a, cy + ry), (cx + rx, cy + b), (cx + rx, cy)), ((cx + rx, cy - b), (cx + a, cy - ry), (cx, cy - ry)), ((cx - a, cy - ry), (cx - rx, cy - b), (cx - rx, cy)), ((cx - rx, cy + b), (cx - a, cy + ry), (cx, cy + ry)))


def ring2(cx, cy, rx, ry, side, top, k=.62, ki=.62):
    return [oval(cx, cy, rx, ry, k), oval(cx, cy, rx - side, ry - top, ki)]


def bowl(w, y0, y1, x0=.1, side=S, thin=Z):
    """Perut B, D, P, R: tipis di atas dan bawah, tebal di kanan."""
    m, h, a = (y0 + y1) / 2, (y1 - y0) / 2, max(x0 + .02, w - (y1 - y0) * .52)
    q, hi, ai = w - side, h - thin, max(x0 + .02, min(a, w - side - .06))
    return path((x0, y1), L(a, y1), ((a + (w - a) * .62, y1), (w, m + h * .6), (w, m)), ((w, m - h * .6), (a + (w - a) * .62, y0), (a, y0)), L(x0, y0), L(x0, y0 + thin), L(ai, y0 + thin),
                ((ai + (q - ai) * .7, y0 + thin), (q, m - hi * .65), (q, m)), ((q, m + hi * .65), (ai + (q - ai) * .7, y1 - thin), (ai, y1 - thin)), L(x0, y1 - thin))


def arm(x0, x1, y0, up=0, down=0):
    """Lengan tipis dengan ujung melebar seperti E, F, L, T."""
    y1 = y0 + Z
    return path((x0, y0), L(x0, y1), L(x1 - .15, y1), ((x1 - .07, y1), (x1 - .04, y1 + up * .35), (x1 - .03, y1 + up)), L(x1, y1 + up), L(x1, y0 - down), L(x1 - .03, y0 - down), ((x1 - .04, y0 - down * .35), (x1 - .07, y0), (x1 - .15, y0)))


def flip(c, x=None, y=None):
    return [(x - a if x is not None else a, y - b if y is not None else b) for a, b in c]


O = .012
G = {}


def g(ch, w, *c, l=.04, r=.04):
    G[ch] = (w, [p for q in c for p in (q if isinstance(q[0], list) else [q])], l, r)


g('A', .92, slant(0, 0, .31, 1, .095), slant(.92 - .31, 0, .31, 1, .28), rect(.12, .25, .70, .25 + Z), l=.005, r=.005)
g('B', .75, stem(), bowl(.70, .485, 1), bowl(.75, 0, .485 + Z), l=.06, r=.035)
CEE = path((.75, .70), L(.715, .70), ((.69, .86), (.62, .945), (.52, .945)), ((.36, .945), (.29, .78), (.29, .50)), ((.29, .22), (.37, .07), (.54, .07)), ((.63, .07), (.70, .13), (.745, .23)), L(.785, .205),
           ((.73, .07), (.62, -O), (.47, -O)), ((.18, -O), (0, .19), (0, .50)), ((0, .82), (.19, 1 + O), (.47, 1 + O)), ((.56, 1 + O), (.63, .985), (.69, .935)), L(.715, 1), L(.75, 1))
g('C', .785, CEE, l=.035, r=.025)
g('D', .87, stem(), bowl(.87, 0, 1), l=.06, r=.035)
g('E', .62, stem(), arm(0, .62, 0, up=.15), arm(0, .60, 1 - Z, down=.13), arm(0, .53, .47, up=.07, down=.07), l=.06, r=.03)
g('F', .59, stem(), arm(0, .59, 1 - Z, down=.15), arm(0, .52, .45, up=.07, down=.07), l=.06, r=.01)
g('G', .86, path((.75, .70), L(.715, .70), ((.69, .86), (.62, .945), (.52, .945)), ((.36, .945), (.29, .78), (.29, .50)), ((.29, .20), (.38, .06), (.54, .06)), L(.59, .065), L(.59, .36), L(.52, .385), L(.52, .42), L(.86, .42), L(.86, .10),
                       ((.75, .03), (.62, -O), (.47, -O)), ((.18, -O), (0, .19), (0, .50)), ((0, .82), (.19, 1 + O), (.47, 1 + O)), ((.56, 1 + O), (.63, .985), (.69, .935)), L(.715, 1), L(.75, 1)), l=.035, r=.045)
g('H', .86, stem(), stem(.86 - S), rect(0, .47, .86, .47 + Z), l=.06, r=.06)
g('I', S, stem(), l=.06, r=.06)
g('J', .54, path((.54 - S, 1), L(.54, 1), L(.54, .30), ((.54, .09), (.42, -O), (.23, -O)), ((.13, -O), (.05, .02), (0, .06)), L(.02, .25), L(.06, .25), ((.08, .12), (.13, .07), (.19, .07)), ((.25, .07), (.54 - S, .12), (.54 - S, .30))), l=.02, r=.06)
g('K', .87, stem(), slant(.165, .287, .74, 1, .11), [(.55, 0), (.365, .43), (.50, .62), (.54, .62), (.87, 0)], l=.06, r=.005)
g('L', .59, stem(), arm(0, .59, 0, up=.17), l=.06, r=.01)
g('M', 1.08, stem(0, w=T), stem(1.08 - S), slant(.45, 0, .01, 1, .27), slant(.62, 0, .83, 1, .10), l=.055, r=.06)
g('N', .85, stem(0, w=T), stem(.85 - T, w=T), slant(.85 - .30, 0, 0, 1, .30), l=.055, r=.055)
OH = ring2(.46, .5, .46, .5 + O, .28, .065, .60, .64)
g('O', .92, OH, l=.035, r=.035)
g('P', .73, stem(), bowl(.73, .41, 1), l=.06, r=.015)
g('Q', .92, OH, path((.36, .10), ((.50, .14), (.58, .02), (.70, -.06)), ((.80, -.12), (.88, -.12), (.95, -.09)), L(.95, -.13), ((.86, -.23), (.68, -.24), (.57, -.13)), ((.50, -.06), (.44, .04), (.36, .06))), l=.035, r=.02)
g('R', .83, stem(), bowl(.72, .45, 1), slant(.83 - .32, 0, .32, .53, .28), l=.06, r=.005)
ESS = path((.575, .70), L(.54, .70), ((.51, .86), (.43, .945), (.33, .945)), ((.26, .945), (.215, .905), (.215, .845)), ((.215, .76), (.32, .72), (.43, .65)), ((.56, .57), (.655, .47), (.655, .30)), ((.655, .10), (.51, -O), (.33, -O)),
           ((.24, -O), (.16, .01), (.09, .055)), L(.06, 0), L(.025, 0), L(.025, .32), L(.06, .32), ((.09, .15), (.19, .055), (.31, .055)), ((.39, .055), (.44, .10), (.44, .17)), ((.44, .26), (.34, .31), (.23, .38)),
           ((.10, .46), (.02, .55), (.02, .71)), ((.02, .90), (.15, 1 + O), (.32, 1 + O)), ((.40, 1 + O), (.46, .99), (.52, .945)), L(.54, 1), L(.575, 1))
g('S', .665, ESS, l=.035, r=.035)
g('T', .78, stem(.39 - S / 2), arm(.35, .78, 1 - Z, down=.16), flip(arm(.35, .78, 1 - Z, down=.16), x=.78), l=.02, r=.02)
g('U', .85, path((0, 1), L(S, 1), L(S, .32), ((S, .13), (.34, .07), (.47, .07)), ((.62, .07), (.85 - T, .15), (.85 - T, .34)), L(.85 - T, 1), L(.85, 1), L(.85, .34), ((.85, .11), (.69, -O), (.44, -O)), ((.15, -O), (0, .10), (0, .33))), l=.055, r=.055)
g('V', .90, slant(.34, 0, 0, 1, .29), slant(.53, 0, .90 - .10, 1, .10), l=.005, r=.005)
g('W', 1.31, slant(.28, 0, 0, 1, .28), slant(.465, 0, .62, 1, .095), slant(.80, 0, .51, 1, .28), slant(.985, 0, 1.31 - .095, 1, .095), l=.005, r=.005)
g('X', .89, slant(.89 - .32, 0, 0, 1, .32), slant(.02, 0, .89 - .14, 1, .11), l=.01, r=.01)
g('Y', .87, stem(.435 - S / 2, 0, .46), [(.30, .42), (0, 1), (.30, 1), (.57, .50), (.57, .42)], slant(.46, .42, .87 - .105, 1, .10), l=.005, r=.005)
g('Z', .75, slant(0, 0, .43, 1, .31), arm(0, .75, 0, up=.17), flip(arm(.01, .74, 0, up=.15), x=.75, y=1), l=.03, r=.03)

TWO = path((.02, .59), ((-.035, .82), (.09, 1 + O), (.36, 1 + O)), ((.60, 1 + O), (.74, .91), (.74, .755)), ((.74, .55), (.52, .43), (.31, .235)), L(.73, .235), L(.73, 0), L(0, 0), L(0, .155), ((.20, .33), (.47, .50), (.47, .76)),
           ((.47, .87), (.42, .925), (.33, .925)), ((.19, .925), (.115, .80), (.16, .565)))
SIX = [path((.725, .725), ((.75, .90), (.67, 1 + O), (.49, 1 + O)), ((.17, 1 + O), (0, .77), (0, .45)), ((0, .15), (.14, -O), (.39, -O)), ((.64, -O), (.77, .14), (.77, .33)), ((.77, .53), (.66, .655), (.50, .655)), ((.42, .655), (.34, .62), (.29, .57)),
            ((.30, .80), (.37, .93), (.50, .93)), ((.59, .93), (.61, .84), (.60, .70))), oval(.395, .315, .105, .25, .6)]
g('0', .84, ring2(.42, .5, .42, .5 + O, .30, .06, .66, .62))
g('1', .52, stem(.21), path((.21, .84), L(.30, 1), L(.21, 1), ((.17, .90), (.10, .85), (0, .83)), L(0, .77), ((.09, .77), (.16, .79), (.23, .82))), l=.03, r=.06)
g('2', .74, TWO)
g('3', .74, path((.03, .72), ((.02, .90), (.15, 1 + O), (.37, 1 + O)), ((.58, 1 + O), (.695, .90), (.695, .76)), ((.695, .64), (.62, .56), (.49, .525)), ((.65, .495), (.74, .41), (.74, .28)), ((.74, .10), (.60, -O), (.35, -O)), ((.13, -O), (0, .09), (0, .28)), L(.14, .305),
                 ((.13, .15), (.19, .065), (.30, .065)), ((.41, .065), (.46, .15), (.46, .28)), ((.46, .42), (.39, .49), (.24, .49)), L(.24, .56), ((.37, .56), (.42, .62), (.42, .75)), ((.42, .87), (.39, .935), (.31, .935)), ((.21, .935), (.155, .85), (.17, .70))))
g('4', .82, stem(.82 - S - .12), rect(0, .215, .82, .215 + .11), slant(0, .25, .47, 1, .10))
g('5', .74, path((.09, 1), L(.68, 1), L(.68, .785), L(.165, .785), L(.15, .58), ((.22, .63), (.29, .65), (.38, .65)), ((.61, .65), (.74, .53), (.74, .33)), ((.74, .12), (.59, -O), (.34, -O)), ((.13, -O), (0, .09), (0, .27)), L(.14, .295),
                 ((.13, .14), (.19, .065), (.29, .065)), ((.41, .065), (.46, .16), (.46, .32)), ((.46, .49), (.41, .57), (.31, .57)), ((.24, .57), (.18, .53), (.14, .46)), L(.06, .46)))
g('6', .77, SIX)
g('9', .77, [flip(c, x=.77, y=1) for c in SIX])
g('7', .74, path((0, 1), L(.74, 1), L(.74, .93), ((.60, .72), (.45, .42), (.43, 0)), L(.12, 0), ((.16, .30), (.32, .56), (.53, .775)), L(.13, .775), ((.09, .775), (.06, .74), (.05, .66)), L(0, .66)), l=.03, r=.02)
g('8', .77, [*ring2(.385, .745, .345, .255 + O, .245, .06, .58), *ring2(.385, .27, .385, .27 + O, .27, .06, .60)])
g('%', 1.32, [*ring2(.27, .70, .27, .31, .165, .055), *ring2(1.05, .30, .27, .31, .165, .055)], slant(.33, 0, .88, 1, .10))
g('/', .52, slant(0, -.06, .40, 1.06, .12), l=.02, r=.02)
g('.', .27, oval(.135, .125, .135, .135, .55))
g(',', .27, oval(.135, .125, .135, .135, .55), pen((.19, .14, -80, .16), (.06, -.17, -130, .04)))
g('-', .38, rect(0, .34, .38, .34 + .13))
g(':', .27, oval(.135, .125, .135, .135, .55), oval(.135, .56, .135, .135, .55))
g('!', .28, oval(.14, .125, .135, .135, .55), [(.08, .33), (0, 1), (.28, 1), (.20, .33)])
g('?', .66, pen((.11, .73, 90, .2), (.32, 1 + O - .05, 0, .1), (.52, .74, -90, .26), (.32, .47, -130, .13), (.28, .32, -90, .1)), oval(.28, .125, .135, .135, .55))
g("'", .22, [(.06, .62), (0, 1), (.22, 1), (.16, .62)])
g('(', .36, pen((.33, 1.05, 215, .05), (.10, .45, -90, .19), (.33, -.15, -35, .05)))
g(')', .36, pen((.03, 1.05, -35, .05), (.26, .45, -90, .19), (.03, -.15, 215, .05)))
g('&', .92, path((.52, .53), L(.88, .53), L(.88, .47), L(.80, .46), ((.78, .33), (.73, .24), (.67, .17)), L(.80, 0), L(.52, 0), L(.49, .05), ((.42, .01), (.35, -O), (.27, -O)), ((.10, -O), (0, .09), (0, .23)), ((0, .37), (.08, .45), (.20, .52)), ((.13, .62), (.11, .69), (.11, .77)), ((.11, .92), (.21, 1 + O), (.36, 1 + O)),
                 ((.51, 1 + O), (.60, .93), (.60, .81)), ((.60, .69), (.52, .62), (.40, .56)), L(.61, .27), ((.66, .33), (.69, .40), (.70, .46)), L(.52, .47)), path((.24, .44), ((.21, .38), (.20, .34), (.20, .29)), ((.20, .16), (.27, .09), (.36, .09)), ((.40, .09), (.43, .10), (.46, .12))), path((.36, .63), ((.42, .68), (.44, .74), (.44, .82)), ((.44, .90), (.41, .94), (.37, .94)), ((.32, .94), (.29, .90), (.29, .84)), ((.29, .77), (.32, .70), (.36, .63))))

dot = lambda x, y=1.17: [oval(x, y, .085, .085, .55)]
for base, ch, marks in [('O', 'Ö', [*dot(.31), *dot(.61)]), ('U', 'Ü', [*dot(.28), *dot(.60)]), ('I', 'İ', dot(S / 2)), ('G', 'Ğ', [pen((.30, 1.25, -80, .06), (.47, 1.10, 0, .12), (.64, 1.25, 80, .06))]),
                        ('C', 'Ç', [pen((.45, .04, -80, .08), (.53, -.13, -90, .13), (.36, -.22, 190, .05))]), ('S', 'Ş', [pen((.32, .04, -80, .08), (.40, -.13, -90, .13), (.23, -.22, 190, .05))])]:
    w, c, l, r = G[base]
    G[ch] = (w, c + marks, l, r)

area = lambda p: sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(p, p[1:] + p[:1]))
glyphs, cmap, widths = {}, {32: 'space'}, {}
glyphs['.notdef'] = glyphs['space'] = (TTGlyphPen(None).glyph(), round(.27 * H))
for ch, (w, contours, l, r) in G.items():
    p = TTGlyphPen(None)
    holes = {'O': 1, 'Ö': 1, 'Q': 1, '0': 1, '6': 1, '9': 1, '8': 2, '%': 2}.get(ch, 0)
    for i, c in enumerate(contours):
        hole = i in (1, 2) if ch == '&' else holes and i % 2 == 1 and i < holes * 2
        if (area(c) > 0) != bool(hole):
            c = c[::-1]
        q = [(round((x + l) * H), round(y * H)) for x, y in c]
        p.moveTo(q[0])
        for a in q[1:]:
            p.lineTo(a)
        p.closePath()
    name = f'u{ord(ch):04X}'
    adv = round((w + l + r) * H)
    glyphs[name] = (p.glyph(), adv)
    widths[ch] = round(adv / U, 3)
    cmap[ord(ch)] = name
    if ch.isalpha() and len(ch.lower()) == 1:
        cmap[ord(ch.lower())] = name
cmap[ord('ı')] = 'u0049'
cmap[ord('i')] = 'u0049'

fb = FontBuilder(U, isTTF=True)
fb.setupGlyphOrder(list(glyphs))
fb.setupCharacterMap(cmap)
fb.setupGlyf({n: v[0] for n, v in glyphs.items()})
gt = fb.font['glyf']
fb.setupHorizontalMetrics({n: (v[1], getattr(gt[n], 'xMin', 0) or 0) for n, v in glyphs.items()})
fb.setupHorizontalHeader(ascent=1260, descent=-300)
fb.setupNameTable({'familyName': 'PPI Judul', 'styleName': 'Regular'})
fb.setupOS2(sTypoAscender=1260, sTypoDescender=-300, sTypoLineGap=0, usWinAscent=1260, usWinDescent=300, sCapHeight=H, sxHeight=H)
fb.setupPost()
kern = [('A', 'TVWY', -95), ('TVWY', 'A', -95), ('L', 'TVWY', -100), ('P', 'AJ', -85), ('F', 'AJ', -80), ('T', 'OCGSJ', -30), ('Y', 'OCGSJ', -50), ('K', 'OCG', -30), ('R', 'TVY', -25), ('DO', 'AVYXT', -25)]
rules = [f'pos u{ord(x):04X} u{ord(y):04X} {v};' for l, r, v in kern for x in l for y in r]
addOpenTypeFeaturesFromString(fb.font, 'languagesystem DFLT dflt;languagesystem latn dflt;feature kern {' + '\n'.join(rules) + '} kern;')
fb.font['head'].created = fb.font['head'].modified = 3800000000
fb.font.flavor = 'woff2'
fb.save(f'{out}.woff2')
print(widths)
