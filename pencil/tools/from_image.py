"""Turn a generated picture (Nano Banana, GPT Image) into the three files a Picture needs: color, .felt and .line.
   python3 from_image.py sheet.png --names gate,rake,can  --out drawn --list names.ts [--size 560]      separate objects on white, named row by row
   python3 from_image.py people.png --pairs squat,lunge:left,running:air:first --out drawn --list names.ts                 two poses side by side in each row (start left, end right): also .move and .felt-move, lined up
   python3 from_image.py people.png --pairs ... --grid 4x3 --only felt     the same from an even grid of 12 figures, drawn in one style already: only the files of that style (felt or pencil)
   python3 from_image.py scene.png --scene scene.json     --out drawn --list names.ts [--size 1400]     one drawing with places in it
scene.json: { "name": "plot", "frame": [x, y, side], "ground": [r, g, b], "sky": 470, "places": { "peas": { "outline": [[x, y], ...], "front": "leeks", "top": 965, "foot": [[x, y], [x, y]], "board": [r, g, b] } } }
  outline  roughly round the place, through its ink line. Ground that runs in from outside stays see-through
  sky      above this row every white gap is see-through (between the pickets of a fence)
  front    the place that stands before it: green or white things below the row `top` belong to that one, and the `board` is drawn on behind them down to `foot`.
           List the places from back to front and draw them in that order
It prints each place's box in percent of the frame, for Hotspot and WalkIn. Needs pillow, numpy, scipy."""
import argparse, json, os
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

INK, PAPER = np.array([32, 34, 54.0]), np.array([253, 250, 242.0])
step = lambda x, a, b: np.clip((x - a) / (b - a), 0, 1)
far = lambda rgb, c: np.sqrt(((rgb - np.array(c, float)) ** 2).sum(-1))

def ink_of(rgb):
    """What is dark and thin: darker than what lies round it, and near the ink itself."""
    L = rgb @ [0.3, 0.59, 0.11]; round_ = nd.grey_closing(L, size=(19, 19))
    return step((round_ - L) / np.maximum(round_ - 45, 30), 0.3, 0.85) * step(-L, -125, -85)

def cut(rgb, hole=700, sky=0, thin=0, keep=(), open=()):
    """`thin`: white no wider than twice this stays white, such as the sole of a shoe; `keep`: circles x, y, r in which it stays too, such as a ball; `open`: circles in which every white gap is see-through, such as the loop of a band. Takes the white paper away, outside, in gaps larger than `hole` and in any gap above the row `sky`, and the white out of the rim."""
    white = rgb.min(-1) > 238; l, n = nd.label(white); size = np.bincount(l.ravel())
    high = {i for i in np.unique(l[:sky]) if i and size[i] > 30}; edge = np.unique(np.concatenate([l[0], l[-1], l[:, 0], l[:, -1]])); wide = nd.maximum(nd.distance_transform_edt(white), l, range(n + 1)) if thin else np.full(n + 1, 1e9); off = np.isin(l, np.union1d(edge[edge > 0], [i for i in range(1, n + 1) if size[i] > hole and wide[i] > thin or i in high]))
    for x, y, r in keep: off[np.hypot(np.arange(off.shape[1])[None] - x, np.arange(off.shape[0])[:, None] - y) < r] = False
    for x, y, r in open: off |= white & (np.hypot(np.arange(off.shape[1])[None] - x, np.arange(off.shape[0])[:, None] - y) < r)
    near = nd.binary_dilation(off, iterations=4); i = nd.distance_transform_edt(near, return_distances=False, return_indices=True); deep = rgb[i[0], i[1]]
    ink = near & ~off & (rgb @ [0.3, 0.59, 0.11] < 150); deep = np.where(ink[..., None], INK, deep)
    lost = (255 - rgb).sum(-1) / np.maximum((255 - deep).sum(-1), 20); a = np.where(near, np.clip(lost, 0, 1), 1) * ~off
    return np.where(near[..., None], deep, rgb), a

