# Story — Cliente com iPhone 15 (Natal)

Story 1080×1920 (~21 s), estética "Onde tem celebração tem Claro": gancho "Cliente aproveitando a oferta de Natal",
unboxing do iPhone 15 (só as mãos, sem rosto) num card branco, etiqueta "Presente de Natal garantido" quando o
aparelho aparece, selo da campanha no rodapé e tela final com logo + "Aproveite as nossas ofertas e garanta o seu
presente de Natal!". Sem música, 4 efeitos discretos.

    python3 prep_clip.py          # corta/acelera e melhora o vídeo → assets/clip/
    node render.js --events && python3 gen_sfx.py
    ffmpeg -y -i sfx.wav -af loudnorm=I=-18:TP=-1.5:LRA=11 -ar 48000 audio.wav
    node render.js story-iphone15-cliente.mp4

## Versão elegante (`elegante.html`)
Fundo vinho com luzes desfocadas (bokeh), detalhes dourados, selo "Onde tem celebração tem Claro" no topo como nas artes
da campanha, textos em letra cursiva escrita à mão ("Ofertas de Natal", "Presente garantido!", "Presente de Natal").

    PAGE=elegante.html node render.js --events && python3 gen_sfx.py
    ffmpeg -y -i sfx.wav -af loudnorm=I=-18:TP=-1.5:LRA=11 -ar 48000 audio.wav
    PAGE=elegante.html node render.js story-iphone15-cliente-elegante.mp4
