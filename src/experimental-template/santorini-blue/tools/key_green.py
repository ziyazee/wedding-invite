#!/usr/bin/env python3
"""Chroma-key a generated asset on a flat green (#00FF66-ish) background to a transparent webp.

Usage: key_green.py <in> <out.webp> [--width 600] [--quality 86] [--tol 90] [--soft 70]

The art in this template is full of cobalt, so blue keying would eat the domes and shutters.
Same pipeline as workflow/tools/key.py (median border sample, soft distance key, crop, resize),
with a green despill on the soft edge instead of blue/magenta.
"""
import argparse
import numpy as np
from PIL import Image


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('dst')
    ap.add_argument('--width', type=int, default=0)
    ap.add_argument('--quality', type=int, default=86)
    ap.add_argument('--tol', type=float, default=90)
    ap.add_argument('--soft', type=float, default=70)
    ap.add_argument('--pad', type=int, default=6)
    a = ap.parse_args()

    px = np.asarray(Image.open(a.src).convert('RGB')).astype(np.float32)
    h, w, _ = px.shape
    edge = np.concatenate([px[0], px[-1], px[:, 0], px[:, -1]])
    bg = np.median(edge, axis=0)

    dist = np.linalg.norm(px - bg, axis=2)
    alpha = np.clip((dist - a.tol) / max(a.soft, 1), 0, 1)

    # Green despill on the edge band: semi-transparent pixels plus a 2px ring inside the opaque edge.
    edge_band = alpha < 1
    for _ in range(2):
        grown = edge_band.copy()
        grown[1:] |= edge_band[:-1]; grown[:-1] |= edge_band[1:]
        grown[:, 1:] |= edge_band[:, :-1]; grown[:, :-1] |= edge_band[:, 1:]
        edge_band = grown
    r, g, b = px[..., 0], px[..., 1], px[..., 2]
    limit = np.maximum(r, b) + 6
    g = np.where(edge_band & (g > limit), limit, g)

    out = np.dstack([r, g, b, alpha * 255]).clip(0, 255).astype(np.uint8)
    img = Image.fromarray(out, 'RGBA')
    bbox = img.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
    if bbox:
        l, t, rr, bb = bbox
        img = img.crop((max(l - a.pad, 0), max(t - a.pad, 0), min(rr + a.pad, w), min(bb + a.pad, h)))
    if a.width and img.width != a.width:
        img = img.resize((a.width, round(img.height * a.width / img.width)), Image.LANCZOS)
    img.save(a.dst, 'WEBP', quality=a.quality, method=6)
    print(f'{a.dst}: {img.width}x{img.height}, bg sampled {tuple(int(v) for v in bg)}')


if __name__ == '__main__':
    main()
