# Guia de Presentes de Natal (feed) + contagem regressiva (story)

Estética elegante "Onde tem celebração tem Claro": fundo vinho com bokeh dourado, letra cursiva (Great Vibes, OFL),
detalhes dourados, logo branco.

- **Carrossel 1080×1350** (`carrossel.html`, `node shot.js` → `guia-presentes-01..06.png`): capa, iPhone 15, Galaxy A17
  128GB, Moto G67, Galaxy A07 5G e slide final ("Seu usado vale mais na troca" + "Venha até uma de nossas lojas e
  garanta o seu Presente de Natal").
- **Story 1080×1920, 8 s** (`contagem.html`): "Faltam 13 dias para o Natal" (número rolando de 20 a 13).
- **Story 14/12** (`contagem-11.html` → `story-contagem-natal-11.mp4`): "Faltam 11 dias para o Natal" (20 → 11).
- **Story 15/12** (`contagem-10.html` → `story-contagem-natal-10.mp4`): "Faltam 10 dias para o Natal" (20 → 10).

      PAGE=contagem.html node render.js --events && python3 gen_sfx.py
      ffmpeg -y -i sfx.wav -af loudnorm=I=-18:TP=-1.5:LRA=11 -ar 48000 audio.wav
      PAGE=contagem.html node render.js story-contagem-natal.mp4

Valores (12x sem juros = total ÷ 12):
| Aparelho | À vista | 12x | Plano |
|---|---|---|---|
| iPhone 15 | R$ 1.949 (arte R$ 1.449 + R$ 500) | R$ 162,42 | Claro Multi |
| Galaxy A17 128GB | R$ 1.399 (R$ 1.299 + R$ 100) | R$ 116,58 | Claro controle 20GB |
| Moto G67 | R$ 999 | R$ 83,25 | Claro Multi 200GB |
| Galaxy A07 5G | R$ 699 | R$ 58,25 | Claro Multi 50GB |

Fotos: iPhone 15 (rosa) do site da Apple e Galaxy A17 (cinza) do site da Samsung Brasil, recortadas; A07 e G67
recortados das artes da campanha.
- **Story parcelamento** (`parcelamento.html` → `story-parcelamento.mp4`, 9,5 s): "Mais conexão, mais facilidade: você escolhe como pagar o seu novo smartphone" — boleto até 25x e cartão de crédito até 12x sem juros.
- **Story 17/12** (`contagem-08.html` → `story-bom-dia-contagem-08.mp4`, 8,6 s): "Bom dia!" + "Faltam 8 dias para o Natal" (20 → 8).
- **Story 21/12** (`contagem-04.html` → `story-bom-dia-contagem-04.mp4`): "Bom dia!" + "Faltam 4 dias para o Natal" (20 → 4).
- **Story 22/12** (`contagem-03.html` → `story-bom-dia-contagem-03.mp4`): "Bom dia!" + "Faltam 3 dias para o Natal" (20 → 3).
- **Story 23/12** (`contagem-02.html` → `story-bom-dia-contagem-02.mp4`): "Bom dia!" + "Faltam 2 dias para o Natal" (20 → 2).
- **Story 24/12 — véspera** (`contagem-01.html` → `story-bom-dia-vespera-natal.mp4`): "Bom dia!" + "Falta 1 dia para o Natal" + selo "É AMANHÃ!" + "Ainda dá tempo de garantir o seu Presente!".
- Véspera, opção B (`contagem-01-b.html` → `story-bom-dia-vespera-natal-b.mp4`): a contagem para no 1 e vira "O NATAL É AMANHÃ!" + "Feliz véspera!".
- Véspera, opção C (`contagem-01-c.html` → `story-bom-dia-vespera-natal-c.mp4`): "24 · 12" + "Feliz véspera de Natal" + selo "AMANHÃ É NATAL".
- Véspera, novas opções (`vespera.html?mode=calendario|etiqueta|relogio` → `story-vespera-<modo>.mp4`): calendário que vira do 23 para o 24, etiqueta de presente "Abrir em: amanhã!" e relógio chegando à meia-noite.
- Véspera, árvore de presentes (`arvore.html` → `story-vespera-arvore.mp4`, 10 s): celulares voam com rastro dourado, empilham-se sobre caixas de presente formando uma árvore, estrela no topo + "Feliz véspera de Natal!".
- Véspera, mais opções (`vespera2.html?mode=presente|pedestais|globo` → `story-vespera-<modo>.mp4`, 9 s): presente que se abre com o iPhone 15; cometa dourado iluminando 3 aparelhos em pedestais; globo de neve com o Galaxy A57.
- Véspera, lojas abertas (`vespera-lojas.html` → `story-vespera-lojas-abertas.mp4`, 10 s): "Bom dia!" + "Hoje é véspera de Natal" + placa "ABERTO — Nossas lojas estão abertas hoje" + cidades + "Ainda dá tempo de garantir o seu Presente de Natal!".
- Véspera, lojas abertas — outros layouts (`vespera-lojas2.html?mode=cartao|telas|notificacoes` → `story-vespera-lojas-<modo>.mp4`).
