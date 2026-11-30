# Reel Puxada de Vendas de Dezembro + Treinamento DEVIA (Grupo Caldas Celulares)

Reel vertical 1080×1920, ~31,2 s, sem música (3 sons discretos). Capítulos numerados que aparecem grandes no centro
e depois "encaixam" no canto superior.

| Tempo | Cena |
|---|---|
| 0–3,2 s | Selfie do time em moldura + "TIME CALDAS · PUXADA DE VENDAS · Dezembro · + Treinamento DEVIA" |
| 3,2–12,4 s | 01 Destaques de novembro (entrega do reconhecimento, abraço, fotos dos destaques) |
| 12,4–16 s | 02 Desafios de dezembro (vídeo da apresentação ao time) |
| 16–23,6 s | 03 Treinamento DEVIA (fotos e vídeo do treinamento) |
| 23,6–26 s | Coffee break |
| 26–31,2 s | Logo + "Rumo a um dezembro de muitas vendas! Obrigado, time Caldas!" + Lojas participantes: Goiânia, Aparecida de Goiânia, Bela Vista |

Render: `python3 prep_clips.py` + `python3 enhance_photos.py` → `node render.js --events` → `python3 gen_sfx.py` → normalizar `sfx.wav` em `audio.wav` → `node render.js reel-puxada-dezembro.mp4`.
