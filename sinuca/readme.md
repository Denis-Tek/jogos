# 🎱 Sinuca Pro — Par ou Ímpar, Bola 8 & Sinuca 7 Bolas

[![Jogar Agora](https://img.shields.io/badge/▶%20Jogar%20Agora-GitHub%20Pages-22c55e?style=for-the-badge)](https://denis-tek.github.io/jogos/sinuca/)
[![Voltar ao Menu](https://img.shields.io/badge/⬅%20Voltar%20ao%20Menu-Coleção%20de%20Jogos-3b82f6?style=for-the-badge)](https://denis-tek.github.io/jogos/)

Simulador completo de **Sinuca e Bilhar 2D** desenvolvido em **HTML5 Canvas, CSS3 e JavaScript puro** em arquivo único (`index.html`), reunindo três modalidades clássicas — **Mata-Mata Par ou Ímpar (com Bola 15 decisiva)**, **Bola 8 (*8-Ball Pool*)** e **Sinuca Brasileira (7 Bolas)** — com física elástica *sub-stepped*, controle de efeito (*spin*), Inteligência Artificial em 3 níveis e áudio sintetizado em tempo real.

🔗 **Jogar Online:** [https://denis-tek.github.io/jogos/sinuca/](https://denis-tek.github.io/jogos/sinuca/)

---

## 🖼️ Preview

![Preview do Sinuca Pro](imagem.png)

---

## ✨ Principais Recursos

- **3 Modalidades Completas:**
  - **⚡ Mata-Mata Par ou Ímpar (15 Bolas • Bola 15 Decisiva):** Armada com a **Bola 15 no centro do triângulo** como bola decisiva final. Após o estouro (*break*), a primeira bola legal encaçapada define os grupos reais por paridade — **Ímpares (`1, 3, 5, 7, 9, 11, 13`)** contra **Pares (`2, 4, 6, 8, 10, 12, 14`)** — liberando a **Bola 15** após limpar todo o grupo.
  - **🎱 Bola 8 (*8-Ball Pool* Internacional):** Definição automática entre **Lisas (`1–7`)** e **Listradas (`9–15`)** após o *break*, validação do primeiro contato legal, *Bola na Mão* por falta e decisão na **Bola 8 preta**.
  - **🇧🇷 Sinuca Brasileira (7 Bolas • 1 a 7 Pontos):** Disputada com as 7 bolas coloridas (**Vermelha 1pt** até **Preta 7pts**), somando pontos por bola encaçapada, registrando sequências e aplicando penalidade de `+4 pts` + *Bola na Mão* em caso de falta.
- **Motor de Física 2D Sub-stepped (10 Sub-passos por Frame):** Colisões elásticas esfera-esfera sem atravessamento em tacadas fortes, atrito contínuo do feltro, tabelas chanfradas nas 6 caçapas e **Efeito na Bola Branca (*Spin / Inglês*)** para seguida, puxada e efeito lateral nas tabelas.
- **1 Jogador vs IA ou 2 Jogadores Local:** Inteligência Artificial em 3 níveis (**Fácil**, **Médio** e **Difícil**) que avalia ângulos de corte, desobstrução de trajetória até as 6 caçapas e posicionamento estratégico de *Bola na Mão*, além de modo **2 Jogadores** na mesma tela.
- **3 Temas Visuais & Adaptação Retrato/Paisagem:** Alternância instantânea entre **Verde Clássico**, **Azul Torneio** e **Neon Cyber**, com rotação automática da mesa em telas verticais estreitas (`100dvh`, zero rolagem).
- **Áudio Procedural & Estatísticas Persistentes:** Efeitos sonoros de tacada, colisão entre esferas, rebote na tabela, encaçapamento, falta e vitória sintetizados via **Web Audio API**, além de placar de vitórias, partidas e maior sequência salvos no `localStorage`.

---

## 🎮 Controles & Como Jogar

| Ação | Mouse / Teclado (Desktop) | Toque (Mobile / Tablet) |
| :--- | :--- | :--- |
| **Apontar Mira** | Clique/arraste na mesa ou setas `◀` / `▶` | Toque e arraste sobre a mesa |
| **Ajuste Fino** | Botões `◀` e `▶` ou teclas `←` / `→` | Botões `◀` e `▶` na barra inferior |
| **Dosar Força & Tacar** | Puxe a bola branca para trás, arraste a barra **FORÇA** ou pressione `Espaço` | Puxe a bola branca para trás, deslize a barra **FORÇA** ou toque em **TACAR** |
| **Aplicar Efeito (*Spin*)** | Clique/arraste na miniatura da bola branca (canto inferior esquerdo) | Toque/arraste na miniatura da bola branca |
| **Bola na Mão** | Arraste a bola branca até a posição desejada e solte para confirmar | Arraste a bola branca até a posição desejada e solte |

---

## 📁 Estrutura do Projeto

```text
sinuca/
├── index.html   # Aplicação completa autocontida (HTML5 + CSS3 + Canvas 2D + Física + Web Audio)
├── thumb.svg    # Miniatura vetorial exibida no menu principal
├── imagem.png   # Captura de tela do jogo em execução
└── README.md    # Documentação do projeto
```

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Canvas 2D High-DPI:** Renderização fluida a 60 FPS com sombreamento 3D das esferas, linha guia preditiva (*Ghost Ball* e ângulo de desvio), partículas de encaçapamento e projeção adaptativa retrato/paisagem.
- **CSS3 Moderno:** Layout responsivo *zero-scroll* (`100dvh`), variáveis dinâmicas (*Custom Properties*) e controles híbridos otimizados para toque (`touch-action: none`).
- **JavaScript (ES6+):** Solver de colisão elástica 2D com sub-passos, transferência de *spin*, arbitragem completa das 3 modalidades e avaliação geométrica da IA.
- **Web Audio API & Web Storage API:** Síntese sonora em tempo real sem arquivos externos e persistência automática de estatísticas no `localStorage`.

---

## 🚀 Como Executar Localmente

1. Clone o repositório principal:
   ```bash
   git clone https://github.com/Denis-Tek/jogos.git
   ```
2. Acesse a pasta `sinuca/` e abra o arquivo `index.html` diretamente no navegador (ou inicie um servidor local na raiz com `python -m http.server 8000` e acesse `http://localhost:8000/sinuca/`).

---

Desenvolvido por **[Denis-Tek](https://github.com/Denis-Tek)**.