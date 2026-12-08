# Story de terça (08/12) — "Bom dia" + chamada para o story de ofertas (3 opções)

Stories 1080×1920, 7 s, efeitos discretos, neve caindo; todos terminam com "Confira no próximo story ➜".

- `story-opcao-1-presente.mp4` — "Bom dia! Terça-feira com presente 🎁": caixa de presente treme e abre → "OFERTAS DE NATAL!"
- `story-opcao-2-calendario.mp4` — calendário de contagem para o Natal; a porta do dia 8 abre → "A surpresa de hoje: ofertas em smartphones!"
- `story-opcao-3-carregando.mp4` — bateria carregando de 0 a 100% → "Ofertas de Natal carregadas! 🎄"

Render: `PAGE=<arquivo>.html node render.js --events` → `python3 gen_sfx.py` → normalizar em `audio.wav` → `PAGE=<arquivo>.html node render.js story-<nome>.mp4`.
- `story-opcao-2-calendario-boa-tarde.mp4` — mesma opção 2 com "Boa tarde!"
