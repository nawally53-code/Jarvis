# Builds the edited unboxing clip: the customer smiling with the box, then the phone coming out of the box (sped up),
# then enhances (denoise, Lanczos upscale, sharpen, colour) and exports 30 fps JPEG frames to assets/clip/.
import os, shutil, subprocess
SRC = "assets/videos/cliente.mp4"
#          start  end    speed
SEGMENTS = [(0.0,  1.8,  1.0),    # smiling with the moto g37 box
            (15.0, 20.5, 1.6),    # taking the phone out of the box
            (20.5, 24.0, 1.0)]    # showing the new phone, smiling
OUT = "assets/clip"
shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT)
parts, labels = [], []
for i, (a, b, sp) in enumerate(SEGMENTS):
    parts.append(f"[0:v]trim={a}:{b},setpts=(PTS-STARTPTS)/{sp},fps=30[s{i}]")
    labels.append(f"[s{i}]")
fc = ";".join(parts) + f";{''.join(labels)}concat=n={len(SEGMENTS)}:v=1:a=0," \
     "hqdn3d=2:1.5:4:3,scale=720:1280:flags=lanczos,unsharp=5:5:0.8:5:5:0," \
     "eq=contrast=1.04:brightness=0.015:saturation=1.08[v]"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", SRC, "-filter_complex", fc, "-map", "[v]", "-q:v", "3", f"{OUT}/f%04d.jpg"], check=True)
n = len(os.listdir(OUT)); print(n, "frames =", round(n / 30, 2), "s")
t = 0
for a, b, sp in SEGMENTS:
    t += (b - a) / sp; print(f"  ends at {t:.2f}s")
