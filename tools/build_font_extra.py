#!/usr/bin/env python3
"""Draws the letters and signs Kevin Sans does not have, with the same pen, into extras/fonts/KevinSansExtra-*.woff2.
Accented letters are the original letter plus a drawn accent. Everything else is a line down the middle, given the pen's width.
   pip install fonttools brotli shapely && python3 tools/build_font_extra.py"""
import math, pathlib, random
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.basePen import BasePen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from shapely.affinity import scale, translate
from shapely.geometry import LineString, Polygon
from shapely.geometry.polygon import orient
from shapely.ops import unary_union
R = pathlib.Path(__file__).resolve().parent.parent

class Flat(BasePen):
    def __init__(s, g): super().__init__(g); s.c = []
    def _moveTo(s, p): s.c.append([p])
    def _lineTo(s, p): s.c[-1].append(p)
    def _qCurveToOne(s, a, b):
        p = s.c[-1][-1]
        s.c[-1] += [((1-t)**2*p[0]+2*t*(1-t)*a[0]+t*t*b[0], (1-t)**2*p[1]+2*t*(1-t)*a[1]+t*t*b[1]) for t in (i/8 for i in range(1, 9))]
    def _closePath(s): pass

def shape(gs, name):
    p = Flat(gs); gs[name].draw(p); out = None
    for c in sorted((Polygon(c).buffer(0) for c in p.c if len(c) > 2), key=lambda q: -q.area):
        out = c if out is None else (out.difference(c) if out.contains(c.representative_point()) and out.buffer(2).contains(c) else out.union(c))
    return out

def arc(cx, cy, rx, ry, a, b, n=26):
    return [(cx+rx*math.cos(math.radians(a+(b-a)*i/n)), cy+ry*math.sin(math.radians(a+(b-a)*i/n))) for i in range(n+1)]

