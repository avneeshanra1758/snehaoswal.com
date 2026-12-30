#!/usr/bin/env python3
"""Compress WebP images for Core Web Vitals."""
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG_DIR = os.path.join(ROOT, 'images')

PROFILE_MAX = 600
SECTION_MAX = 800
QUALITY = 76
PROFILE_QUALITY = 72


def compress(path, max_width, quality):
    before = os.path.getsize(path)
    img = Image.open(path)
    if img.mode not in ('RGB', 'RGBA'):
        img = img.convert('RGB')
    w, h = img.size
    if w > max_width:
        ratio = max_width / w
        img = img.resize((max_width, int(h * ratio)), Image.LANCZOS)
    img.save(path, 'WEBP', quality=quality, method=6)
    after = os.path.getsize(path)
    print(f'{os.path.basename(path)}: {before//1024}KB → {after//1024}KB')


def main():
    for name in sorted(os.listdir(IMG_DIR)):
        if not name.endswith('.webp'):
            continue
        path = os.path.join(IMG_DIR, name)
        num = name.replace('img', '').replace('.webp', '')
        if num.isdigit():
            n = int(num)
            q = PROFILE_QUALITY if n <= 12 else QUALITY
            mw = PROFILE_MAX if n <= 12 else SECTION_MAX
            compress(path, mw, q)
    print('Done.')


if __name__ == '__main__':
    main()
