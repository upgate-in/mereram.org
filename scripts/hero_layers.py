"""Splits the Pahari folio "Rama and Lakshman with the sage Vishvamitra" (S2018.1.9, CC0)
into layers for the home page: a wide empty landscape and the two brothers. The sage, who is
bare-chested in the painting, is painted over and not used.

    python3 -I scripts/hero_layers.py <cache-dir>      (needs numpy, scipy, Pillow)

The yellow field is extended to the left by mirroring the empty side of the painting.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi

Image.MAX_IMAGE_PIXELS = None
OUT = Path(__file__).resolve().parent.parent / 'public/images/hero'
W0 = 2240  # working width of the whole folio
L, T, R, B = 74, 84, 2168, 1428  # inside the red border
EXTRA = 906  # field added on the left -> 3000 px wide
GRASS = 1186  # below this row the figures stand in the grass

im = Image.open(Path(sys.argv[1]) / 'FS-S2018.1.9_001crop.jpg').convert('RGB')
im = im.resize((W0, round(im.height * W0 / im.width)), Image.LANCZOS).crop((L, T, R, B))
a = np.asarray(im).astype(float)
H, W = a.shape[:2]
lab = np.asarray(im.convert('LAB')).astype(float)
field = np.median(lab[150:1150, 10:330].reshape(-1, 3), axis=0)
dist = np.sqrt((((lab - field) * [0.6, 1, 1]) ** 2).sum(2))


def cut(box, name=None):
    """Alpha mask of one figure group inside box (x0, y0, x1, y1)."""
    x0, y0, x1, y1 = box
    alpha = np.clip((dist - 15) / 16, 0, 1)
    blue_red = a[..., 2] - 0.42 * a[..., 0]
    foot = np.clip((blue_red - 8) / 20, 0, 1)
    alpha[GRASS:] = foot[GRASS:]
    m = np.zeros((H, W))
    m[y0:y1, x0:x1] = alpha[y0:y1, x0:x1]
    raw = m.copy()
    solid = ndi.binary_closing(m > 0.5, iterations=2)
    lab_, n = ndi.label(ndi.binary_dilation(solid, iterations=3))
    sizes = ndi.sum(solid, lab_, range(1, n + 1))
    keep = np.isin(lab_, [i + 1 for i, s in enumerate(sizes) if s > 900])
    filled = ndi.binary_fill_holes(solid & keep)
    small_holes, k = ndi.label(filled & ~solid)
    for i in range(1, k + 1):
        hole = small_holes == i
        if hole.sum() < 160:
            m[hole] = 1
    m *= keep
    if name is None:
        raw[GRASS:] = m[GRASS:]
        return np.maximum(m, raw)
    rgba = np.dstack([a, m * 255]).clip(0, 255).astype('uint8')
    ys, xs = np.where(m > 0.3)
    bx = (max(xs.min() - 4, 0), max(ys.min() - 4, 0), min(xs.max() + 5, W), min(ys.max() + 5, H))
    sprite = Image.fromarray(rgba, 'RGBA').crop(bx)
    sprite.save(OUT / f'{name}.webp', quality=86, method=6, alpha_quality=90)
    total = W + EXTRA
    print(f'{name}: left {100 * (bx[0] + EXTRA) / total:.2f}% top {100 * bx[1] / H:.2f}% width {100 * sprite.width / total:.2f}%', sprite.size)
    raw[GRASS:] = m[GRASS:]
    return np.maximum(m, raw)


OUT.mkdir(parents=True, exist_ok=True)
boys = cut((300, 640, 1030, 1252), 'ram-lakshman')
sage = cut((1050, 400, 1500, 1212))


def reflect(i, n):
    i = np.abs(i) % (2 * n)
    return np.where(i >= n, 2 * n - 1 - i, i)


# Paint over the figures: plain field from the empty area above the brothers,
# grass and ground from the figure-free strip at the left edge.
patch = a[95:635, 300:1000]
yy, xx = np.mgrid[0:H, 0:W]
fill = patch[reflect(yy, patch.shape[0]), reflect(xx, patch.shape[1])]
strip = a[:, 8:280]
ground = strip[:, reflect(np.arange(W), strip.shape[1])]
low = np.clip((yy - GRASS + 40) / 40, 0, 1)[..., None]
fill = fill * (1 - low) + ground * low
cover = ndi.gaussian_filter(ndi.binary_dilation((boys + sage) > 0.12, iterations=10).astype(float), 3)[..., None]
clean = a * (1 - cover) + fill * cover
wide = np.concatenate([clean[:, :EXTRA][:, ::-1], clean], axis=1)
scene = Image.fromarray(wide.clip(0, 255).astype('uint8'))
for w in (3000, 1800, 1100):
    scene.resize((w, round(scene.height * w / scene.width)), Image.LANCZOS).save(OUT / f'maidan-{w}.webp', quality=74, method=6)
print('scene', scene.size)

# tile of the plain yellow field, for the area above the picture on phones
patch = Image.fromarray(a[330:730, 8:338].astype('uint8')).resize((264, 320), Image.LANCZOS)
p = np.asarray(patch)
p = np.concatenate([p, p[:, ::-1]], axis=1)
p = np.concatenate([p, p[::-1]], axis=0)
Image.fromarray(p).save(OUT / 'haldi.webp', quality=60, method=6)

# header of the inner pages: the tree with a soft left edge, and a strip of ground that repeats
s = np.asarray(scene).astype(float)
tree = s[90:, 2180:]
ta = np.clip(np.arange(tree.shape[1]) / 170, 0, 1)[None, :] * np.clip(np.arange(tree.shape[0]) / 60, 0, 1)[:, None]
Image.fromarray(np.dstack([tree, ta * 255]).clip(0, 255).astype('uint8')).resize((round(tree.shape[1] * 0.7), round(tree.shape[0] * 0.7)), Image.LANCZOS).save(OUT / 'ped.webp', quality=74, method=6)
g = s[1170:, 900:2100]
g = np.concatenate([g, g[:, ::-1]], axis=1)
ga = np.repeat(np.clip(np.arange(g.shape[0]) / 34, 0, 1)[:, None], g.shape[1], axis=1)
Image.fromarray(np.dstack([g, ga * 255]).clip(0, 255).astype('uint8')).resize((1800, round(g.shape[0] * 0.75)), Image.LANCZOS).save(OUT / 'zameen.webp', quality=70, method=6)
