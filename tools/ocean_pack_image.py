#!/usr/bin/env python3
"""Make the Ocean Pack feature image for a new game count.

Takes the 150 template (promo/ocean-pack-template-v2-1000.webp, covers swapped
with tools/ocean_pack_swap_tiles.py on 2026-12-19), erases the
digits in «أكثر من 150 لعبة» and draws the new number in the same font
(Alexandria 800, tools/fonts) and colour, centred where 150 was.

Usage: ocean_pack_image.py N [out.webp]
Default out: promo/ocean-pack-feature-N-1000.webp
"""
import os
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEMPLATE = os.path.join(ROOT, "promo", "ocean-pack-template-v2-1000.webp")
FONT = os.path.join(ROOT, "tools", "fonts", "alexandria-latin-800-normal.woff")
DIGITS_BOX = (678, 464, 744, 491)  # x0, y0, x1, y1 (exclusive) of "150" in the template
ERASE_BOX = (673, 459, 749, 496)
TEXT_RGB = np.array([11, 111, 183], float)
SS = 8  # supersampling


def render(text, font):
    im = Image.new("L", (font.size * len(text) * 2, font.size * 2), 0)
    ImageDraw.Draw(im).text((font.size // 4, font.size // 4), text, font=font, fill=255)
    return im


def main():
    n = int(sys.argv[1])
    if not 100 <= n <= 999:
        sys.exit("count must be 3 digits")
    out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(ROOT, "promo", f"ocean-pack-feature-{n}-1000.webp")
    img = np.array(Image.open(TEMPLATE).convert("RGB")).astype(float)

    # 1) erase: per column, interpolate the background between the rows just above and below
    x0, y0, x1, y1 = ERASE_BOX
    top, bot = img[y0 - 1, x0:x1], img[y1, x0:x1]
    for i, y in enumerate(range(y0, y1)):
        t = (i + 1) / (y1 - y0 + 1)
        img[y, x0:x1] = top * (1 - t) + bot * t
    bg = img.copy()

    # 2) scale: fit rendered "150" onto the template's 150 box, then use the same transform
    font = ImageFont.truetype(FONT, 41 * SS)
    ref = render("150", font)
    rb = ref.getbbox()
    sx = (DIGITS_BOX[2] - DIGITS_BOX[0]) / ((rb[2] - rb[0]) / 1.0)
    sy = (DIGITS_BOX[3] - DIGITS_BOX[1]) / ((rb[3] - rb[1]) / 1.0)
    new = render(str(n), font)
    nb = new.getbbox()
    glyph = new.crop((nb[0], rb[1], nb[2], rb[3]))  # keep the reference baseline/top
    w = max(1, round(glyph.width * sx))
    h = DIGITS_BOX[3] - DIGITS_BOX[1]
    glyph = glyph.resize((w, h), Image.LANCZOS)
    a = np.array(glyph, float) / 255.0

    cx = (DIGITS_BOX[0] + DIGITS_BOX[2]) / 2
    gx = int(round(cx - w / 2))
    gy = DIGITS_BOX[1]
    region = bg[gy:gy + h, gx:gx + w]
    bg[gy:gy + h, gx:gx + w] = region * (1 - a[..., None]) + TEXT_RGB * a[..., None]

    Image.fromarray(np.clip(bg, 0, 255).astype("uint8")).save(out, "WEBP", quality=90, method=6)
    print(out)


if __name__ == "__main__":
    main()
