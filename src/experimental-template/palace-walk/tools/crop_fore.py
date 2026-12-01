#!/usr/bin/env python3
"""Drop the bottom of a keyed foreground frame and stretch the rest back to full height.

Used to remove pieces along the bottom (e.g. flowers in the corners) from hanging elements such as
drapes: the drapes then run off the bottom edge instead of ending in a cut line.

Usage: crop_fore.py <keyed.webp> <out.webp> --keep 0.72 [--preview-over mid.jpg --preview out.jpg]
"""
import argparse
from PIL import Image


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('dst')
    ap.add_argument('--keep', type=float, required=True, help='fraction of the height to keep, from the top')
    ap.add_argument('--quality', type=int, default=84)
    ap.add_argument('--preview-over')
    ap.add_argument('--preview')
    a = ap.parse_args()

    im = Image.open(a.src).convert('RGBA')
    w, h = im.size
    out = im.crop((0, 0, w, round(h * a.keep))).resize((w, h), Image.LANCZOS)
    out.save(a.dst, 'WEBP', quality=a.quality, method=6)

    if a.preview_over and a.preview:
        bg = Image.open(a.preview_over).convert('RGBA').resize((w, h))
        bg.alpha_composite(out)
        bg.convert('RGB').resize((w // 2, h // 2)).save(a.preview)


if __name__ == '__main__':
    main()
