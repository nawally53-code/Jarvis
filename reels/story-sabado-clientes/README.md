# Story — Clientes do sábado (Ofertas de Natal)

Story 1080×1920 (~20,5 s, sem música), estética elegante: fundo vinho com bokeh dourado, selo "Onde tem celebração tem
Claro" no topo, gancho "O Natal chegou *mais cedo* para os nossos clientes — Confira quem passou por aqui hoje", carrossel com as 7 fotos dos
clientes (moldura dourada, inteiras, sem corte) e final "Venha até uma de nossas lojas e garanta o seu *Presente de Natal*".

    python3 enhance_photos.py      # assets/originais → assets/fotos
    node render.js --events && python3 gen_sfx.py
    ffmpeg -y -i sfx.wav -af loudnorm=I=-18:TP=-1.5:LRA=11 -ar 48000 audio.wav
    node render.js story-sabado-clientes.mp4