def build(weight, pen, os2):
    f = TTFont(R/f'original/src/styles/fonts/KevinSans-{weight}.woff2'); gs = f.getGlyphSet(); cm = f.getBestCmap()
    G = {ch: shape(gs, cm[ord(ch)]) for ch in 'abcdeghilnorstuwyzACDEGILNOPSTUYZRMm0123456789?!' if ord(ch) in cm}
    W = {ch: gs[cm[ord(ch)]].width for ch in G}
    rnd = random.Random(7)
    def ln(*pts, w=1.0):  # the pen: a hair of drift, round ends
        pts = [(x+rnd.uniform(-3, 3), y+rnd.uniform(-3, 3)) for x, y in pts] if len(pts) < 9 else pts
        return LineString(pts).buffer(pen*w/2, quad_segs=6)
    def small(ch, k, dx, dy):  # a digit written small, with a pen nearly as wide
        return translate(scale(G[ch], k, k, origin=(0, 0)), dx, dy).buffer(pen*(1-k)*0.33)
    out = {}
    def put(ch, width, *parts): out[ch] = (unary_union([p for p in parts if p is not None]), width)
    # money and signs
    put('€', 700, ln(*arc(410, 366, 250, 348, 48, 312)), ln((48, 440), (470, 452)), ln((52, 292), (440, 300)))
    put('£', 700, ln(*(arc(410, 560, 150, 158, 25, 180)+[(262, 400), (276, 200), (222, 60), (112, 6), (330, 22), (598, 8)])), ln((104, 372), (470, 382)))
    put('¥', 690, ln((66, 720), (338, 372)), ln((622, 726), (338, 372), (346, 4)), ln((130, 312), (560, 322)), ln((134, 178), (556, 188)))
    put('¢', 640, G['c'], ln((388, 650), (300, -150), w=.9))
    put('°', 400, ln(*arc(200, 610, 98, 102, 80, 450)))
    put('±', 740, ln((370, 560), (366, 170)), ln((160, 372), (582, 380)), ln((160, 20), (582, 26)))
    put('÷', 740, ln((130, 306), (612, 314)), ln((370, 520), (372, 522), w=1.5), ln((370, 96), (372, 98), w=1.5))
    put('²', 430, small('2', .5, 18, 380)); put('³', 430, small('3', .5, 18, 380)); put('¹', 340, small('1', .5, -20, 380))
    bar = lambda x: ln((x-150, -20), (x+170, 760), w=.9)
    put('½', 900, small('1', .5, -40, 372), bar(400), small('2', .5, 490, 0))
    put('¼', 900, small('1', .5, -40, 372), bar(400), small('4', .5, 490, 0))
    put('¾', 940, small('3', .5, 0, 372), bar(450), small('4', .5, 530, 0))
    put('‰', 980, ln(*arc(170, 560, 100, 130, 80, 450)), ln((560, 740), (220, -10)), ln(*arc(500, 130, 95, 125, 80, 450)), ln(*arc(790, 130, 95, 125, 80, 450)))
    put('✓', 700, ln((90, 300), (250, 70), (420, 360), (640, 690)))
    put('™', 860, *[ln(*p, w=.7) for p in ([(60, 706), (350, 712)], [(204, 706), (200, 400)], [(436, 400), (450, 706), (590, 500), (730, 712), (750, 404)])])
    put('®', 860, ln(*arc(430, 372, 330, 350, 80, 450), w=.75), translate(scale(G['R'], .5, .5, origin=(0, 0)), 260, 210))
    put('№', 1130, G['N'], translate(scale(G['o'], .66, .66, origin=(0, 0)), 700, 300), ln((770, 190), (1050, 196)))
    put('§', 620, translate(scale(G['s'], 1, .8, origin=(0, 0)), 0, 330), translate(scale(G['s'], 1, .8, origin=(0, 0)), 0, 60))
    put('µ', 720, G['u'], ln((160, 200), (150, -230)))
    put('π', 740, ln((80, 470), (650, 486)), ln((250, 470), (226, 10)), ln((490, 476), (482, 60), (560, 6)))
    put('≤', 740, ln((600, 620), (140, 388), (604, 170)), ln((146, 20), (600, 26))); put('≥', 740, ln((140, 620), (600, 388), (136, 170)), ln((146, 20), (600, 26)))
    put('≠', 760, ln((130, 440), (630, 448)), ln((130, 220), (630, 226)), ln((520, 640), (250, 20), w=.9))
    tilde = lambda y: ln((110, y), (170, y+60), (260, y+76), (380, y+26), (490, y-6), (580, y+20), (640, y+84))
    put('≈', 750, tilde(410), tilde(180)); put('∞', 1000, ln(*[(500+360*math.sin(t), 300+170*math.sin(2*t)) for t in (i*math.pi/36 for i in range(73))]))
    put('«', 700, ln((330, 480), (110, 260), (336, 50)), ln((590, 480), (370, 260), (596, 50))); put('»', 700, ln((110, 480), (330, 260), (106, 50)), ln((370, 480), (590, 260), (366, 50)))
    flip = lambda ch: translate(scale(G[ch], -1, -1, origin=(W[ch]/2, 250)), 0, -10)
    put('¿', W['?'], flip('?')); put('¡', W['!'], flip('!'))
    # letters
    mid = lambda ch: (G[ch].bounds[0]+G[ch].bounds[2])/2
    put('ø', W['o'], G['o'], ln((560, 560), (140, -66), w=.85)); put('Ø', W['O'], G['O'], ln((mid('O')+270, 790), (mid('O')-270, -66), w=.9))
    put('æ', W['a']+W['e']-170, G['a'], translate(G['e'], W['a']-170, 0)); put('œ', W['o']+W['e']-160, G['o'], translate(G['e'], W['o']-160, 0))
    put('Æ', 1120, ln((70, 0), (520, 726), (1000, 722)), ln((536, 720), (548, 6), (1010, 10)), ln((250, 250), (540, 256)), ln((546, 380), (900, 386)))
    put('Œ', W['O']+W['E']-250, G['O'], translate(G['E'], W['O']-250, 0))
    put('ß', 720, ln(*([(150, 0), (156, 540)]+arc(320, 560, 164, 168, 180, -40)+[(330, 420)]+arc(370, 210, 210, 206, 95, -110))))
    put('ı', W['i'], G['i'].intersection(Polygon([(-50, -200), (900, -200), (900, 585), (-50, 585)])))
    put('ł', W['l']+60, translate(G['l'], 30, 0), ln((mid('l')-80, 300), (mid('l')+150, 440), w=.9)); put('Ł', W['L'], G['L'], ln((30, 300), (330, 450), w=.9))
    put('đ', W['d'], G['d'], ln((330, 640), (680, 646), w=.85)); put('ð', W['o'], G['o'], ln((250, 760), (430, 660), (560, 440), (575, 260)), ln((270, 610), (520, 742), w=.8))
    put('þ', W['b'], G['b'], ln((150, 300), (140, -250)))
    hi = lambda ch: G[ch].bounds[3]+78
    acc = {
        'acute': lambda x, y: [ln((x-50, y), (x+80, y+112), w=.9)], 'dacute': lambda x, y: [ln((x-110, y), (x-20, y+116), w=.85), ln((x+40, y), (x+136, y+116), w=.85)],
        'caron': lambda x, y: [ln((x-116, y+104), (x, y+4), (x+122, y+110), w=.9)], 'dot': lambda x, y: [ln((x, y+52), (x+2, y+54), w=1.35)],
        'ring': lambda x, y: [ln(*arc(x, y+62, 72, 68, 80, 450), w=.8)], 'breve': lambda x, y: [ln((x-116, y+106), (x-70, y+22), (x+10, y+4), (x+84, y+30), (x+120, y+112), w=.9)],
        'uml': lambda x, y: [ln((x-100, y+52), (x-98, y+54), w=1.3), ln((x+100, y+52), (x+102, y+54), w=1.3)], 'macron': lambda x, y: [ln((x-130, y+48), (x+136, y+54), w=.9)],
        'circ': lambda x, y: [ln((x-116, y), (x, y+108), (x+122, y+4), w=.9)],
    }
    for kind, s in {'acute': 'ćńśźýĆŃŚŹÝ', 'dacute': 'őűŐŰ', 'caron': 'čšžřěňČŠŽŘĚŇ', 'dot': 'żėŻİ', 'ring': 'åůÅŮ', 'breve': 'ğăĞĂ', 'uml': 'ÿÄËÏ', 'macron': 'āēōūĀĒŌŪ', 'circ': 'ŵŷ'}.items():
        for ch in s:
            import unicodedata as u
            b = u.normalize('NFD', ch)[0]
            if b not in G: G[b] = shape(gs, cm[ord(b)]); W[b] = gs[cm[ord(b)]].width
            put(ch, W[b], G[b], *acc[kind](mid(b), hi(b)))
    for ch, b in {'ą': 'a', 'ę': 'e', 'į': 'i', 'ų': 'u', 'Ą': 'A', 'Ę': 'E'}.items():
        x = G[b].bounds[2]-70; put(ch, W[b], G[b], ln((x, 10), (x-70, -110), (x-20, -186), (x+66, -170), w=.85))
    for ch, b in {'ş': 's', 'Ş': 'S', 'ţ': 't', 'ș': 's', 'ț': 't', 'Ș': 'S', 'Ț': 'T'}.items(): put(ch, W[b], G[b], ln((mid(b)+10, -30), (mid(b)+30, -110), (mid(b)-40, -200), w=.85))
    for ch, b in {'ť': 't', 'ď': 'd', 'ľ': 'l'}.items(): put(ch, W[b]+70, G[b], ln((G[b].bounds[2]+50, 770), (G[b].bounds[2]+14, 630), w=.85))
    order, glyphs, adv = ['.notdef'], {'.notdef': TTGlyphPen(None).glyph()}, {'.notdef': (500, 0)}
    cmap = {}
    for ch, (s, w) in out.items():
        name = f'uni{ord(ch):04X}'; p = TTGlyphPen(None)
        for poly in (s.simplify(1.2).geoms if s.geom_type == 'MultiPolygon' else [s.simplify(1.2)]):
            poly = orient(poly, -1)
            for ring in [poly.exterior, *poly.interiors]:
                c = [(round(x), round(y)) for x, y in list(ring.coords)[:-1]]
                p.moveTo(c[0]); [p.lineTo(q) for q in c[1:]]; p.closePath()
        order.append(name); glyphs[name] = p.glyph(); adv[name] = (round(w), 0); cmap[ord(ch)] = name
    fb = FontBuilder(1000, isTTF=True); fb.setupGlyphOrder(order); fb.setupCharacterMap(cmap); fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics({n: (adv[n][0], glyphs[n].xMin if hasattr(glyphs[n], 'xMin') else 0) for n in order})
    fb.setupHorizontalHeader(ascent=1060, descent=-300); fb.setupNameTable({'familyName': 'Kevin Sans Extra', 'styleName': weight, 'copyright': 'Letters missing from Kevin Sans by Kevin T. Ngo (MIT), added in looseleaf-reference. MIT.'})
    fb.setupOS2(sTypoAscender=1060, sTypoDescender=-300, usWeightClass=os2, usWinAscent=1100, usWinDescent=320); fb.setupPost()
    for flavor, ext in ((None, 'ttf'), ('woff2', 'woff2')): fb.font.flavor = flavor; fb.font.save(R/f'extras/fonts/KevinSansExtra-{weight}.{ext}')
    return ''.join(out)

