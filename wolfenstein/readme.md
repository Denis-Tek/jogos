# 🏰 Castelo Wolfenstein 2.5D

[![Jogar Online](https://img.shields.io/badge/Jogar_Online-GitHub_Pages-10b981?style=for-the-badge&logo=github)](https://denis-tek.github.io/jogos/wolfenstein/)
[![Voltar ao Catálogo](https://img.shields.io/badge/←_Voltar-Catálogo_de_Jogos-3b82f6?style=for-the-badge)](https://denis-tek.github.io/jogos/)

Uma recriação em navegador inspirada no clássico **Wolfenstein 3D (1992)**, desenvolvida em **HTML5 Canvas 2D, CSS3 e JavaScript puro** em arquivo único (`index.html`). Explore a fortaleza em primeira pessoa com motor **Raycasting DDA 2.5D**, texturas procedurais, portas trancadas, passagens secretas, 4 armas clássicas e síntese sonora em tempo real via **Web Audio API**.

![Prévia do Castelo Wolfenstein 2.5D](./imagem.png)

---

## ✨ Funcionalidades

- **Motor Raycasting DDA 2.5D (60 FPS):** Projeção em primeira pessoa com correção de distorção *fisheye*, sombreamento direcional nas paredes, neblina de profundidade e ordenação de sprites via **Z-Buffer** por coluna vertical.
- **Texturas & Sprites Procedurais (`64×64`):** Toda a arte do jogo é gerada dinamicamente via código (sem imagens externas):
  - Paredes de pedra com argamassa/musgo, estandartes vermelhos com brasão dourado, painéis de madeira, aço azulado de bunker e paredes secretas com pistas visuais sutis.
  - Portas deslizantes (normal, dourada e prateada) e interruptor do elevador de saída.
  - Sprites pixel-art para inimigos, decorações (luminárias, barris, pilares) e itens coletáveis.
- **3 Fases Progressivas:**
  - **Fase 1: Masmorras** — Guardas, cães de guarda, sala secreta com MP40 e porta trancada pela Chave Dourada.
  - **Fase 2: Arsenal** — Corredores de madeira, soldados SS, Chaves Dourada e Prateada, além de passagem secreta com Chaingun.
  - **Fase 3: Bunker Final** — Aço blindado, múltiplos soldados SS e confronto contra o **Chefe Final (Armadura Mecânica)**.
- **4 Armas Clássicas:**
  - `1` **Faca de Combate** (munição infinita, ataque silencioso)
  - `2` **Pistola Luger** (precisão equilibrada)
  - `3` **MP40** (submetralhadora automática)
  - `4` **Chaingun** (metralhadora giratória de alta cadência)
- **HUD Clássico & Retrato Reativo:** Painel inferior azul no estilo original exibindo fase, pontos, vidas, saúde, munição, chaves coletadas, slots de armas e o rosto pixelado do protagonista reagindo ao movimento, ao dano e à coleta de tesouros/armas.
- **Minimapa Tático Alternável (`M`):** Exibe paredes, portas coloridas por tipo de chave, saída, inimigos vivos e direção do jogador.
- **Áudio Procedural (Web Audio API):** Efeitos sonoros sintetizados em tempo real para disparos, mordidas, portas deslizantes, descoberta de segredos, portas trancadas, coleta de itens, alerta/morte de inimigos e fanfarra de fase concluída.
- **Persistência Local (`localStorage`):** Salvamento automático do recorde de pontuação (`wolfenstein_high_score`).

---

## 🎮 Controles

### Desktop (Teclado & Mouse)
- **Mover / Strafe:** `W`, `A`, `S`, `D` ou `Setas`
- **Mirar:** `Setas ◀/▶` ou clique na tela para ativar o **Mouse Look** (`ESC` libera)
- **Atirar / Golpear:** Clique esquerdo, `Espaço` ou `Ctrl`
- **Abrir Portas / Paredes Secretas / Elevador:** `E` ou `Enter`
- **Trocar Arma:** Teclas `1`, `2`, `3`, `4` (ou clique no painel de arma do HUD)
- **Minimapa:** `M`
- **Pausa / Ajuda:** `P`

### Mobile / Tablet (Multi-Touch)
- **Joystick Analógico (Esquerda):** Movimentação e strafe
- **Área de Toque (Direita):** Deslize para girar a câmera
- **Botões de Ação:** `USAR` (portas/segredos), `ARMA` (alternar armamento) e `ATIRAR` (fogo contínuo)

---

## 📁 Estrutura do Projeto

```text
wolfenstein/
├── index.html      # Aplicação completa autocontida (HTML5 + CSS3 + JS + Raycasting + Web Audio)
├── thumb.svg       # Miniatura vetorial para o catálogo principal
├── imagem.png      # Captura de tela do jogo em execução
└── README.md       # Documentação do projeto
```

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Canvas 2D:** Renderização Raycasting DDA em tempo real com resolução interna retrô otimizada e `image-rendering: pixelated`.
- **CSS3 Moderno:** Layout responsivo *zero-scroll* (`100dvh`), variáveis dinâmicas (`Custom Properties`), HUD retrô em CSS Grid e interface *multi-touch* sem atraso (`touch-action: none`).
- **JavaScript (ES6+):** Física com deslizamento suave em paredes, IA de inimigos com linha de visão (*line-of-sight*), animação de portas e paredes empurráveis (*pushwalls*) e `ResizeObserver`.
- **Web Audio API & Web Storage API:** Síntese sonora procedural sem arquivos `.mp3`/`.wav` e persistência do recorde no `localStorage`.

---

## 🚀 Como Executar Localmente

1. Clone o repositório principal:
```bash
git clone https://github.com/Denis-Tek/jogos.git
```
2. Acesse a pasta `wolfenstein/` e abra o arquivo `index.html` diretamente no navegador (ou inicie um servidor local na raiz com `python -m http.server 8000` e acesse `http://localhost:8000/wolfenstein/`).

---

Desenvolvido por **[Denis-Tek](https://github.com/Denis-Tek)**.