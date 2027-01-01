"""From each colored-pencil picture, make a line version and a felt version in Looseleaf's flat colors.
   python versions.py <pictures folder> <out folder> <palette.json> [names...]
Ink is what is dark and thin, or the edge of what is dark and wide. Color is smoothed, then each spot takes the felt color whose pencil tones it is nearest to."""
import json, os, sys
from multiprocessing import Pool
import numpy as np
from PIL import Image
from scipy import ndimage as nd

src, out, pal = sys.argv[1:4]; names = sys.argv[4:] or sorted(f[:-5] for f in os.listdir(src))
P = json.load(open(pal)); INK = np.array([32, 34, 54.0]); PAPER = np.array([253, 250, 242.0])
def lab(c):
    c = np.asarray(c, float) / 255; c = np.where(c > 0.04045, ((c + 0.055) / 1.055) ** 2.4, c / 12.92)
    x = c @ np.array([[0.4124, 0.2126, 0.0193], [0.3576, 0.7152, 0.1192], [0.1805, 0.0722, 0.9505]]) / [0.9505, 1, 1.089]
    f = np.where(x > 0.008856, np.cbrt(np.maximum(x, 1e-9)), 7.787 * x + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)
TONE = lab([t for c in P for t in c["tones"]]); WHICH = np.array([i for i, c in enumerate(P) for _ in c["tones"]]); FLAT = np.array([c["felt"] for c in P], float)
step = lambda x, a, b: np.clip((x - a) / (b - a), 0, 1)
def one(n):
    im = np.asarray(Image.open(f"{src}/{n}.webp").convert("RGBA")).astype(float); im = np.pad(im, ((3, 3), (3, 3), (0, 0)))
    rgb, a = im[..., :3], im[..., 3] / 255; L = rgb @ [0.3, 0.59, 0.11]; sat = rgb.max(-1) - rgb.min(-1)
    dark = step(-L, -90, -52) * step(-sat, -95, -50) * (a > 0.3)
    solid = nd.binary_opening(dark > 0.5, nd.generate_binary_structure(2, 1), iterations=3)
    inner = nd.binary_erosion(solid, iterations=2); ink = np.where(inner, 0, dark)
    # the lavender shadow on the ground: pale blue, reached from outside without crossing ink
    pale = (a > 0.05) & (L > 150) & (rgb[..., 2] - rgb[..., 0] > 8) & (dark < 0.35) | (a <= 0.05)
    lbl, k = nd.label(pale); edge = np.unique(lbl[a <= 0.05]); shadow = np.isin(lbl, edge[edge > 0])
    body = nd.gaussian_filter(nd.binary_opening((a > 0.5) & ~shadow).astype(float), 0.6); body = np.maximum(body, ink)
    # flat color: fill the ink from beside it, smooth, name, smooth the names
    hole = (dark > 0.25) & ~inner | (a < 0.6) | shadow; i = nd.distance_transform_edt(hole, return_distances=False, return_indices=True); c = rgb[i[0], i[1]]
    c = np.stack([nd.median_filter(c[..., k], 9) for k in range(3)], -1); q = lab(c)
    d = np.stack([((q - t) ** 2 * [0.22, 1, 1]).sum(-1) for t in TONE]); w = WHICH[d.argmin(0)]
    votes = np.stack([nd.gaussian_filter((w == k).astype(float), 2.1) for k in range(len(P))]); w = votes.argmax(0)
    for k in np.unique(w):  # specks take the color around them
        l, m = nd.label(w == k); size = nd.sum_labels(np.ones_like(w), l, np.arange(m + 1)); bad = (l > 0) & (size[l] < 45)
        if bad.any(): j = nd.distance_transform_edt(bad, return_distances=False, return_indices=True); w = w[j[0], j[1]]
    flat = FLAT[w]; flat = np.stack([nd.gaussian_filter(flat[..., k], 0.55) for k in range(3)], -1)
    inside = nd.shift(body, (1.2, 1.2), order=1); flat = flat * inside[..., None] + PAPER * (1 - inside[..., None])  # the color misses the line on the upper left
    for kind, base in (("line", np.broadcast_to(PAPER, flat.shape)), ("felt", flat)):
        o = base * (1 - ink[..., None]) + INK * ink[..., None]
        Image.fromarray(np.dstack([o, body * 255]).clip(0, 255).astype(np.uint8)[3:-3, 3:-3]).save(f"{out}/{n}.{kind}.webp", quality=72, alpha_quality=70, method=5)
if __name__ == "__main__":
    os.makedirs(out, exist_ok=True)
    with Pool() as p: list(p.imap_unordered(one, names, 8))
    print(len(names), "pictures, two versions each")
