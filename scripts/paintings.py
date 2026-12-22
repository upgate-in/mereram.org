"""Crops the public-domain Ramayana paintings used on the site.

Source: National Museum of Asian Art, Smithsonian Institution (CC0), read from the
Smithsonian Open Access bucket. Originals are cached outside the repository.

    python3 -I scripts/paintings.py <cache-dir>

Each entry: output name -> (image id, (left, top, right, bottom) as fractions, width in px).
"""
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageFilter, ImageOps

Image.MAX_IMAGE_PIXELS = 200_000_000
BUCKET = 'https://smithsonian-open-access.s3-us-west-2.amazonaws.com/media/fs/'
OUT = Path(__file__).resolve().parent.parent / 'public/images/paintings'

# This is the website of a katha: every picture here must be fit for the whole family. Only details
# with fully dressed figures, or with none at all, are used. Look at a crop at full size before adding it.
CROPS = {
    'krauncha-van': ('FS-6987_02', (0.20, 0.175, 0.715, 0.418), 1150),
    'parvat': ('FS-6991_10', (0.09, 0.305, 0.298, 0.50), 468),
    'ayodhya': ('FS-6991_09', (0.46, 0.025, 0.875, 0.145), 930),
    'ram-lakshman': ('FS-S2018.1.9_001crop', (0.17, 0.40, 0.505, 0.93), 1400),
    'pushp-vatika': ('FS-6990_03', (0.10, 0.022, 0.60, 0.145), 1120),
    'vivah-mandap': ('FS-6990_06', (0.325, 0.472, 0.849, 0.835), 1180),
    'rath-ke-ghode': ('FS-6991_09', (0.12, 0.43, 0.56, 0.775), 980),
    'chitrakoot-van': ('FS-6992_02', (0.085, 0.018, 0.90, 0.40), 1200),
    'jharna': ('FS-6992_02', (0.085, 0.018, 0.60, 0.40), 1150),
    'kamal-sarovar': ('FS-6992_02', (0.68, 0.70, 0.90, 0.93), 490),
    'swarna-hiran': ('FS-6994_01', (0.085, 0.466, 0.54, 0.880), 930),
    'jatayu-pakshi': ('FS-6994_03', (0.412, 0.565, 0.858, 0.90), 1000),
    'sone-ki-lanka': ('FS-6996_03', (0.20, 0.035, 0.855, 0.30), 1400),
    'baagh-aur-gaay': ('FS-S2018.1.10_001crop', (0.818, 0.677, 0.95, 0.90), 1200),
}


def clear_foot(im: Image.Image) -> Image.Image:
    """Ravana's foot reaches into the corner of the Jatayu detail; cover it with the sand below it."""
    w, h = im.size
    box = (round(0.40 * w), round(0.55 * h), round(0.549 * w), round(0.6525 * h))
    top, bottom = round(0.6537 * h), round(0.684 * h)
    strip = im.crop((box[0], top, box[2], bottom))
    fill = Image.new('RGB', (box[2] - box[0], box[3] - box[1]))
    y, flip = fill.height, True
    while y > 0:
        y -= strip.height
        fill.paste(ImageOps.flip(strip) if flip else strip, (0, y))
        flip = not flip
    mask = Image.new('L', fill.size, 0)
    mask.paste(255, (0, 0, fill.width - 14, fill.height - 8))
    im.paste(fill, box[:2], mask.filter(ImageFilter.GaussianBlur(5)))
    return im


def fetch(cache: Path, image_id: str) -> Path:
    path = cache / f'{image_id}.jpg'
    if not path.exists():
        subprocess.run(['curl', '-sSf', '--retry', '2', '-m', '60', '-o', str(path), f'{BUCKET}{image_id}.jpg'], check=True)
    return path


def main() -> None:
    cache = Path(sys.argv[1])
    cache.mkdir(parents=True, exist_ok=True)
    OUT.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(6) as pool:
        list(pool.map(lambda i: fetch(cache, i), sorted({c[0] for c in CROPS.values()})))
    for name, (image_id, (l, t, r, b), width) in CROPS.items():
        im = Image.open(cache / f'{image_id}.jpg').convert('RGB')
        if name == 'jatayu-pakshi':
            im = clear_foot(im)
        w, h = im.size
        im = im.crop((round(l * w), round(t * h), round(r * w), round(b * h)))
        for suffix, target in (('', width), ('-sm', 640)):
            size = (min(target, im.width), round(im.height * min(target, im.width) / im.width))
            im.resize(size, Image.LANCZOS).save(OUT / f'{name}{suffix}.webp', quality=80, method=6)
        print(name, im.size, '->', size)


if __name__ == '__main__':
    main()
