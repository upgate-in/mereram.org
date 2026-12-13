"""Cut the portrait and the Shri Ram picture out of the banner's yellow background.

Usage: python3 -I scripts/cutout.py assets/source/banner-original.webp public/images
Writes ravi-ji-cutout.png and shri-ram-cutout.png (RGBA, 2x upscaled) plus the plain crops.
"""
import sys
from collections import deque

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB")

# 1. paint over the red heading letter that touches the portrait's top-right corner
draw = ImageDraw.Draw(im)
draw.polygon([(326, 160), (470, 160), (470, 234), (402, 234), (362, 224), (346, 198), (326, 192)], fill=(244, 186, 2))


def hsv(a):
    a = a.astype(np.float32) / 255.0
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    mx = a.max(-1)
    mn = a.min(-1)
    d = mx - mn + 1e-6
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    s = d / (mx + 1e-6)
    return h, s, mx


def cut(box, name, hue=(30, 64), smin=0.72, vmin=0.72, scale=2, halo=False, trim_top=0):
    crop = im.crop(box)
    a = np.asarray(crop)
    h, s, v = hsv(a)
    bgc = (h >= hue[0]) & (h <= hue[1]) & (s >= smin) & (v >= vmin)
    H, W = bgc.shape
    seen = np.zeros_like(bgc)
    q = deque()
    for x in range(W):
        for y in (0,):
            if bgc[y, x]:
                q.append((y, x))
                seen[y, x] = True
    for y in range(H):
        for x in (0, W - 1):
            if bgc[y, x] and not seen[y, x]:
                q.append((y, x))
                seen[y, x] = True
    while q:
        y, x = q.popleft()
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ny, nx = y + dy, x + dx
            if 0 <= ny < H and 0 <= nx < W and not seen[ny, nx] and bgc[ny, nx]:
                seen[ny, nx] = True
                q.append((ny, nx))
    if halo:
        # second pass: the pale yellow / white glow right around the figure
        pale = ((h >= 34) & (h <= 75) & (v >= 0.80) & (s >= 0.05)) | ((v >= 0.94) & (s < 0.12))
        q = deque(zip(*np.nonzero(seen)))
        while q:
            y, x = q.popleft()
            for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                ny, nx = y + dy, x + dx
                if 0 <= ny < H and 0 <= nx < W and not seen[ny, nx] and pale[ny, nx]:
                    seen[ny, nx] = True
                    q.append((ny, nx))
    if trim_top:
        seen[:trim_top, :] = True
    alpha = np.where(seen, 0, 255).astype(np.float32)
    if halo:
        # soften the hard left/right cut of the shoulders
        ramp = np.ones(W, np.float32)
        k = int(W * 0.09)
        ramp[:k] = np.linspace(0, 1, k)
        ramp[-k:] = np.linspace(1, 0, k)
        alpha *= ramp[None, :]
    alpha = alpha.astype(np.uint8)
    m = Image.fromarray(alpha).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.1))
    rgba = crop.copy()
    rgba.putalpha(m)
    big = rgba.resize((crop.width * scale, crop.height * scale), Image.LANCZOS)
    big.save(f"{out}/{name}-cutout.png", optimize=True)
    crop.resize((crop.width * scale, crop.height * scale), Image.LANCZOS).save(f"{out}/{name}-crop.png")
    print(name, "background share", round(seen.mean(), 3))


cut((96, 186, 436, 548), "ravi-ji", halo=True)
cut((1128, 58, 1398, 470), "shri-ram", hue=(28, 66), smin=0.6, vmin=0.7, trim_top=4)
