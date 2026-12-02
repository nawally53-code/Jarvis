# Cuts the clips used in the reel out of the source videos, improves them (denoise, Lanczos upscale,
# sharpening, a touch of colour/brightness) and exports them as 30 fps JPEG frame sequences in
# assets/clips/<id>/ so the HTML composition can show the exact frame for each moment.
import os, shutil, subprocess

V = "assets/videos/"
#  id      source file                    start  end   speed  size (w x h)
CLIPS = [
  ("instrutor",  "instrutor-devia.mov",      0.0, 2.9, 1.0, (1080, 1920)),
  ("treino",     "treinamento-vertical.mov", 0.3, 4.8, 1.3, (1080, 1920)),
  ("loja",       "loja-logo-claro.mov",      3.0, 7.1, 1.2, (1080, 1920)),
]
for cid, src, a, b, speed, (w, h) in CLIPS:
    out = f"assets/clips/{cid}"
    shutil.rmtree(out, ignore_errors=True)
    os.makedirs(out)
    vf = (f"setpts=(PTS-STARTPTS)/{speed},fps=30,hqdn3d=2:1.5:4:3,"
          f"scale={w}:{h}:force_original_aspect_ratio=increase:flags=lanczos,crop={w}:{h},"
          f"unsharp=5:5:0.9:5:5:0,eq=contrast=1.04:brightness=0.02:saturation=1.1")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(a), "-to", str(b), "-i", V + src,
                    "-vf", vf, "-q:v", "3", f"{out}/f%04d.jpg"], check=True)
    print(cid, len(os.listdir(out)), "frames")

# horizontal clip: full width, centred, over a blurred copy of itself (nothing cropped)
out = "assets/clips/time"
shutil.rmtree(out, ignore_errors=True); os.makedirs(out)
fc = ("[0:v]trim=0.2:4.6,setpts=(PTS-STARTPTS)/1.3,fps=30,hqdn3d=2:1.5:4:3,split[a][b];"
      "[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:3,eq=brightness=-0.12[bg];"
      "[b]scale=1080:-2:flags=lanczos,unsharp=5:5:0.9:5:5:0,eq=contrast=1.04:brightness=0.02:saturation=1.1[fg];"
      "[bg][fg]overlay=0:(H-h)/2")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", V + "treinamento-horizontal.mov", "-filter_complex", fc, "-q:v", "3", f"{out}/f%04d.jpg"], check=True)
print("time", len(os.listdir(out)), "frames")
