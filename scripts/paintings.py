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

from PIL import Image

Image.MAX_IMAGE_PIXELS = 200_000_000
BUCKET = 'https://smithsonian-open-access.s3-us-west-2.amazonaws.com/media/fs/'
OUT = Path(__file__).resolve().parent.parent / 'public/images/paintings'

CROPS = {
    'valmiki-krauncha': ('FS-6987_02', (0.195, 0.158, 0.722, 0.76), 900),
    'shiva-ganga': ('FS-S2018.1.18_001crop', (0.03, 0.02, 0.97, 0.97), 1000),
    'payas': ('FS-6988_01', (0.29, 0.262, 0.885, 0.795), 1000),
    'vishwamitra': ('FS-S2018.1.9_001crop', (0.17, 0.27, 0.76, 0.93), 1400),
    'dhanush': ('FS-6990_03', (0.11, 0.362, 0.885, 0.56), 1200),
    'vivah': ('FS-6990_06', (0.11, 0.468, 0.875, 0.95), 1200),
    'vanvas-rath': ('FS-6991_09', (0.115, 0.375, 0.91, 0.775), 1200),
    'nishadraj': ('FS-6991_10', (0.085, 0.62, 0.86, 0.965), 1200),
    'chitrakoot': ('FS-6992_02', (0.06, 0.03, 0.905, 0.75), 1200),
    'swarna-mrig': ('FS-6994_01', (0.075, 0.475, 0.86, 0.94), 1200),
    'jatayu': ('FS-6994_03', (0.08, 0.372, 0.87, 0.945), 1200),
    'hanuman-parvat': ('FS-6996_01', (0.115, 0.212, 0.885, 0.70), 1200),
    'rajyabhishek': ('FS-6998_01', (0.125, 0.205, 0.875, 0.965), 1200),
    'ashram': ('FS-S2018.1.10_001crop', (0.035, 0.065, 0.955, 0.94), 1600),
}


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
        w, h = im.size
        im = im.crop((round(l * w), round(t * h), round(r * w), round(b * h)))
        for suffix, target in (('', width), ('-sm', 640)):
            size = (min(target, im.width), round(im.height * min(target, im.width) / im.width))
            im.resize(size, Image.LANCZOS).save(OUT / f'{name}{suffix}.webp', quality=80, method=6)
        print(name, im.size, '->', size)


if __name__ == '__main__':
    main()
