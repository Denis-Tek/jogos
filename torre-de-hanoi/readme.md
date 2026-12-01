# 🗼 Torre de Hanói 3D

[![GitHub Pages](https://img.shields.io/badge/▶%20Jogar%20Agora-GitHub%20Pages-2563eb?style=for-the-badge&logo=github)](https://denis-tek.github.io/jogos/torre-de-hanoi/)
[![Voltar ao Menu](https://img.shields.io/badge/⬅%20Voltar%20ao%20Menu-Coleção%20de%20Jogos-475569?style=for-the-badge)](https://denis-tek.github.io/jogos/)

Recriação interativa em **3D em perspectiva** do clássico quebra-cabeça matemático **Torre de Hanói** (criado por Édouard Lucas em 1883), desenvolvida em **HTML5, CSS3 e JavaScript puro** em um único arquivo (`index.html`), com renderização volumétrica em Canvas High-DPI, física de voo parabólico e síntese sonora procedural.

🔗 **Jogar online:** [https://denis-tek.github.io/jogos/torre-de-hanoi/](https://denis-tek.github.io/jogos/torre-de-hanoi/)

---

## 🖼️ Preview

![Preview da Torre de Hanói 3D](./imagem.png)

---

## ✨ Principais Recursos

* **Motor 3D Volumétrico em Canvas High-DPI:**
  * Base retangular chanfrada com iluminação direcional, sombras projetadas e hastes identificadas (`A`, `B`, `C`).
  * Renderização em duas passagens (*back/front sandwich*) para que os pinos cilíndricos atravessem realisticamente o furo central de cada disco.
  * Câmera orbital interativa (arraste o fundo ou use os botões `↺` / `⌖` / `↻` e as setas `←` / `→` para girar o ângulo de visão).
* **Duplo Tema Visual Instantâneo:**
  * **🪵 Madeira Nobre (Clássico):** Acabamento artesanal com veios de madeira, pinos torneados e discos laqueados vibrantes.
  * **🌌 Cristal Neon (Escuro):** Tabuleiro futurista em ardósia com grade luminosa ciano e discos translúcidos de alto contraste.
* **Níveis de Desafio (`3` a `8` Discos):**
  * Seletor de dificuldade progressiva com cálculo automático do número mínimo ideal de movimentos ($2^n - 1$, variando de `7` até `255` jogadas).
  * Recordes pessoais (menor número de movimentos e melhor tempo) salvos individualmente por quantidade de discos no `localStorage`.
* **Solucionador Ótimo Universal & Assistentes:**
  * **💡 Dica:** Calcula a próxima jogada ótima a partir de **qualquer** configuração válida do tabuleiro (mesmo após movimentos manuais fora da sequência) e destaca a haste de origem e destino.
  * **▶ Resolver (Auto-Solver):** Executa a resolução completa passo a passo com controle de **Pausar / Continuar**.
  * **↩ Desfazer:** Histórico completo para reverter movimentos.
* **Áudio Procedural (Web Audio API):** Síntese sonora em tempo real sem arquivos externos, ajustando a frequência grave/aguda do impacto proporcionalmente à massa e ao diâmetro de cada disco.

---

## 🎮 Regras & Controles

### Objetivo e Regras
1. Transfira toda a pilha de discos da **Haste A (Início)** para a **Haste C (Meta)**, utilizando a **Haste B** como auxiliar.
2. Mova apenas **um disco por vez** (sempre o disco livre no topo de uma haste).
3. Um disco maior **nunca** pode ser empilhado sobre um disco menor.

### Controles (Toque, Mouse e Teclado)
| Ação | Toque / Mouse | Teclado |
| :--- | :--- | :--- |
| **Selecionar / Mover Disco** | Toque/clique na haste (ou arraste de uma haste para outra) ou use os botões inferiores `Haste A / B / C` | `1`, `2`, `3` ou `A`, `B`, `C` |
| **Orbitar Câmera 3D** | Clique e arraste na área vazia do palco ou use `↺` / `⌖` / `↻` | `←` / `→` |
| **Desfazer Jogada** | Botão `↩ Desfazer` | `Z` |
| **Pedir Dica Ótima** | Botão `💡 Dica` | `H` |
| **Reiniciar Partida** | Botão `🔄` | `R` |

---

## 📁 Estrutura do Projeto

```text
torre-de-hanoi/
├── index.html   # Aplicação completa autocontida (HTML5 + CSS3 + JS + Canvas 3D + Web Audio)
├── imagem.png   # Captura de tela do jogo em execução
├── thumb.svg    # Miniatura vetorial para o launcher principal
└── README.md    # Documentação do projeto
```

---

## 🛠️ Tecnologias Utilizadas

* **HTML5 Canvas 2D High-DPI:** Projeção 3D em perspectiva (`Yaw` e `Pitch`), gradientes especulares, pré-visualização fantasma e animações físicas interpoladas a 60 FPS.
* **CSS3 Moderno:** Layout responsivo *zero-scroll* (`100dvh`), variáveis dinâmicas (*Custom Properties*) para alternância de temas e controles ergonômicos para mobile.
* **JavaScript (ES6+):** Algoritmo recursivo de planejamento ótimo a partir de estados arbitrários, histórico de estados e persistência local via `localStorage`.
* **Web Audio API:** Sintetizador procedural para levantamento, impacto proporcional ao tamanho do disco, alerta de jogada inválida e acorde de vitória.

---

## 🚀 Como Executar Localmente

1. Clone o repositório principal:
```bash
git clone https://github.com/Denis-Tek/jogos.git
```
2. Acesse a pasta `torre-de-hanoi/` e abra o arquivo `index.html` diretamente em qualquer navegador moderno (não requer servidor ou etapa de compilação).

---

Desenvolvido por **[Denis-Tek](https://github.com/Denis-Tek)**.