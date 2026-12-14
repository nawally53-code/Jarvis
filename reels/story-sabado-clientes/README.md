# Story — Clientes do sábado (Ofertas de Natal)

Story 1080×1920 (~22 s, sem música), estética elegante: fundo vinho com bokeh dourado, selo "Onde tem celebração tem
Claro" no topo, gancho "O fim de semana foi de *celebração* nas nossas lojas — Confira quem passou por aqui", carrossel com as 8 fotos dos
clientes (moldura dourada, inteiras, sem corte) e final "Venha até uma de nossas lojas e garanta o seu *Presente de Natal*".

    python3 enhance_photos.py      # assets/originais → assets/fotos
    node render.js --events && python3 gen_sfx.py
    ffmpeg -y -i sfx.wav -af loudnorm=I=-18:TP=-1.5:LRA=11 -ar 48000 audio.wav
    node render.js story-sabado-clientes.mp4
