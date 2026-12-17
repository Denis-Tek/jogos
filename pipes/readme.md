# 🔧 Pipes Puzzle — Lógica & Arcade

[![Jogar Agora](https://img.shields.io/badge/▶_Jogar_Agora-GitHub_Pages-2563eb?style=for-the-badge&logo=github)](https://denis-tek.github.io/jogos/pipes/)
[![Voltar ao Menu](https://img.shields.io/badge/⬅_Voltar_ao_Menu-Catálogo-1e293b?style=for-the-badge)](https://denis-tek.github.io/jogos/)

Um jogo de **Conexão de Tubulações (Pipes Puzzle)** completo, responsivo e autocontido desenvolvido em **HTML5, CSS3 e JavaScript puro** em um único arquivo (`index.html`), reunindo duas modalidades clássicas em uma mesma interface: o desafio lógico de rotação (**Plumber / NetWalk**) e a corrida contra o tempo (**Pipe Mania**).

---

## 🖼️ Preview

![Preview do Pipes Puzzle — Lógica & Arcade](./imagem.png)

---

## ✨ Principais Recursos

- **2 Modalidades Completas no Mesmo App:**
  - **🔄 Modo Lógica (*Plumber / NetWalk*):** Tabuleiro preenchido com segmentos embaralhados. Gire as peças em `90°` para conectar a válvula principal azul a todas as saídas sem deixar extremidades abertas na rede pressurizada.
  - **⏱️ Modo Arcade (*Pipe Mania*):** Instale as peças da fila sequencial antes que a água comece a fluir e alcance uma ponta aberta, atingindo a meta mínima de tubos conectados até o ralo final.
- **Gerador Procedural 100% Solucionável:** No Modo Lógica, cada fase é construída a partir de uma árvore geradora sem ciclos (*Growing Tree*), garantindo solução válida em **4 tamanhos de grade**:
  - **Fácil (`5×5`)**
  - **Médio (`7×7`)**
  - **Difícil (`9×9`)**
  - **Mestre (`11×11`)**
- **Mecânicas Avançadas no Modo Arcade:**
  - **Fila de Próximas Peças:** Visualização das 5 próximas tubulações (retos, cotovelos e cruzamentos).
  - **Substituição & Cruzamentos (`+`):** Permite substituir peças ainda secas e atravessar cruzamentos nos dois eixos (horizontal e vertical) para ganhar bônus duplo de pontuação.
  - **Fluxo Acelerado (`⚡ Acelerar`):** Avance a velocidade da água quando o caminho já estiver concluído para acumular pontos extras.
- **Assistentes & Feedback Visual:**
  - **💡 Dica Inteligente (Modo Lógica):** Alinha automaticamente uma peça incorreta conectada à rede ativa.
  - **Propagação em Tempo Real:** Animação contínua de fluxo de água via *Busca em Largura (BFS)*, indicadores de vazamento e partículas de respingo.
- **Áudio Procedural & Persistência:** Efeitos sonoros sintetizados via **Web Audio API** (clique metálico, encaixe de tubo, bônus de cruzamento, fanfarra de vitória e vazamento), alternância entre **Tema Escuro** e **Tema Claro**, layout *zero-scroll* (`100dvh`) e recordes salvos por modalidade e grade no `localStorage`.

---

## 🎮 Controles & Como Jogar

| Ação | Modo Lógica (`🔄`) | Modo Arcade (`⏱️`) |
| :--- | :--- | :--- |
| **Interagir com a Grade** | **Clique / Toque:** Gira o tubo em `90°` (horário) | **Clique / Toque:** Instala a próxima peça da fila |
| **Rotação Inversa** | **Clique Direito:** Gira o tubo em `90°` (anti-horário) | *Não aplicável (peças fixas na orientação)* |
| **Apoio / Aceleração** | Botão **💡 Dica** alinha uma peça fora do lugar | Botão **⚡ Acelerar** aumenta a vazão da água |

---

## 📁 Estrutura do Projeto

```text
pipes/
├── index.html      # Aplicação completa autocontida (HTML5 + CSS3 + JS + Canvas + Web Audio)
├── thumb.svg       # Miniatura vetorial para o launcher principal do repositório
├── imagem.png      # Captura de tela do jogo em execução
└── README.md       # Documentação do projeto
```

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Canvas 2D (High-DPI):** Renderização vetorial nítida das tubulações metálicas, flanges, válvulas giratórias, manômetros, animação de fluxo e partículas de água.
- **CSS3 Moderno:** Layout responsivo *zero-scroll* (`100dvh`), variáveis dinâmicas (*Custom Properties*) para alternância instantânea entre **Tema Escuro** e **Tema Claro**.
- **JavaScript (ES6+):** Representação por máscaras de bits (*bitmasks* de 4 direções), geração procedural por árvore geradora, propagação de fluido via **BFS** e persistência local via `localStorage`.
- **Web Audio API:** Síntese sonora em tempo real sem dependência de arquivos externos de áudio.

---

## 🚀 Como Executar Localmente

1. Clone este repositório:
   ```bash
   git clone https://github.com/Denis-Tek/jogos.git
   ```
2. Abra o arquivo `pipes/index.html` diretamente em qualquer navegador moderno (ou inicie um servidor HTTP simples na raiz `jogos/` com `python -m http.server 8000` e acesse `http://localhost:8000/pipes/`).

---

Desenvolvido por **[Denis-Tek](https://github.com/Denis-Tek)**.