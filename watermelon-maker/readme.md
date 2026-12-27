# 🍉 Watermelon Maker

[![Jogar Agora](https://img.shields.io/badge/▶%20Jogar%20Agora-Online-16a34a?style=for-the-badge)](https://denis-tek.github.io/jogos/watermelon-maker/)
[![Repositório](https://img.shields.io/badge/🎮%20Catálogo-Denis--Tek%2Fjogos-2563eb?style=for-the-badge)](https://github.com/Denis-Tek/jogos)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)

Um jogo casual de quebra-cabeça baseado em física 2D (no estilo *Suika Game*), desenvolvido em **arquivo único (`index.html`)** com HTML5 Canvas High-DPI, CSS3 e JavaScript puro — sem frameworks ou dependências externas.

Solte frutas no recipiente, combine pares idênticos para evoluí-las e acumule a maior pontuação possível até formar a grande **Melancia**!

---

## 📸 Preview

![Preview do Watermelon Maker](./imagem.png)

---

## ✨ Funcionalidades

* **Motor de Física 2D Próprio:** Simulação estável de corpos circulares com **8 sub-passos por frame**, gravidade suave, restituição calibrada, atrito de rolamento e rotação visual proporcional à velocidade.
* **Ilustrações Procedurais em Canvas High-DPI:** Todas as 11 frutas são desenhadas dinamicamente com gradientes 3D, reflexos, texturas únicas (sementes, listras, coroa, cabinhos) e expressões faciais que acompanham a rotação.
* **Sistema de Combos & Bônus Especial:** Fusões em cadeia realizadas dentro de **1,2 segundo** multiplicam a pontuação. Combinar duas **Melancias** concede **+500 pontos** (multiplicáveis pelo combo), chuva de confetes e libera espaço no recipiente.
* **Linha de Perigo com Contagem Regressiva:** Alerta visual e sonoro quando alguma fruta empilhada ultrapassa o limite superior por **2,5 segundos**.
* **Layout Zero-Scroll (`100dvh`) & Duplo Tema:** Interface totalmente responsiva que se adapta a celulares e desktops sem barra de rolagem, com alternância entre os temas **Pomar** (claro) e **Noturno** (escuro).
* **Áudio Procedural (Web Audio API):** Efeitos sonoros sintetizados em tempo real para queda, impacto proporcional à velocidade, fusões em escala pentatônica ascendente, alerta de perigo, fanfarra da Melancia e fim de jogo.
* **Persistência Local:** Recorde (`watermelon_high_score`), tema visual e preferência de som salvos automaticamente no `localStorage`.

---

## 🍒 Cadeia de Evolução (11 Frutas)

| Nível | Fruta | Pontuação Base |
| :---: | :--- | :---: |
| 1 | Cereja | +1 |
| 2 | Morango | +3 |
| 3 | Uva | +6 |
| 4 | Tangerina | +10 |
| 5 | Laranja | +15 |
| 6 | Maçã | +21 |
| 7 | Pera | +28 |
| 8 | Pêssego | +36 |
| 9 | Abacaxi | +45 |
| 10 | Melão | +55 |
| 11 | **Melancia** | **+100** *(2 Melancias = +500)* |

---

## 🎮 Controles

| Dispositivo | Ação | Comando |
| :--- | :--- | :--- |
| **Mouse** | Mirar / Soltar fruta | Mover cursor / Clique esquerdo |
| **Celular / Touch** | Mirar / Soltar fruta | Tocar e arrastar / Soltar o dedo |
| **Teclado** | Mover mira | `←` `→` ou `A` `D` |
| **Teclado** | Soltar fruta | `Espaço`, `Enter` ou `↓` |
| **Teclado** | Reiniciar partida | `R` |
| **Teclado** | Alternar som | `M` |

---

## 🚀 Como Executar Localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/Denis-Tek/jogos.git
   ```
2. Acesse a pasta `watermelon-maker/` e abra o arquivo `index.html` diretamente no navegador (ou utilize um servidor estático local como `python -m http.server`).

---

## 📁 Estrutura do Projeto

```text
watermelon-maker/
├── index.html      # Aplicação completa (HTML5 + CSS3 + Física 2D + Canvas + Web Audio)
├── imagem.png      # Captura de tela do jogo em execução
├── thumb.svg       # Miniatura vetorial para o catálogo do portal
└── README.md       # Documentação do projeto
```

---

## 🛠️ Tecnologias Utilizadas

* **HTML5 Canvas (High-DPI):** Renderização vetorial e procedural em 60 FPS com ajuste dinâmico via `devicePixelRatio` e `ResizeObserver`.
* **CSS3 Moderno:** Custom Properties para temas claro/escuro, Flexbox, Grid e viewport travado em `100dvh`.
* **JavaScript (ES6+):** Engine de física 2D de corpos circulares, gerenciamento de partículas/combos e persistência em `localStorage`.
* **Web Audio API:** Síntese sonora procedural sem dependência de arquivos de áudio externos.

---

Desenvolvido por **[Denis-Tek](https://github.com/Denis-Tek)**.