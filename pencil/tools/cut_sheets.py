#!/usr/bin/env python3
"""Cuts Undoodle's 20 sheets into 1,000 named pictures with the paper removed.
   python3 cut_sheets.py <undoodle clone>/pictures <out folder> [sheet numbers]     needs pillow numpy scipy
Used once to make pencil/pictures; kept so it can be repeated if the sheets change."""
import re, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
src, out = Path(sys.argv[1]), Path(sys.argv[2]); only = set(map(int, sys.argv[3:]))
out.mkdir(parents=True, exist_ok=True)
X0, DX, Y0, DY = 83, 249.3, 58, 286.2           # the grid, in pixels of a 2160 px sheet
slug = lambda s: re.sub(r"[^a-z0-9]+", "-", s.lower().replace("'", "")).strip("-")

def cells():
    sheet = 0; row = 0
    for l in (Path(__file__).parent / "sheets.txt").read_text().splitlines():
        if not l or l[0] == "#": continue
        if l.isdigit(): sheet, row = int(l), 0; continue
        c = 0
        for n in l.split("|"):
            big = n[0] == "*"
            if n != "_": yield sheet, row - big, c, 2 if big else 1, n.lstrip("*")
            c += 2 if big else 1
        assert c == 8, (sheet, row, c); row += 1

# White things are bare paper inside an outline, exactly like the gap in a handle. Only a person can tell them apart:
# everything enclosed stays solid, except in the pictures listed in gaps.txt.
# "teapot 1" means only its largest enclosed area is a gap; the smaller ones are glints.
GAPS = {m[1]: int(m[2] or 99) for m in re.finditer(r"^(.+?)(?: (\d+))?$", (Path(__file__).parent / "gaps.txt").read_text(), re.M)}

def cut(a, paper, gaps):
    """alpha from the distance to the paper; what the outline encloses stays solid unless it is a gap."""
    d = np.abs(a - paper).max(2)
    ink = nd.gaussian_filter(d, .6)
    solid = nd.binary_closing(ink > 17, iterations=2)
    filled = nd.binary_fill_holes(solid)
    holes, n = nd.label(filled & ~solid)
    rank = np.argsort(-np.bincount(holes.ravel(), minlength=n + 1)[1:])[:gaps] + 1
    for i in rank:                               # a gap you can see through (a ring, a handle, spokes)
        m = holes == i; core = nd.binary_erosion(m, iterations=1)
        if core.sum() > 12:
            bias = np.abs((a - paper)[core].mean(0)).max()
            if bias < 3.0: filled &= ~m
    inside = nd.binary_erosion(filled, iterations=2)
    al = np.clip((ink - 9) / 46, 0, 1); al[inside] = 1
    al = np.maximum(al, nd.gaussian_filter(inside.astype(float), .8) * (d > 9))
    lab, n = nd.label(al > .15)                  # grain specks
    if n:
        size = nd.sum(al > .15, lab, range(1, n + 1))
        for i in np.where(size < 7)[0]: al[lab == i + 1] = 0
    al[al < .06] = 0
    f = np.where(al[..., None] > 0, (a - paper * (1 - al[..., None])) / np.maximum(al[..., None], .06), 0)
    return np.dstack([np.clip(f, 0, 255), al * 255]).round().astype(np.uint8)

done = {}
for sheet, r, c, k, name in cells():
    if only and sheet not in only: continue
    if sheet not in done:
        im = np.asarray(Image.open(src / f"{sheet:02d}.jpg").convert("RGB")).astype(float)
        done = {sheet: (im, np.median(im[:50].reshape(-1, 3), 0))}
    im, paper = done[sheet]
    x, y = int(X0 + c * DX), int(Y0 + r * DY)
    w, h = int(DX * k), int(DY * k - 46)
    p = cut(im[y:y + h, max(0, x - 14):x + w + 14], paper, GAPS.get(name, 0))
    # keep only what belongs to this cell: drop blobs that mostly sit in a neighbour
    lab, n = nd.label(nd.binary_dilation(p[..., 3] > 20, iterations=2))
    for i, s in enumerate(nd.find_objects(lab), 1):
        cx = nd.center_of_mass(lab == i)[1]
        if cx < 14 or cx > p.shape[1] - 14 or (s[0].stop >= h and s[0].start > h - 12) or (s[0].start == 0 and s[0].stop < 12): p[lab == i] = 0
    ys, xs = np.where(p[..., 3] > 12)
    p = p[max(0, ys.min() - 2):ys.max() + 3, max(0, xs.min() - 2):xs.max() + 3]
    f = out / f"{slug(name)}.webp"
    assert only or not f.exists(), f
    Image.fromarray(p).save(f, quality=86, alpha_quality=90, method=6)
