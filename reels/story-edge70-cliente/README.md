# Story — Cliente com motorola edge 70 (Natal, elegante)

Story 1080×1920 (~21,5 s, sem música), mesmo visual do story do iPhone 15: fundo vinho com bokeh dourado, selo
"Onde tem celebração tem Claro", gancho "Mais um cliente *celebrando* o Natal com a gente — MOTOROLA EDGE 70",
unboxing (só as mãos) em card com borda dourada, "Presente garantido!" quando o aparelho aparece e final
"Venha até uma de nossas lojas e garanta o seu *Presente de Natal*".

    python3 prep_clip.py          # corta/acelera e melhora o vídeo → assets/clip/
    node render.js --events && python3 gen_sfx.py
    ffmpeg -y -i sfx.wav -af loudnorm=I=-18:TP=-1.5:LRA=11 -ar 48000 audio.wav
    node render.js story-edge70-cliente.mp4

**Atualização:** chamada trocada para "Tem coisa melhor que" + *celular novo?* + "OLHA ESSE MOTOROLA EDGE 70 ↓". As letras de destaque (chamada, "Presente garantido!" e "Presente de Natal") usam Playfair Display itálico dourado, em vez da cursiva, para diferenciar dos outros stories.
