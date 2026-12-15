# 👾 Space Invaders

[![Jogar Agora](https://img.shields.io/badge/▶_Jogar_Agora-GitHub_Pages-2563eb?style=for-the-badge&logo=github)](https://denis-tek.github.io/jogos/space-invaders/)
[![Voltar ao Menu](https://img.shields.io/badge/⬅_Voltar_ao_Menu-Catálogo-1e293b?style=for-the-badge)](https://denis-tek.github.io/jogos/)

Uma recriação fiel e moderna do clássico arcade de 1978 **Space Invaders**, desenvolvida em **HTML5, CSS3 e JavaScript puro** em um único arquivo (`index.html`), combinando sprites pixelados autênticos, dupla identidade visual (**Neon Arcade** e **Clássico Retrô 1978**), barreiras destrutíveis pixel a pixel, ondas infinitas e trilha sonora dinâmica sintetizada em tempo real.

---

## 🖼️ Preview

![Preview do Space Invaders](./imagem.png)

---

## ✨ Principais Recursos

- **Duplo Tema Visual Instantâneo:**
  - **🌌 Neon Arcade:** Campo estelar em paralaxe, brilho neon vetorial, explosões com partículas dinâmicas e tremor de câmera em impactos.
  - **📺 Clássico Retrô 1978:** Paleta monocromática/faixas de celofane fiéis ao fliperama original da Taito e efeito sutil de *scanlines* CRT.
- **Frota Invasora Clássica (`5×11` = 55 Alienígenas):**
  - **Lula (Fileira Superior):** `30 pontos` por abate.
  - **Caranguejo (Fileiras Intermediárias):** `20 pontos` por abate.
  - **Polvo (Fileiras Inferiores):** `10 pontos` por abate.
  - **OVNI Nave-Mãe Bônus:** Cruza periodicamente o topo da tela rendendo de `50` a `300 pontos` extras.
- **Aceleração Dinâmica & Marcha Sonora:** Conforme você elimina os invasores, a frota acelera progressivamente e o loop de 4 notas graves acompanha o ritmo crescente da invasão.
- **4 Barreiras Defensivas Destrutíveis (*Bunkers*):** Escudos compostos por matrizes de pixels individuais que sofrem erosão realista tanto pelos disparos inimigos quanto pelos tiros do próprio jogador ou contato direto da tropa.
- **Cápsulas de Power-Up Táticos:**
  - **`T` (Tiro Duplo):** Dispara dois feixes laser simultâneos por 10 segundos.
  - **`S` (Escudo de Energia):** Absorve um impacto direto sem perder vida.
  - **`R` (Tiro Rápido):** Aumenta a cadência e a velocidade dos projéteis por 10 segundos.
  - **`+` (Reparo de Barreiras):** Restaura parcialmente os pixels danificados dos bunkers.
- **3 Níveis de Dificuldade & Recorde Persistente:** Modos **Fácil**, **Normal** e **Difícil** com salvamento automático da maior pontuação no `localStorage` (`space_invaders_highscore`).
- **Áudio 100% Procedural (Web Audio API):** Marcha de 4 notas, disparos laser, pulso do OVNI, explosões com ruído branco filtrado e fanfarra de conclusão de onda sem nenhum arquivo externo.

---

## 🎮 Controles & Como Jogar

O objetivo é eliminar toda a frota alienígena antes que os invasores alcancem a linha do seu canhão laser na base da tela:

| Ação | Desktop (Teclado / Mouse) | Mobile (Toque) |
| :--- | :--- | :--- |
| **Mover Canhão** | `Setas ◀ / ▶` ou `A / D` | Botões **◀ ESQUERDA / DIREITA ▶** ou arraste o dedo no palco |
| **Disparar Laser** | `Espaço`, `Seta ▲`, `W` ou `Z` | Botão **🔥 DISPARAR** ou toque contínuo no palco |
| **Pausar / Retomar** | Tecla `P` ou botão **⏸️** | Toque no botão **⏸️** no cabeçalho |
| **Alternar Tema** | Botão **🌌 Neon / 📺 1978** | Toque no botão de tema no cabeçalho |

---

## 📁 Estrutura do Projeto

```text
space-invaders/
├── index.html      # Aplicação completa autocontida (HTML5 + CSS3 + JS + Canvas 2D + Web Audio)
├── thumb.svg       # Miniatura vetorial para o launcher principal do repositório
├── imagem.png      # Captura de tela do jogo em execução
└── README.md       # Documentação do projeto
```

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Canvas 2D High-DPI:** Renderização nítida em coordenadas lógicas fixas (`600×760`) com adaptação responsiva (`100dvh`, zero rolagem) e matrizes binárias de pixel art.
- **CSS3 Moderno:** Variáveis dinâmicas (*Custom Properties*) para alternância instantânea de temas e layout flexível para desktop e dispositivos móveis.
- **JavaScript (ES6+):** Loop de simulação com *delta time* limitado, detecção de colisão pixel a pixel nos bunkers e persistência local de recordes.
- **Web Audio API:** Sintetizador de ondas (`sawtooth`, `square`, `triangle`, `sine`) e gerador de ruído filtrado em tempo real.

---

Desenvolvido por **[Denis-Tek](https://github.com/Denis-Tek)**.