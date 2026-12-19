#!/usr/bin/env python3
"""Swap covers inside the Ocean Pack feature image collage.

Keeps background, shadows, text, wave and the untouched tiles from the source
image; repaints only the slots in TILES with new 2:3 covers, using the measured
tile grid (rotation 7.97 deg, 149.7 x 224.6 px, corner radius 13).
Slots: columns A (left, cut by the edge), B, C; rows 0-3 from the top.
Usage: ocean_pack_swap_tiles.py SRC.webp OUT.png  (cover files named in TILES,
relative to the working directory). 2026-12-19 set: A0 Control Resonant,
A1 Tomb Raider Legacy of Atlantis, A2 Stellar Blade, B1 Elden Ring Shadow of the
Erdtree, B2 Phantom Blade Zero, B3 007 First Light, C1 Cyberpunk Phantom Liberty,
C2 Expedition 33 (BeamNG was used first, owner asked for E33 back); kept B0 RE Requiem, C0 Wukong, C3 Silksong, A3 Death Stranding 2.
"""
import math
import sys

import cv2
import numpy as np

SRC, OUT = sys.argv[1], sys.argv[2]
A = math.radians(7.97)
CA, SA = math.cos(A), math.sin(A)
U = np.array([CA, -SA])
V = np.array([SA, CA])
W, H, R = 149.7, 224.6, 13.0
GROW = 1.0  # px each side, so the old cover edge is fully covered
S = 4  # supersampling

COL_LEFT = {"A": -114.6, "B": 51.4, "C": 217.0}
COL_TOP0 = {"A": 94.9, "B": 25.3, "C": 124.9}
PITCH_V = 240.9

ADJ = {  # measured per-slot (du, dv) offsets of the real tile vs the grid
    "A0": (-0.1, 0.15), "A1": (0.0, 0.3), "A2": (0.0, 0.45),
    "B1": (0.05, -0.1), "B2": (0.15, -0.05), "B3": (0.25, 0.2),
    "C1": (0.35, 0.35), "C2": (0.65, 0.3),
}

TILES = {  # slot -> cover file
    "A0": "cov_control.png",
    "A1": "cov_tr.png",
    "A2": "cov_sb.png",
    "B1": "cov_er2.png",
    "B2": "cov_pb0.png",
    "B3": "cov_007.png",
    "C1": "cov_pl.png",
    "C2": "cov_e33.png",
}


def rounded_rect(w, h, r):
    m = np.zeros((h, w), np.uint8)
    cv2.rectangle(m, (r, 0), (w - 1 - r, h - 1), 255, -1)
    cv2.rectangle(m, (0, r), (w - 1, h - 1 - r), 255, -1)
    for cx, cy in [(r, r), (w - 1 - r, r), (r, h - 1 - r), (w - 1 - r, h - 1 - r)]:
        cv2.circle(m, (cx, cy), r, 255, -1, lineType=cv2.LINE_AA)
    return m


def render_tile(slot, cover, shape):
    col, row = slot[0], int(slot[1])
    du, dv = ADJ.get(slot, (0.0, 0.0))
    u0 = COL_LEFT[col] + du - GROW
    v0 = COL_TOP0[col] + row * PITCH_V + dv - GROW
    w, h = W + 2 * GROW, H + 2 * GROW
    lw, lh = int(round(w * S)), int(round(h * S))
    img = cv2.imread(cover)
    ch, cw = img.shape[:2]
    # cover-fit
    sc = max(lw / cw, lh / ch)
    rs = cv2.resize(img, (int(math.ceil(cw * sc)), int(math.ceil(ch * sc))),
                    interpolation=cv2.INTER_AREA if sc < 1 else cv2.INTER_CUBIC)
    y0 = (rs.shape[0] - lh) // 2
    x0 = (rs.shape[1] - lw) // 2
    loc = rs[y0:y0 + lh, x0:x0 + lw].astype(np.float32)
    msk = rounded_rect(lw, lh, int(round(R * S))).astype(np.float32) / 255.0
    # bounding box in image coords (1x)
    corners = [u0 * U + v0 * V + a * U + b * V for a in (0, w) for b in (0, h)]
    xs = [c[0] for c in corners]
    ys = [c[1] for c in corners]
    bx0, by0 = int(math.floor(min(xs))) - 2, int(math.floor(min(ys))) - 2
    bx1, by1 = int(math.ceil(max(xs))) + 2, int(math.ceil(max(ys))) + 2
    bw, bh = bx1 - bx0, by1 - by0
    # local(px at S) -> supersampled bbox canvas
    o = (u0 * U + v0 * V - np.array([bx0, by0])) * S
    M = np.float32([[U[0], V[0], o[0]], [U[1], V[1], o[1]]])
    big = cv2.warpAffine(loc * msk[..., None], M, (bw * S, bh * S), flags=cv2.INTER_LINEAR)
    bm = cv2.warpAffine(msk, M, (bw * S, bh * S), flags=cv2.INTER_LINEAR)
    small = cv2.resize(big, (bw, bh), interpolation=cv2.INTER_AREA)
    sm = cv2.resize(bm, (bw, bh), interpolation=cv2.INTER_AREA)
    layer = np.zeros(shape, np.float32)
    alpha = np.zeros(shape[:2], np.float32)
    # clip to image
    cx0, cy0 = max(bx0, 0), max(by0, 0)
    cx1, cy1 = min(bx1, shape[1]), min(by1, shape[0])
    layer[cy0:cy1, cx0:cx1] = small[cy0 - by0:cy1 - by0, cx0 - bx0:cx1 - bx0]
    alpha[cy0:cy1, cx0:cx1] = sm[cy0 - by0:cy1 - by0, cx0 - bx0:cx1 - bx0]
    return layer, alpha


