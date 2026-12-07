# Story "Bom dia, segunda-feira" — 3 opções (Grupo Caldas Celulares)

Stories verticais 1080×1920, 8 s cada, com efeitos sonoros discretos (sem música).

- `story-opcao-1-cafe.mp4` — sol nascendo + xícara de café com vapor: "Bom dia! Segunda-feira chegou: café na mão e foco na semana" → "Boa semana para todos!"
- `story-opcao-2-checklist.mp4` — "Segunda-feira começou!" + checklist da semana sendo marcado (café tomado, time animado, ofertas de dezembro, lojas abertas) → "Boa semana! Vem tomar um café com a gente"
- `story-opcao-3-notificacoes.mp4` — tela de bloqueio às 08:00 recebendo notificações da Caldas Celulares (3ª: "Portas abertas — venha aproveitar as ofertas especiais de Natal 🎄🎅🏻") → "Boa semana! Conte com a gente."

Render de cada opção: `PAGE=<arquivo>.html node render.js --events` → `python3 gen_sfx.py` → normalizar em `audio.wav` → `PAGE=<arquivo>.html node render.js story-<nome>.mp4`.
