# Cuts the phone pair out of each campaign art by keying out the red/orange background.
import cv2, numpy as np
for k in ["moto-g37", "moto-g67", "galaxy-a07"]:
    img = cv2.imread(f"assets/artes/{k}.jpg")
    h, w = img.shape[:2]; s = w / 1320
    x0, y0, x1, y1 = [int(v * s) for v in (40, 1060, 688, 2110)]
    c = img[y0:y1, x0:x1].astype(np.float32)
    b, g, r = c[..., 0], c[..., 1], c[..., 2]
    redness = (r - np.maximum(g, b)) / (r + 1)           # warm, saturated background → high
    fg = ((redness < 0.42) | (r < 90)).astype(np.uint8) * 255
    n, lab, st, _ = cv2.connectedComponentsWithStats(fg)
    keep = np.zeros_like(fg)
    for i in range(1, n):
        if st[i, cv2.CC_STAT_AREA] > 0.02 * fg.size: keep[lab == i] = 255
    cnts, _ = cv2.findContours(keep, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    keep = np.zeros_like(keep); cv2.drawContours(keep, cnts, -1, 255, -1)
    keep = cv2.morphologyEx(keep, cv2.MORPH_OPEN, np.ones((7, 7), np.uint8))
    keep = cv2.erode(keep, np.ones((3, 3), np.uint8))
    alpha = cv2.GaussianBlur(keep, (0, 0), 1.6)
    x, y, ww, hh = cv2.boundingRect(keep)
    out = np.dstack([img[y0:y1, x0:x1], alpha])[y:y + hh, x:x + ww]
    cv2.imwrite(f"assets/{k}.png", out); print(k, ww, hh)
