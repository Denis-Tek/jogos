# 🎱 Bingo Brasil — Sorteador & Cartelas (75 / 90 Bolas)

[![▶ Jogar Agora](https://img.shields.io/badge/%E2%96%B6%20Jogar%20Agora-2563eb?style=for-the-badge)](https://denis-tek.github.io/jogos/bingo/)
[![⬅ Voltar ao Menu](https://img.shields.io/badge/%E2%AC%85%20Voltar%20ao%20Menu-475569?style=for-the-badge)](https://denis-tek.github.io/jogos/)

Aplicação completa de **Bingo** em arquivo único (`index.html`), 100% offline e responsiva, dividida em dois módulos independentes no mesmo app: **Sorteador (Globo & Painel de Conferência)** e **Gerador Oficial de Cartelas com Marcação Tátil**. Ideal para projetar o sorteador na TV/tablet enquanto cada jogador acompanha sua cartela no próprio celular.

![Preview do Bingo Brasil](./imagem.png)

---

## ✨ Recursos e Mecânicas

### 🎱 Modo Sorteador (Globo & Painel)
* **Duas Modalidades Oficiais:**
  * **75 Bolas (Clássico B-I-N-G-O):** Painel organizado por faixas coloridas (`B: 1–15`, `I: 16–30`, `N: 31–45`, `G: 46–60`, `O: 61–75`).
  * **90 Bolas (Tradicional / Quermesse):** Painel completo de 1 a 90 colorido por dezena.
* **Globo Animado em SVG:** Esfera interativa com bolinhas girando, ejeção em destaque da bola sorteada e efeito sonoro de chacoalhar sintetizado em tempo real.
* **Sorteio Manual & Automático:** Disparo instantâneo pelo botão ou tecla `Espaço`, além do modo **Auto** com intervalos configuráveis (`3s`, `5s`, `8s` ou `12s`), barra regressiva visual e pausa/retomada.
* **Histórico & Conferência:** Faixa com as últimas 6 bolas sorteadas, contador de progresso e modal com a **ordem completa do sorteio** (`#1`, `#2`, `#3`...).
* **Proteção & Persistência:** Confirmação antes de zerar o globo ou trocar de modalidade, com salvamento automático no `localStorage` para não perder a rodada caso a página seja recarregada.

### 🎙️ Locução em Português (Web Speech API)
Configurável a qualquer momento no menu **⚙️ Configurações**, com ajuste de velocidade (**Calma**, **Normal** e **Rápida**) e botão **🔊 Repetir**:
* **🔇 Silenciosa:** Apenas efeitos sonoros do globo e da bola.
* **🗣️ Direta:** Anúncio objetivo (ex.: *"Bê, 12"* ou *"Número 42"*).
* **🎙️ Tradicional:** Narração acompanhada de um dicionário completo de **90 apelidos clássicos brasileiros** (ex.: *"22 — Dois patinhos na lagoa"*, *"33 — Idade de Cristo"*, *"90 — A vovozinha!"*).
* **🔢 Soletrada:** Anuncia o número e soletra os algarismos (ex.: *"Bê, 24. Dois e quatro!"*).

### 🎟️ Modo Cartela (Gerador & Marcação)
* **Gerador Oficial Válido:**
  * **75 Bolas (5×5):** Respeita as faixas das colunas B-I-N-G-O com espaço central livre (`★`).
  * **90 Bolas (3×9):** Distribui exatamente 15 números (5 por linha, 1 a 3 por coluna ordenados crescentemente).
* **Múltiplas Cartelas:** Jogue com **1, 2 ou 4 cartelas simultâneas** (com código identificador único e abas rápidas no celular).
* **Marcação Tátil & Detecção de Vitória:** Carimbo circular translúcido que preserva a leitura do número, verificação automática do objetivo da rodada (**Linha/Coluna/Diagonal**, **Quatro Cantos**, **Em X** ou **Cartela Cheia** no 75; **1 Linha**, **2 Linhas** ou **Cartela Cheia** no 90) com celebração em confetes e fanfarra.
* **Pronto para Impressão:** Folha de estilo `@media print` dedicada para imprimir as cartelas limpas em papel A4.

---

## 🎮 Controles e Atalhos

| Ação | Como Usar |
| :--- | :--- |
| **Sortear próxima bola** | Botão **Sortear Bola**, clique no **Globo** ou tecla `Espaço` |
| **Marcar / Desmarcar número** | Toque ou clique diretamente sobre o número na cartela |
| **Fechar janelas / modais** | Tecla `Esc` ou clique fora da janela |
| **Alternar Tema / Som** | Botões `🌓` e `🔊` no cabeçalho superior |

---

## 🛠️ Tecnologias Utilizadas

* **HTML5 & SVG Nativo:** Globo interativo vetorial, estrutura semântica acessível (`ARIA`) e canvas dedicado para animação de confetes.
* **CSS3 (Custom Properties, Grid, Flexbox & `@media print`):** Interface responsiva com temas **Escuro** e **Claro** persistentes e layout otimizado para impressão em A4.
* **JavaScript (ES6+):** Geradores oficiais de cartelas (75 e 90 bolas), avaliador de padrões vencedores, máquina de estados do sorteio automático e persistência via `localStorage`.
* **Web Speech API & Web Audio API:** Locução nativa em `pt-BR` com 4 perfis de narração e síntese sonora procedural (chacoalhar do globo, ejeção da bola, carimbo tátil e fanfarra de vitória), sem arquivos de áudio externos.

---

## 📂 Estrutura da Pasta

```text
bingo/
├── index.html      # Aplicação completa (HTML, CSS e JavaScript integrados)
├── imagem.png      # Captura de tela utilizada na visualização do projeto
├── thumb.svg       # Miniatura vetorial exibida no launcher principal
└── README.md       # Documentação do jogo
```

---

## 🚀 Como Executar Localmente

1. Clone o repositório principal:
```bash
git clone https://github.com/Denis-Tek/jogos.git
```
2. Acesse a pasta `bingo/` e abra o arquivo `index.html` diretamente em qualquer navegador moderno (ou inicie um servidor local na raiz com `python -m http.server 8000` e acesse `http://localhost:8000/bingo/`).

---

Desenvolvido por **[Denis-Tek](https://github.com/Denis-Tek)**.