def crayon(rgb, ink, seed=3):
    """The pencil style: the same drawing filled with short strokes, so paper shows between them."""
    r = np.random.default_rng(seed); g = r.random(rgb.shape[:2]); g = nd.rotate(nd.gaussian_filter(g, (1.1, 9)), 38, reshape=False, mode="reflect"); g = (g - g.mean()) / g.std()
    lift = step(g, 0.3, 2.2) * 0.42 * (1 - ink); return rgb * (1 - lift[..., None]) + PAPER * lift[..., None]

def save(out, name, rgb, a, ink, size, rim=None, move=False, bold=0):
    # `bold`: a thicker line in the line picture, for figures that are shown small
    thin, ink = ink, nd.grey_dilation(ink, footprint=np.hypot(*np.mgrid[-bold:bold + 1, -bold:bold + 1]) <= bold + 0.3) if bold else ink
    flat = PAPER * (1 - ink[..., None]) + INK * ink[..., None]
    if rim is not None: flat = flat * rim[..., None] + rgb * (1 - rim[..., None])  # where a place meets the ground, the line picture keeps the true edge
    ink = thin
    if ONLY == "pencil": kinds = ((".move" if move else "", rgb),)
    elif ONLY == "felt": kinds = ((".felt-move", rgb),) if move else ((".felt", rgb), (".line", flat))
    else: kinds = ((".move", crayon(rgb, ink)), (".felt-move", rgb)) if move else (("", crayon(rgb, ink)), (".felt", rgb), (".line", flat))
    for kind, c in kinds:
        im = Image.fromarray(np.dstack([c, a * 255]).clip(0, 255).astype(np.uint8)); im.resize((size, size), Image.LANCZOS).save(f"{out}/{name}{kind}.webp", quality=82, alpha_quality=80, method=6)

def brush(rgb, across=4, add=1.2, wob=1.2, seed=3):
    """The ink line of a colored pencil sheet as from a brush pen: `add` pixels fatter, uneven, and wobbly by `wob`. The unevenness repeats from drawing to drawing (`across` of them in a row), so that what lies still in a pair stays still."""
    r = np.random.default_rng(seed); k = 2; h, w = rgb.shape[:2]; im = np.asarray(Image.fromarray(rgb.astype(np.uint8)).resize((w * k, h * k), 3)).astype(float); H, W = h * k, w * k; c = W // across
    def noise(s): n = nd.gaussian_filter(r.standard_normal((H, c)), s, mode=("nearest", "wrap")); n /= n.std(); return np.tile(n, (1, across + 1))[:, :W]
    y, x = np.mgrid[:H, :W]; y, x = y + noise(14 * k) * wob * k, x + noise(14 * k) * wob * k; im = np.stack([nd.map_coordinates(im[..., i], [y, x], order=1, mode="nearest") for i in range(3)], -1)
    line = nd.binary_opening((im @ [0.3, 0.59, 0.11] < 62) & (np.ptp(im, -1) < 60)); l, _ = nd.label(line); line = (np.bincount(l.ravel())[l] > 900) & (l > 0)  # not the eyes
    a = np.clip((add + noise(9 * k) * add * 0.28) * k - nd.distance_transform_edt(~line) + 0.5, 0, 1) * ~line; white = (im.min(-1) > 240) & (a == 0); im = im * (1 - a[..., None]) + INK * a[..., None]; im[white] = 255
    return np.asarray(Image.fromarray(im.clip(0, 255).astype(np.uint8)).resize((w, h), 1)).astype(float)

ONLY = None

def square(a, x0, y0, x1, y1, pad=0.03):
    s = int(max(x1 - x0, y1 - y0) * (1 + 2 * pad)); x, y = (x0 + x1 - s) // 2, (y0 + y1 - s) // 2
    big = np.pad(a, ((s, s), (s, s)) + ((0, 0),) * (a.ndim - 2)); return big[y + s:y + 2 * s, x + s:x + 2 * s], (x, y, s)