def wave_alpha(img):
    """1 where the bottom blue wave is (with AA), 0 elsewhere.

    Per column, the wave starts at its first wave-blue pixel; columns where the
    white OCEANGAMES.SHOP letters hide the wave top are repaired from a median
    of their neighbours.
    """
    from scipy.ndimage import median_filter
    wave = np.array([192, 111, 1], np.float32)  # BGR
    d = np.linalg.norm(img.astype(np.float32) - wave, axis=2)
    core = d < 45
    core[:880] = False
    tops = np.full(img.shape[1], -1, int)
    for x in range(img.shape[1]):
        ys = np.where(core[:, x])[0]
        if len(ys):
            tops[x] = ys[0]
    has = tops >= 0
    med = tops.copy()
    med[has] = median_filter(tops[has], size=15, mode="nearest")
    bad = has & (tops > med + 1)
    tops[bad] = med[bad]
    out = np.zeros(img.shape[:2], np.float32)
    for x in range(img.shape[1]):
        y = tops[x]
        if y < 0:
            continue
        out[y:, x] = 1.0
        if y > 0:
            out[y - 1, x] = float(np.clip(1 - d[y - 1, x] / 160.0, 0, 1))
    return out


def text_alpha(img):
    """White OCEANGAMES.SHOP text alpha in its box."""
    out = np.zeros(img.shape[:2], np.float32)
    x0, x1, y0, y1 = 45, 260, 938, 970
    reg = img[y0:y1, x0:x1].astype(np.float32)
    mn = reg.min(2)
    out[y0:y1, x0:x1] = np.clip((mn - 150) / 95.0, 0, 1)
    return out


def main():
    src = cv2.imread(SRC)
    base = src.astype(np.float32)
    acc = np.zeros_like(base)
    alpha = np.zeros(base.shape[:2], np.float32)
    for slot, cov in TILES.items():
        lay, al = render_tile(slot, cov, base.shape)
        acc += lay
        alpha = np.maximum(alpha, al)
    out = acc + base * (1 - alpha[..., None])
    # WebP 4:2:0 chroma of the old covers bleeds ~2px into the background:
    # around each new tile, keep the luminance but re-fill the chroma from further out.
    inside = (alpha > 0.5).astype(np.uint8)
    dist = cv2.distanceTransform(1 - inside, cv2.DIST_L2, 5)
    ring = ((dist > 0) & (dist <= 4.0)).astype(np.uint8)
    o8 = np.clip(out + 0.5, 0, 255).astype(np.uint8)
    ycc = cv2.cvtColor(o8, cv2.COLOR_BGR2YCrCb)
    hole = ring | inside
    for c in (1, 2):
        filled = cv2.inpaint(ycc[..., c], hole, 6, cv2.INPAINT_TELEA)
        ycc[..., c] = np.where(ring > 0, filled, ycc[..., c])
    fixed = cv2.cvtColor(ycc, cv2.COLOR_YCrCb2BGR).astype(np.float32)
    w = np.clip(ring.astype(np.float32) - alpha, 0, 1)[..., None]
    out = out * (1 - w) + fixed * w
    wa = wave_alpha(src)
    out = out * (1 - wa[..., None]) + base * wa[..., None]
    ta = text_alpha(src) * (alpha > 0.01)
    out = out * (1 - ta[..., None]) + 255.0 * ta[..., None]
    cv2.imwrite(OUT, np.clip(out + 0.5, 0, 255).astype(np.uint8))
    print(OUT)


if __name__ == "__main__":
    main()
