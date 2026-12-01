#!/usr/bin/env python3
"""Key only the connected flat-blue region around a seed point (a doorway opening, or the empty
centre of a foreground frame) and print that region's box as fractions of the image.

Unlike workflow/tools/key.py this never touches blue elsewhere in the picture (pools, sky).

Usage: door_key.py <in> <out.webp> [--seed 0.5,0.5] [--width 1080] [--quality 84] [--tol 60] [--soft 50] [--global]
Prints: {"file": ..., "door": {"x0", "y0", "x1", "y1", "cy"}} with fractions of width/height.
"""
import argparse
import json
import numpy as np
from PIL import Image, ImageDraw, ImageFilter


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('dst')
    ap.add_argument('--seed', default='0.5,0.5')
    ap.add_argument('--width', type=int, default=1080)
    ap.add_argument('--quality', type=int, default=84)
    ap.add_argument('--tol', type=float, default=60)
    ap.add_argument('--soft', type=float, default=50)
    ap.add_argument('--band', type=int, default=13, help='despill band around the keyed region, px (odd)')
    ap.add_argument('--global', dest='global_key', action='store_true',
                    help='key every key-coloured pixel, not just the seed region (foreground frames with no other blue)')
    a = ap.parse_args()

    im = Image.open(a.src).convert('RGB')
    px = np.asarray(im).astype(np.float32)
    h, w, _ = px.shape
    sx, sy = (float(v) for v in a.seed.split(','))
    cx, cy = int(sx * (w - 1)), int(sy * (h - 1))
    key = np.median(px[max(cy - 4, 0):cy + 5, max(cx - 4, 0):cx + 5].reshape(-1, 3), axis=0)

    dist = np.linalg.norm(px - key, axis=2)
    # fromarray images share the (read-only) buffer; floodfill needs its own copy
    near = Image.fromarray(np.where(dist < a.tol + a.soft, 255, 0).astype(np.uint8)).copy()
    ImageDraw.floodfill(near, (cx, cy), 128, thresh=0)
    region = np.array(near) == 128
    door_region = region
    if a.global_key:
        region = dist < a.tol + a.soft
    grown = np.array(Image.fromarray((region * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(7))) > 0

    alpha = np.ones((h, w), np.float32)
    ramp = np.clip((dist - a.tol) / max(a.soft, 1), 0, 1)
    alpha[grown] = ramp[grown]

    # despill a wider band than the soft edge: the generator leaves blue haloes on opaque fringe pixels
    band = np.array(Image.fromarray((region * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(a.band))) > 0
    r, g, b = px[..., 0], px[..., 1], px[..., 2]
    limit = np.maximum(r, g) + 4
    spill = band & (b > limit)
    b = np.where(spill, limit, b)
    # fringe pixels that were mostly key colour: fade them too
    alpha = np.where(band & (alpha >= 1) & (dist < a.tol + a.soft * 1.6), np.minimum(alpha, ramp * 0.5 + 0.5), alpha)
    out = np.dstack([r, g, b, alpha * 255]).clip(0, 255).astype(np.uint8)
    img = Image.fromarray(out)
    if a.width and img.width != a.width:
        img = img.resize((a.width, round(img.height * a.width / img.width)), Image.LANCZOS)
    img.save(a.dst, 'WEBP', quality=a.quality, method=6)

    ys, xs = np.nonzero(door_region)
    door = {
        'x0': round(xs.min() / w, 4), 'y0': round(ys.min() / h, 4),
        'x1': round(xs.max() / w, 4), 'y1': round(ys.max() / h, 4),
    }
    door['cy'] = round((door['y0'] + door['y1']) / 2, 4)
    print(json.dumps({'file': a.dst, 'size': [img.width, img.height], 'key': [int(v) for v in key], 'door': door}))


if __name__ == '__main__':
    main()
