# Feliz Natal 2026

- `clientes.html` → `feliz-natal-clientes.mp4` (10 s, Instagram): cartão creme com laço, bolas e luzes; "Feliz Natal" + agradecimento aos clientes.
- `time.html` → `feliz-natal-time.mp4` (25,7 s, WhatsApp para colaboradores): 15 fotos do time caindo em pilha e formando um mural + mensagem de agradecimento.

Render: `PAGE=<arquivo>.html node render.js --events && python3 gen_sfx.py && ffmpeg -i sfx.wav -af loudnorm=I=-18:TP=-1.5:LRA=11 -ar 48000 audio.wav && PAGE=<arquivo>.html node render.js saida.mp4`
- `clientes2.html?mode=creme|vinho` → `feliz-natal-clientes-creme.mp4` / `-vinho.mp4`: versões elegantes (sem enfeites), moldura fina dourada, poeira dourada.
