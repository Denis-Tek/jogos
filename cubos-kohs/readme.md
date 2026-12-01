# 🧊 Cubos de Kohs 3D — Avaliação & Estimulação Visuoespacial

[![Jogar Agora](https://img.shields.io/badge/▶_Jogar_Agora-GitHub_Pages-2563eb?style=for-the-badge&logo=github)](https://denis-tek.github.io/jogos/cubos-kohs/)
[![Voltar ao Menu](https://img.shields.io/badge/⬅_Voltar_ao_Menu-Catálogo-1e293b?style=for-the-badge)](https://denis-tek.github.io/jogos/)

Uma implementação digital interativa, responsiva e autocontida do clássico **Teste Neuropsicológico dos Cubos de Kohs** (edição bicolor **Branco / Vermelho**) desenvolvida em **HTML5, CSS3 e JavaScript puro** em um único arquivo (`index.html`), projetada tanto para estimulação cognitiva e terapêutica quanto para treino de organização perceptual e rotação espacial.

---

## 🖼️ Preview

![Preview dos Cubos de Kohs 3D](./imagem.png)

---

## ✨ Principais Recursos

- **18 Cartões Clínicos Progressivos + Gerador Aleatório:**
  - **8 Modelos `2×2` (4 cubos):** Progressão gradual partindo de listras verticais e xadrez simples até losangos centrais, ampulhetas, cataventos e molduras invertidas.
  - **10 Modelos `3×3` (9 cubos):** Padrões clássicos de alta demanda perceptual, incluindo cruz simétrica, losangos vazados, estrela de 4 pontas, chevron duplo, coroa geométrica, zigue-zague e labirinto de Kohs.
  - **Filtro Real (`Todos | 2×2 | 3×3`) & `🎲 Aleatório`:** Filtra o seletor suspenso, a navegação por setas (`◀` / `▶`) e a geração de novos padrões inéditos conforme a grade selecionada.
- **Grade Guia de Alto Contraste (`⊞ Grade`):** Sobreposição opcional (`::after`) com borda dupla escuro/claro sobre o cartão-modelo, permitindo observar a diferença de desempenho entre segmentação guiada (linhas explícitas) e processamento holístico/local sem divisórias.
- **Inspetor 3D Sólido do Cubo Físico (`🧊 3D`):** Modal interativo renderizado em **HTML5 Canvas 2D** com projeção em perspectiva, ocultação de faces traseiras (*Backface Culling*), sombreamento direcional, arraste livre por *Yaw* e *Pitch* e 6 atalhos rápidos para inspecionar cada face do bloco bicolor.
- **Ergonomia Híbrida (Desktop & Mobile):**
  - Seletor tátil **`👆 Face` / `🔄 Girar 90°`** na bandeja para alternar faces sequencialmente ou girar apenas a orientação diagonal em `90°` com um único toque no celular (além de suporte nativo ao clique direito no desktop).
  - Botões de apoio: **`💡 Dica`** (destaca peças divergentes), **`🔀 Girar`** (embaralha) e **`⬜ Limpar`**.
- **Modos Terapêutico (`🧘 Livre`) e Cronometrado (`⏱️ Tempo`):** Alterna entre prática livre sem pressão temporal e medição de tempo por cartão.
- **📊 Relatório da Sessão & Métricas Visuoespaciais (`localStorage`):**
  - Disponível ao concluir cada cartão, exibe indicadores acumulados: total por grade (`2×2` vs. `3×3`), tempo médio comparativo, **Eficiência Motora** (calculada sobre o mínimo teórico exato via **BFS** por cubo) e **Independência de Grade Guia**.
  - Gera **Perfil Qualitativo Interpretativo** (segmentação perceptual, planejamento executivo e rotação angular) com histórico detalhado e exportação em **`.txt`** ou cópia rápida.
- **Áudio Procedural & Temas:** Efeitos sonoros táteis sintetizados via **Web Audio API** (sem arquivos externos) e alternância entre **Tema Escuro** e **Tema Claro**.

---

## 🎮 Como Jogar

1. **Observe o Cartão-Modelo:** Analise a distribuição das faces sólidas (brancas e vermelhas) e triangulares divididas na diagonal. Se desejar apoio visual inicial, ative **`⊞ Grade`**.
2. **Manipule os Cubos na Bandeja:**
   - **Toque / Clique (`👆 Face`):** Alterna sequencialmente entre as 6 faces do cubo bicolor.
   - **Modo `🔄 Girar 90°` (ou Clique Direito no PC):** Rotaciona a diagonal do cubo em passos de `90°`.
3. **Conclua e Acompanhe:** Ao reproduzir fielmente o modelo, o jogo celebra a montagem, registra suas métricas na sessão e libera o botão **`📊 Relatório`** para acompanhar a evolução.

---

## 📁 Estrutura do Projeto

```text
cubos-kohs/
├── index.html      # Aplicação completa autocontida (HTML5 + CSS3 + JS + SVG + Canvas 3D + Web Audio)
├── thumb.svg       # Miniatura vetorial para o launcher principal do repositório
├── imagem.png      # Captura de tela do jogo em execução
└── README.md       # Documentação do projeto
```

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico & ARIA:** Estrutura acessível com diálogos modais (`role="dialog"`, `aria-modal`), controles segmentados e layout responsivo *zero-scroll*.
- **CSS3 Moderno:** Variáveis dinâmicas (*Custom Properties*) para temas Escuro/Claro, CSS Grid, sombras táteis 3D e sobreposições de alto contraste.
- **JavaScript (ES6+):** Motor de projeção 3D próprio em Canvas 2D (*Backface Culling* e iluminação direcional), cálculo de caminho mínimo via **Busca em Largura (BFS)** por cubo, análise estatística da sessão e persistência em `localStorage`.
- **SVG Vetorial & Web Audio API:** Renderização nítida das 6 faces bicolores em qualquer densidade de tela e síntese sonora procedural em tempo real.

---

## 🚀 Como Executar Localmente

1. Clone este repositório:
   ```bash
   git clone https://github.com/Denis-Tek/jogos.git
   ```
2. Inicie um servidor HTTP simples na pasta raiz `jogos/` (ex.: `python -m http.server 8000`) e acesse `http://localhost:8000/cubos-kohs/`, ou abra `cubos-kohs/index.html` diretamente no navegador.

---

Desenvolvido por **[Denis-Tek](https://github.com/Denis-Tek)**.