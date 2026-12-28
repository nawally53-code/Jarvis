# Reel Puxada de Vendas de Dezembro — Caldas Novas (Grupo Caldas Celulares)

Mesmo formato do reel `puxada-dezembro` (Goiânia), ~25 s, sem música (efeitos discretos).

| Cena | Conteúdo |
|---|---|
| Abertura | Selfie do time em moldura + "CALDAS NOVAS · PUXADA DE VENDAS · Dezembro · + Treinamento DEVIA" |
| 01 Desafios de dezembro | Foto da apresentação ao time + vídeo (horizontal, mostrado inteiro sobre fundo desfocado) |
| 02 Treinamento DEVIA | Instrutor na tela DEVIA, foto do treinamento, vídeo do treinamento |
| Fechamento | Vídeo passando pela loja até o logo da Claro |
| Final | Logo + "Dezembro, estamos prontos!" + "Obrigado, time Caldas!" + Lojas participantes: Lojas de Caldas Novas |

Render: `python3 prep_clips.py` + `python3 enhance_photos.py` → `node render.js --events` → `python3 gen_sfx.py` → normalizar `sfx.wav` em `audio.wav` → `node render.js reel-puxada-dezembro-caldas-novas.mp4`.
