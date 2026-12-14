# Story — Bom dia! (segunda, 14/12)

Story 1080×1920 (7 s, sem música) + imagem estática (`story-bom-dia-14-12.png`). Mesmo clima do "Bom dia!" de sábado
e da estética elegante: fundo vinho com bokeh, "Bom dia!" escrito à mão com traço embaixo, "Uma ótima semana para
você!", iPhone 15 e Galaxy A17 sobre uma superfície com reflexo e pisca-pisca dourado, bolas douradas e o selo
"Faltam 11 dias para o Natal" (continua a contagem). Postar antes do story dos clientes do fim de semana.

    node render.js --events && python3 gen_sfx.py
    ffmpeg -y -i sfx.wav -af loudnorm=I=-18:TP=-1.5:LRA=11 -ar 48000 audio.wav
    node render.js story-bom-dia-14-12.mp4
