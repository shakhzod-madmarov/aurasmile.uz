"""Traces src/assets/logo_source.png (white tooth on teal) into the vector crest
path used everywhere on the site, and writes src/constants/brandMark.js.

Run from the frontend folder:  python scripts/trace_logo.py
Then:                          python scripts/generate_favicons.py
"""
import os

import cv2
import numpy as np
from PIL import Image

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE = os.path.join(BASE_DIR, "src", "assets", "logo_source.png")
OUT = os.path.join(BASE_DIR, "src", "constants", "brandMark.js")
UP = 8  # work at 8x so edges come out smooth
FIT = 80.0  # the longest side of the tooth, in the 0-100 viewBox


def main():
    img = Image.open(SOURCE).convert("RGB")
    arr = np.asarray(img).astype(np.float32)
    lum = arr.mean(axis=2)

    # Background teal = the most common colour at the corners; tooth = white.
    bg = float(np.median([lum[2, 2], lum[2, -3], lum[-3, 2], lum[-3, -3]]))
    mid = (bg + 255.0) / 2.0
    teal = np.median(arr[[2, 2, -3, -3], [2, -3, 2, -3]], axis=0)
    print("background luminance", round(bg, 1), "teal rgb", [int(v) for v in teal])

    big = cv2.resize(lum, None, fx=UP, fy=UP, interpolation=cv2.INTER_CUBIC)
    mask = (big > mid).astype(np.uint8) * 255

    contours, hierarchy = cv2.findContours(mask, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    keep = [i for i, c in enumerate(contours) if cv2.contourArea(c) > (UP * UP) * 6]
    outer = max(keep, key=lambda i: cv2.contourArea(contours[i]))
    x, y, w, h = cv2.boundingRect(contours[outer])
    s = FIT / max(w, h)
    cx, cy = x + w / 2.0, y + h / 2.0

    def norm(p):
        return (50.0 + (p[0] - cx) * s, 50.0 + (p[1] - cy) * s)

    parts = []
    for i in keep:
        pts = cv2.approxPolyDP(contours[i], 1.6, True)[:, 0, :]
        if len(pts) < 4:
            continue
        pts = [norm(p) for p in pts]
        n = len(pts)
        mids = [((pts[k][0] + pts[(k + 1) % n][0]) / 2, (pts[k][1] + pts[(k + 1) % n][1]) / 2) for k in range(n)]
        d = [f"M{mids[-1][0]:.2f},{mids[-1][1]:.2f}"]
        for k in range(n):
            d.append(f"Q{pts[k][0]:.2f},{pts[k][1]:.2f} {mids[k][0]:.2f},{mids[k][1]:.2f}")
        d.append("Z")
        parts.append("".join(d))

    path = "".join(parts)
    with open(OUT, "w", encoding="utf-8") as f:
        f.write(
            "/**\n"
            " * Aura Smile crest as a vector path (viewBox 0 0 100 100), traced from\n"
            " * src/assets/logo_source.png by scripts/trace_logo.py. Draw it with fill-rule evenodd:\n"
            " * the hair wave and the profile are cut out of the tooth.\n"
            " */\n"
            f'export const AURA_SMILE_CREST_PATH = "{path}";\n'
            f'export const AURA_SMILE_TILE_COLOR = "#{int(teal[0]):02X}{int(teal[1]):02X}{int(teal[2]):02X}";\n'
        )
    print("subpaths", len(parts), "path chars", len(path), "bbox", (w, h))


if __name__ == "__main__":
    main()
