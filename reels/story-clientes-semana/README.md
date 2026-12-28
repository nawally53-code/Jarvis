# Story — Clientes da semana (Natal)

Story 1080×1920 (~19,4 s), sem música, efeitos suaves. Visual elegante da campanha "Onde tem celebração tem Claro".

- Gancho: "Os nossos clientes seguem aproveitando as" + *Ofertas de Natal* (cursiva) + "Confira quem passou por aqui essa semana ↓".
- Carrossel com as 6 fotos (moldura dourada, fotos inteiras), ordem `[2, 3, 1, 6, 5, 4]` para não repetir o mesmo vendedor em sequência.
- Final: selo da campanha + "Venha até uma de nossas lojas e garanta o seu *Presente de Natal*".

Fotos: `assets/originais` → `enhance_photos.py` → `assets/fotos`. Render: `node render.js --events && python3 gen_sfx.py && ffmpeg -i sfx.wav -af loudnorm=I=-18:TP=-1.5:LRA=11 -ar 48000 audio.wav && node render.js story-clientes-semana.mp4`.
