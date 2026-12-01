#!/usr/bin/env python3
"""Shrink a keyed foreground frame's two side pieces toward their bottom-outer corners.

The left and right halves are scaled independently, anchored at the bottom-left and bottom-right
corners, so each piece stays at its edge but gets smaller. --cut-floor drops the opaque floor strip
the generator paints along the bottom (it would end abruptly once the halves are narrower).

Usage: shrink_fore.py <keyed.webp> <out.webp> [--scale 0.7] [--cut-floor] [--preview-over mid.webp --preview out.jpg]
"""
import argparse
import numpy as np
from PIL import Image


def floor_line(alpha: np.ndarray) -> int:
    """First row (from the bottom up) where the centre column stops being opaque floor."""
    h, w = alpha.shape
    centre = alpha[:, w // 2 - 20:w // 2 + 20].mean(axis=1)
    y = h - 1
    while y > h // 2 and centre[y] > 200:
        y -= 1
    return y + 1


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('dst')
    ap.add_argument('--scale', type=float, default=0.7)
    ap.add_argument('--cut-floor', action='store_true')
    ap.add_argument('--quality', type=int, default=84)
    ap.add_argument('--preview-over')
    ap.add_argument('--preview')
    a = ap.parse_args()

    im = Image.open(a.src).convert('RGBA')
    w, h = im.size
    if a.cut_floor:
        px = np.array(im)
        y = floor_line(px[..., 3])
        feather = 10
        for i in range(feather):
            row = y - feather + i
            px[row, :, 3] = (px[row, :, 3] * (1 - (i + 1) / feather)).astype(np.uint8)
        px[y:, :, 3] = 0
        im = Image.fromarray(px)
        print(f'floor strip from y={y} ({y / h:.3f}) removed')

    out = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    half = w // 2
    for x0, x1, anchor_right in ((0, half, False), (half, w, True)):
        piece = im.crop((x0, 0, x1, h))
        pw, ph = round(piece.width * a.scale), round(h * a.scale)
        piece = piece.resize((pw, ph), Image.LANCZOS)
        out.alpha_composite(piece, (w - pw if anchor_right else 0, h - ph))
    out.save(a.dst, 'WEBP', quality=a.quality, method=6)

    if a.preview_over and a.preview:
        bg = Image.open(a.preview_over).convert('RGBA').resize((w, h))
        bg.alpha_composite(out)
        bg.convert('RGB').resize((w // 2, h // 2)).save(a.preview)


if __name__ == '__main__':
    main()
