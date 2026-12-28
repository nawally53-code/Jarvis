# Crops the phone renders out of the campaign slides (they sit on the same red background as the reel).
from PIL import Image, ImageFilter
R = "assets/referencia/"
CROPS = {
  "g37":     ("arte-08.jpg", (55, 400, 355, 795)),
  "g67":     ("arte-08.jpg", (612, 405, 925, 795)),
  "edge70":  ("arte-08.jpg", (1172, 400, 1492, 795)),
  "a57":     ("arte-09.jpg", (45, 370, 390, 785)),
  "s26fe":   ("arte-09.jpg", (888, 368, 1230, 785)),
  "ip15":    ("arte-10.jpg", (60, 385, 380, 795)),
  "ip18pro": ("arte-10.jpg", (885, 385, 1225, 795)),
}
for k, (src, box) in CROPS.items():
    im = Image.open(R + src).convert("RGB").crop(box)
    im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 60, 2))
    im.save(f"assets/{k}.jpg", quality=93)