have = build('Regular', 71, 400); build('Bold', 104, 700)
def ranges(s):
    r = []; 
    for c in sorted(map(ord, s)):
        if r and c == r[-1][1]+1: r[-1][1] = c
        else: r.append([c, c])
    return ', '.join(f'U+{a:X}' if a == b else f'U+{a:X}-{b:X}' for a, b in r)
css = ['/* Letters and signs Kevin Sans lacks, drawn with the same pen. Written by tools/build_font_extra.py. */']
for fam, m in (('Kevin Sans', ''), ('Kevin Sans Hand', ' size-adjust: 88%; ascent-override: 120.45%; descent-override: 60.23%; line-gap-override: 0%;'), ('Kevin Sans Script', ' size-adjust: 75%; ascent-override: 128%; descent-override: 40%; line-gap-override: 0%;'), ('Kevin Sans Type', ' size-adjust: 82%; ascent-override: 85.37%; descent-override: 36.59%; line-gap-override: 0%;')):
    for w, n in (('Regular', 400), ('Bold', 700)): css.append(f'@font-face {{ font-family: "{fam}"; src: url("./fonts/KevinSansExtra-{w}.woff2") format("woff2"); font-weight: {n}; font-style: normal; font-display: block;{m} unicode-range: {ranges(have)}; }}')
(R/'extras/kevin-sans-extra.css').write_text('\n'.join(css)+'\n')
print(len(have), have)
