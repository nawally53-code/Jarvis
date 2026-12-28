# Story — Lojas abertas no sábado (19/12) até 12h

Três opções, 1080×1920, 9 s, sem música, efeitos suaves. Visual elegante da campanha "Onde tem celebração tem Claro".
Cidades com ícone de localização: Goiânia, Aparecida de Goiânia, Caldas Novas, Bela Vista e Pontalina.

- `?mode=relogio` → `story-sabado-horario-relogio.mp4`: "Neste sábado" (cursiva), relógio dourado com os ponteiros indo até 12h, "Todas as nossas lojas abertas até as 12h".
- `?mode=placa` → `story-sabado-horario-placa.mp4`: placa "ESTAMOS ABERTOS até as 12h" descendo e balançando, "Todas as nossas lojas esperam por você".
- `?mode=rota` → `story-sabado-horario-rota.mp4`: "Neste sábado · 19/12 — Todas as lojas abertas até as 12h", cidades numa linha pontilhada com os pins caindo um a um.

Render: `PAGE="index.html?mode=X" node render.js --events && python3 gen_sfx.py && ffmpeg -i sfx.wav -af loudnorm=I=-18:TP=-1.5:LRA=11 -ar 48000 audio.wav && PAGE="index.html?mode=X" node render.js story-sabado-horario-X.mp4`.
