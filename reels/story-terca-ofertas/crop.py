# Crops phones from the offer screenshots; removes only the white background connected to the edges
# (flood fill), so light parts of the screens stay intact.
import cv2, numpy as np
R = "assets/referencia/"
C = {"g47": ("ofertas-controle.jpg", (228, 160, 352, 318)), "a07": ("ofertas-controle.jpg", (600, 160, 725, 318)),
     "a17": ("ofertas-controle.jpg", (974, 165, 1098, 314)), "g67": ("ofertas-multi.jpg", (226, 450, 530, 850)),
     "g77": ("ofertas-multi.jpg", (754, 450, 1056, 850))}
for k, (src, (x0, y0, x1, y1)) in C.items():
    img = cv2.imread(R + src)[y0:y1, x0:x1]
    s = 900 / img.shape[0]
    img = cv2.resize(img, None, fx=s, fy=s, interpolation=cv2.INTER_LANCZOS4)
    pad = 6; im = cv2.copyMakeBorder(img, pad, pad, pad, pad, cv2.BORDER_CONSTANT, value=(255, 255, 255))
    m = np.zeros((im.shape[0] + 2, im.shape[1] + 2), np.uint8)
    cv2.floodFill(im, m, (0, 0), 0, (14, 14, 14), (14, 14, 14), 4 | cv2.FLOODFILL_MASK_ONLY | cv2.FLOODFILL_FIXED_RANGE | (255 << 8))
    fg = 255 - m[1:-1, 1:-1][pad:-pad, pad:-pad]
    fg = cv2.morphologyEx(fg, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    alpha = cv2.GaussianBlur(fg, (0, 0), 1.5)
    x, y, w, h = cv2.boundingRect(fg)
    blur = cv2.GaussianBlur(img, (0, 0), 1.5); img = cv2.addWeighted(img, 1.4, blur, -0.4, 0)
    cv2.imwrite(f"assets/{k}.png", np.dstack([img, alpha])[y:y + h, x:x + w]); print(k, w, h)
