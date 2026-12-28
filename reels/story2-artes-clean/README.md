# 2º story — ofertas com as artes clean (continuação do story do calendário)

Usa as artes de `../artes-celebracao-clean/`. Três opções (`story2.html?mode=...`), todas fechando com
"Aproveite as nossas ofertas e garanta o seu presente de Natal!":

- `story2-portas.mp4` — "Depois da porta do dia 8… mais presentes pra você!": portas douradas com laço vermelho tremem, abrem e revelam cada aparelho.
- `story2-bolinhas.mp4` — "Escolha a sua bolinha! 🎄": uma bola de Natal numerada desce, balança e se abre em círculo revelando cada aparelho.
- `story2-vitrine.mp4` — "A surpresa de hoje: ofertas em smartphones!": as artes passam com faixa branca diagonal e brilho no preço.

Render: `PAGE="story2.html?mode=<modo>" node render.js --events` → `python3 gen_sfx.py` → normalizar em `audio.wav` → `PAGE="story2.html?mode=<modo>" node render.js story2-<modo>.mp4`.