def objects(rgb, names, o, thin=0):
    """The separate things on a sheet, row by row: (name, slice, label), with the picture, what is solid, and the ink."""
    rgb, a = cut(rgb, (40 if o.grid else 150) if thin else 700, thin=thin, keep=[[float(v) for v in c.split(',')] for c in (o.keep or '').split(';') if c], open=[[float(v) for v in c.split(',')] for c in (o.open or '').split(';') if c]); ink = ink_of(rgb * a[..., None] + 255 * (1 - a[..., None]))
    if o.grid:  # drawings on an even grid: every piece belongs to the cell its middle lies in
        C, R = map(int, o.grid.split("x")); q, n = nd.label(nd.binary_dilation(a > 0.3, iterations=3)); q *= a > 0.3; size = np.bincount(q.ravel(), minlength=n + 1); to = np.zeros(n + 1, int)
        solid = a > 0.3; H, W = a.shape; free = lambda v, n: [0] + [min(range(int(i * len(v) / n) - len(v) // 14, int(i * len(v) / n) + len(v) // 14), key=lambda p: (v[max(p - 4, 0):p + 5].sum(), abs(p - i * len(v) / n))) for i in range(1, n)]  # the emptiest line near each edge of the grid
        ys, xs = free(solid.sum(1), R), free(solid.sum(0), C)
        for k, (y, x) in enumerate(nd.center_of_mass(q > 0, q, range(1, n + 1)), 1):
            if size[k] > 90: to[k] = (np.searchsorted(ys, y) - 1) * C + np.searchsorted(xs, x)
        l = to[q]; cells = nd.find_objects(l); return [(name, cells[i], i + 1) for i, name in enumerate(names)], rgb, a, ink, l
    l, n = nd.label(nd.binary_dilation(a > 0.3, iterations=24)); l *= a > 0.3
    bits = [(s, k + 1) for k, s in enumerate(nd.find_objects(l)) if (l[s] == k + 1).sum() > 1500]
    assert len(bits) == len(names), f"{len(bits)} objects found, {len(names)} names given"
    bits.sort(key=lambda b: b[0][0].start + b[0][0].stop); rows = []
    for b in bits:  # a new row starts where the middle lies below the row before
        m = (b[0][0].start + b[0][0].stop) / 2
        if rows and m < max(x[0][0].stop for x in rows[-1]): rows[-1].append(b)
        else: rows.append([b])
    return [(name, *b) for name, b in zip(names, [b for r in rows for b in sorted(r, key=lambda b: b[0][1].start)])], rgb, a, ink, l

def sheet(rgb, names, o):
    found, rgb, a, ink, l = objects(rgb, names, o)
    for name, s, k in found:
        mine = nd.binary_dilation(l == k, iterations=3); box = (s[1].start, s[0].start, s[1].stop, s[0].stop)
        save(o.out, name, *(square(v, *box)[0] for v in (rgb, a * mine, ink)), o.size, bold=o.bold)

STILL = {"feet": (0, .8, 1, 1), "top": (0, 0, 1, .065), "left": (0, .3, .5, 1), "right": (.6, .3, 1, 1), "air": (0, 0, 1, 1)}  # air: nothing lies still, so the height on the sheet counts (a jump, a stride)

def fit(A, L, x, y, rx, ry, hold=0):
    """Where in L the piece A lies best, near x, y: first roughly, then to the pixel."""
    X, Y = x, y
    for f, rx, ry in ((4, rx, ry), (1, 5, min(ry, 5))):
        a, l = A[::f, ::f], L[::f, ::f]; h, w = a.shape; best = None
        for j in range((y - ry) // f, (y + ry) // f + 1):
            for i in range((x - rx) // f, (x + rx) // f + 1):
                if i < 0 or j < 0 or i + w > l.shape[1] or j + h > l.shape[0]: continue
                c = np.minimum(abs(a - l[j:j + h, i:i + w]), 60).mean() + hold * (abs(j * f - Y) + abs(i * f - X) / 8)
                if best is None or c < best[0]: best = (c, i * f, j * f)
        x, y = best[1:]
    return best

def pairs(rgb, names, o):
    """Both poses in one frame, laid on each other where the drawing lies still, so that only what moves moves. `name:top` says where that is (STILL); `name:air:first` lets a still show the first pose. `-` leaves a pair out."""
    names = [(n.split(":") + ["", ""])[:3] for n in names]; found, rgb, a, ink, l = objects(rgb, [(n, s or "feet", f) for n, s, f in names for _ in "12"], o, thin=2.5 if o.grid else 4); P = 400; pad = lambda v, c=0: np.pad(v, ((P, P), (P, P)) + ((0, 0),) * (v.ndim - 2), constant_values=c)
    L = np.where(a > 0.5, rgb @ [0.3, 0.59, 0.11], 255); rgb, a, ink, l = pad(rgb, 255), pad(a), pad(ink), pad(l); L = pad(L, 255)
    for ((name, still, first), s, k), (_, s2, k2) in zip(found[::2], found[1::2]):
        if name == "-": continue  # a pair we do not use
        b, b2 = ([t[1].start + P, t[0].start + P, t[1].stop + P, t[0].stop + P] for t in (s, s2)); w, h = b[2] - b[0], b[3] - b[1]; u = STILL[still]
        x0, y0, x1, y1 = b[0] + int(u[0] * w), b[1] + int(u[1] * h), b[0] + int(u[2] * w), b[1] + int(u[3] * h)
        if still == "feet": y0 = b[3] - 75  # the shoes, whatever the height of the drawing
        one, two = (np.where(l == q, L, 255) for q in (k, k2)); off = {"top": 0 if o.grid else b2[1] - b[1], "air": 0}.get(still, b2[3] - b[3])
        _, x, y = fit(one[y0:y1, x0:x1], two, x0 + (b2[0] + b2[2] - b[0] - b[2]) // 2 if not o.grid else x0 + (L.shape[1] - 2 * P) // int(o.grid.split("x")[0]), y0 + off, 70 if o.grid else 300, {"top": 120, "air": 0}.get(still, 14), (.7 if ONLY == "pencil" else .25) if o.grid else 0); dx, dy = x - x0, y - y0
        box = (min(b[0], b2[0] - dx), min(b[1], b2[1] - dy), max(b[2], b2[2] - dx), max(b[3], b2[3] - dy))
        for key, ox, oy, move in ((k, 0, 0, not first), (k2, dx, dy, bool(first))):  # a still shows the end of the movement, or the start where the name says so
            mine = a * nd.binary_dilation(l == key, iterations=3); save(o.out, name, *(square(v, box[0] + ox, box[1] + oy, box[2] + ox, box[3] + oy)[0] for v in (rgb, mine, ink)), o.size, move=move, bold=o.bold)
        print(f"{name}: second pose lies {dx}, {dy} from the first")

def big(m, n):
    l, _ = nd.label(m); size = np.bincount(l.ravel()); size[0] = 0; return size[l] > n

def scene(rgb, sc, o):
    X, Y, S = sc["frame"]; yy = np.arange(rgb.shape[0])[:, None]
    clean, a = cut(rgb, sc.get("gaps", 700), sc.get("sky", 0)); ink = ink_of(rgb); save(o.out, sc["name"], *(v[Y:Y + S, X:X + S] for v in (clean, a, ink)), o.size)
    dark = nd.binary_dilation(ink > 0.5, iterations=2); L = rgb @ [0.3, 0.59, 0.11]; full, give, fill = {}, {}, {}
    plant = (rgb[..., 1] > rgb[..., 0] + 8) & (L > 58) | (rgb.min(-1) > 205)
    g, _ = nd.label((far(rgb, sc["ground"]) < 26) & ~dark); tops = [b[0] for b in nd.find_objects(g)]
    behind = {p["front"]: max(y for _, y in p["foot"]) for p in sc["places"].values() if p.get("front")}
    for name, p in sc["places"].items():
        im = Image.new("L", rgb.shape[1::-1]); ImageDraw.Draw(im).polygon([tuple(q) for q in p["outline"]], fill=1); m = np.asarray(im).astype(bool)
        # ground is only what runs on outside the outline: a pale leaf has the same color, but a line round it
        out = set(np.unique(g[~m])) - {0}
        if name in behind: out |= {i for i, t in enumerate(tops, 1) if behind[name] < t.start < behind[name] + 60}  # and what shows between the plants, under the board behind them
        grass = nd.binary_dilation(np.isin(g, list(out)), iterations=2); m = m & ~grass
        if p.get("front"):
            (x0, y), (x1, _) = p["foot"]; xx = np.arange(rgb.shape[1])[None]; rows = (yy >= p["top"]) & (yy < y + 13)
            f = plant & ~grass & rows & (abs(yy - y) > 6) & (xx > x0 + 8) & (xx < x1 - 8)  # the line at the foot of the board is not a plant: leave its rows out, then close the gap
            f = nd.binary_dilation(nd.binary_closing(big(f, 30), np.ones((17, 1))), iterations=5) & rows & ~(grass & (yy < y))
            give[p["front"]] = f; fill[name] = (f, p["foot"], p["board"]); m = (m | f) & ~(f & (yy > y + 3)) & (yy < y + 5)
        full[name] = m
    for name, m in full.items():
        if name in behind: m = m & (yy > behind[name] + 10) | give[name]  # the foot of the board behind is not ours
        m = big(m, 200); col, line = clean.copy(), ink.copy()
        if name in fill:  # the board goes on behind the plants before it, so that the place is whole by itself
            f, foot, board = fill[name]; im = Image.new("L", rgb.shape[1::-1]); ImageDraw.Draw(im).line([tuple(q) for q in foot], fill=255, width=6); base = nd.gaussian_filter(np.asarray(im) / 255, 0.7)
            f = f.copy(); (x0, y), (x1, _) = foot; f[sc["places"][name]["top"]:y + 4, x0 + 24:x1 - 26] = True
            col[f] = board; line[f] = base[f]; col = np.where((f & (base > 0))[..., None], col * (1 - base[..., None]) + INK * base[..., None], col)
        ys, xs = np.where(m); box = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
        soft = nd.gaussian_filter(m.astype(float), 0.8); rim = nd.gaussian_filter(nd.binary_erosion(m, iterations=3).astype(float), 0.8)
        parts = [square(v, *box) for v in (col, soft * a, line, rim)]; x, y, s = parts[0][1]
        save(o.out, name, *(q[0] for q in parts[:3]), min(o.size, max(400, s)), parts[3][0])
        pc = lambda *v: [round(float(n) * 100 / S, 2) for n in v]
        print(json.dumps({"name": name, "box": pc(box[0] - X, box[1] - Y, box[2] - box[0], box[3] - box[1]), "picture": pc(x - X, y - Y, s)}))

if __name__ == "__main__":
    q = argparse.ArgumentParser(); q.add_argument("image"); q.add_argument("--names"); q.add_argument("--pairs"); q.add_argument("--scene"); q.add_argument("--out", required=True); q.add_argument("--keep"); q.add_argument("--grid", help="4x3: columns and rows, when the drawings stand on an even grid (two pairs in a row)"); q.add_argument("--open"); q.add_argument("--only", choices=["felt", "pencil"], help="the sheet is drawn in this style already: write its files only"); q.add_argument("--bold", type=int, default=0); q.add_argument("--list"); q.add_argument("--size", type=int, default=560); o = q.parse_args(); ONLY = o.only
    os.makedirs(o.out, exist_ok=True); rgb = np.asarray(Image.open(o.image).convert("RGB")).astype(float); rgb = brush(rgb, int(o.grid.split("x")[0]) if o.grid else 1) if ONLY == "pencil" else rgb
    if o.scene: sc = json.load(open(o.scene)); scene(rgb, sc, o); names = [sc["name"], *sc["places"]]
    elif o.pairs: names = o.pairs.split(","); pairs(rgb, names, o); names = [n.split(":")[0] for n in names]
    else: names = o.names.split(","); sheet(rgb, names, o)
    if o.list: open(o.list, "w").write("// Written by pencil/tools/from_image.py. t = search words.\nexport const drawn: Record<string, { m?: 1; t: string }> = {\n" + "".join(f'  "{n}": {{ {"m: 1, " if o.pairs else ""}t: "topic, {n.replace("-", " ")}" }},\n' for n in names) + "}\n")
    print(len(names), "drawings, three files each")
