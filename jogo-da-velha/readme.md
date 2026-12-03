# ⭕❌ Jogo da Velha 2D & 3D

[![Jogar Agora](https://img.shields.io/badge/▶_Jogar_Agora-GitHub_Pages-2563eb?style=for-the-badge&logo=github)](https://denis-tek.github.io/jogos/jogo-da-velha/)
[![Voltar ao Menu](https://img.shields.io/badge/⬅_Voltar_ao_Menu-Catálogo-1e293b?style=for-the-badge)](https://denis-tek.github.io/jogos/)

Uma versão moderna, tátil e expansível do clássico **Jogo da Velha** (*Tic-Tac-Toe*), desenvolvida em **HTML5, CSS3 e JavaScript puro** em um único arquivo (`index.html`), reunindo em um só jogo o tabuleiro **Clássico 2D (`3×3`)**, a variante estratégica **Infinito 2D (3 Peças)** e o desafiador **Cubo 3D (`3×3×3`)** com 27 casas e 49 linhas vencedoras.

---

## 🖼️ Preview

![Preview do Jogo da Velha 2D & 3D](./imagem.png)

---

## ✨ Principais Recursos

- **3 Modos de Tabuleiro e Regra em 1 Só Jogo:**
  - **Clássico 2D (`3×3` — Padrão):** Grade tradicional em cerquilha (`#`) com pontas arredondadas, símbolos vetoriais animados (`✕` e `◯`) e traço luminoso destacando a trinca vencedora.
  - **Infinito 2D (3 Peças):** Cada jogador mantém no máximo **3 peças ativas** no tabuleiro. Ao jogar a 4ª peça, a mais antiga daquele jogador (sinalizada com borda tracejada pulsante) desaparece — eliminando empates e exigindo planejamento dinâmico.
  - **Cubo 3D (`3×3×3` — 27 Casas):** Três planos empilhados (**Topo**, **Meio** e **Base**) somando **49 linhas vencedoras** possíveis (24 planas, 9 colunas verticais diretas, 12 diagonais de plano e 4 diagonais espaciais principais cruzando o centro absoluto `Meio B2`).
- **Visão Dual no Modo 3D (Perspectiva 3D & Camadas 2D):**
  - **🧊 Perspectiva 3D:** Projeção isométrica em SVG vetorial interativo com rotação horizontal livre (por arraste ou botões `-30°`, `🎯` e `+30°`), toque direto nas 27 casas e feixe luminoso atravessando os andares na vitória.
  - **📑 Camadas 2D:** Alternância instantânea para visualização simultânea dos três tabuleiros planos sincronizados em tempo real.
- **Modos de Adversário & Inteligência Artificial:**
  - **1P vs IA (3 Níveis):** *Fácil*, *Médio* e *Imbatível* (algoritmo **Minimax com poda Alfa-Beta** no Clássico 2D, Minimax com avaliação heurística no Infinito 2D e análise posicional das 49 linhas + detecção de garfos no Cubo 3D).
  - **2 Jogadores (Local):** Disputa presencial no mesmo dispositivo.
- **Guia Ilustrado, Temas & Áudio Procedural:**
  - Modal interativo **Regras & 49 Linhas (3D)** com diagrama vetorial da geometria do cubo.
  - Alternância entre **Tema Escuro** (`☀️`) e **Tema Claro** (`🌙`) em layout responsivo *zero-scroll* (`100dvh`).
  - Efeitos sonoros sintetizados em tempo real via **Web Audio API** (com botão de mudo) e placares salvos independentemente por modo no `localStorage`.

---

## 🎮 Como Jogar

1. **Escolha o Tabuleiro / Regra:** Selecione no topo entre **Clássico 2D (3×3)**, **Infinito 2D (3 Peças)** ou **Cubo 3D (3×3×3)**.
2. **Defina o Adversário e a Dificuldade:** Jogue contra a **IA** (*Fácil*, *Médio* ou *Imbatível*) ou contra outro jogador (**2 Jogadores**).
3. **Alinhe 3 Símbolos Iguais:**
   - **Nos modos 2D:** Toque ou clique em qualquer casa vazia da grade `#` para marcar seu símbolo.
   - **No Cubo 3D:** Na **Perspectiva 3D**, arraste horizontalmente para girar o cubo e toque na casa desejada (ou alterne para **Camadas 2D** para jogar diretamente nas grades planas).

---

## 📁 Estrutura do Projeto

```text
jogo-da-velha/
├── index.html      # Aplicação completa autocontida (HTML5 + CSS3 + JS + SVG + Web Audio)
├── thumb.svg       # Miniatura vetorial para o launcher principal do repositório
├── imagem.png      # Captura de tela do jogo em execução
└── README.md       # Documentação do projeto
```

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico & SVG Vetorial:** Grades clássicas em cerquilha (`#`), símbolos animados `✕` e `◯`, traços de vitória e projeção isométrica 3D interativa em SVG sem dependência de sprites externos.
- **CSS3 Moderno:** Variáveis dinâmicas (`Custom Properties`) para temas Escuro/Claro, `CSS Grid`, `Flexbox`, animações `keyframes` e layout responsivo *zero-scroll* (`100dvh`).
- **JavaScript (ES6+):** Motor de regras para 8 linhas (2D) e 49 linhas (3D), algoritmo **Minimax com poda Alfa-Beta**, heurística espacial 3D, *hit-testing* vetorial e persistência local via `localStorage`.
- **Web Audio API:** Síntese sonora procedural em tempo real para jogadas (com variação de altura por plano no 3D), alertas, expiração de peças e fanfarras de vitória.

---

## 🚀 Como Executar Localmente

1. Clone este repositório:
   ```bash
   git clone https://github.com/Denis-Tek/jogos.git
   ```
2. Acesse a pasta `jogo-da-velha/` e abra o arquivo `index.html` diretamente em qualquer navegador moderno (Chrome, Edge, Safari, Firefox), ou inicie um servidor local simples na raiz (`python -m http.server 8000`) e acesse `http://localhost:8000/jogo-da-velha/`.

---

Desenvolvido por **[Denis-Tek](https://github.com/Denis-Tek)**.