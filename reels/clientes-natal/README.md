# Clientes aproveitando as ofertas de Natal — 2 opções (1080×1920)

15 fotos de clientes tratadas (`python3 enhance_photos.py`: originais → `assets/fotos/`), tema de Natal (vermelho, bolinhas, neve).
Ambas fecham com "Aproveite as nossas ofertas e garanta o seu presente de Natal!".

- `clientes-natal-opcao-1-varal.mp4` (~22 s) — "O Natal já chegou nas nossas lojas!": varal de fotos com pisca-pisca; polaroids presas com pregadores, balançando, deslizando de lado.
- `clientes-natal-opcao-2-presentes.mp4` (~29 s) — "Olha quem já garantiu o presente de Natal!": fotos em moldura dourada, algumas reveladas por papel de presente abrindo, contador "Presente entregue nº X".

## Versões clean premium (fonte Playfair Display, OFL — `assets/fonts/`)
- `clientes-natal-opcao-3-cartao.mp4` (~28 s) — "Cartão de Natal": fundo creme, moldura dourada fina, enfeites dourados delicados, foto em passe-partout branco com legenda em itálico.
- `clientes-natal-opcao-4-luxo.mp4` (~30 s) — vinho e dourado: fotos dentro de um arco com contorno dourado, brilhos dourados flutuando, contador "01/15 Presentes entregues" e mosaico final com todos os clientes.

## Versão "Onde tem celebração tem Claro" (menos infantil, mesma estética vermelha)
Gancho "O Natal já chegou nas nossas lojas, veja quem já está aproveitando" + selo da campanha; selo fixo no rodapé; sem emojis/legendas/papel de presente.
- `clientes-natal-celebracao-uma.mp4` (~29 s) — uma foto por vez, grande, com moldura branca.
- `clientes-natal-celebracao-colagem.mp4` (~21 s) — colagens com 1 foto grande + 2 menores por tela.
Render: `PAGE="opcao-5-celebracao.html?mode=uma|colagem" ...`
Outros layouts (mesmo gancho, rodapé e final): `mode=grade` (2×2 por tela), `mode=leque` (3 fotos em leque),
`mode=parede` (parede que vai se enchendo com os 15 clientes), `mode=carrossel` (sem colagem: carrossel deslizando, foto central em destaque).
