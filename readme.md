# 🕹️ Jogos do Denis

[![GitHub Pages](https://img.shields.io/badge/Jogar%20Online-GitHub%20Pages-10b981?style=for-the-badge&logo=github)](https://denis-tek.github.io/jogos/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript_ES2020+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)
[![PWA](https://img.shields.io/badge/PWA-Instal%C3%A1vel_%26_Offline-0284c7?style=for-the-badge&logo=pwa&logoColor=white)](#)

Uma coleção interativa de brinquedos eletrônicos retrô, passatempos de tabuleiro e puzzles casuais recriados para a web com **foco em design tátil**, **síntese sonora em tempo real**, **instalação como aplicativo (PWA)** e **arquitetura autônoma**.

🔗 **Acesse o Launcher Principal:** <https://denis-tek.github.io/jogos/>

## 📲 Aplicativo Instalável (PWA) & Modo Offline

O launcher principal foi estruturado como um **Progressive Web App (PWA)** completo, permitindo instalar toda a coleção diretamente na tela inicial do celular (Android / iOS) ou como janela dedicada no computador (Chrome / Edge), sem depender de lojas de aplicativos:

* **Instalação em 1 Toque (`manifest.json`):** Ao acessar o launcher online, o banner nativo do navegador ou o botão **📲 Instalar** dentro de **⚙️ Configurações** permite instalar o aplicativo na tela inicial (no Safari iOS, utilize *Compartilhar → Adicionar à Tela de Início*).

* **Download Sob Demanda para Jogar Offline (`📥 Baixar Tudo`):** Dentro de **⚙️ Configurações**, a opção **Jogar Sem Internet** percorre dinamicamente o `jogos.json` e baixa todos os jogos do catálogo, miniaturas vetoriais (`thumb.svg`), ícones e bancos de dados/configurações externos (`extraAssets`, como `palavras.json`, `circuitos.json` e `config.json`) para o `Cache Storage`, exibindo o progresso percentual até confirmar o armazenamento local.

* **Cache Inteligente (`sw.js`):** O *Service Worker* utiliza estratégia *Network-First* para páginas HTML e catálogos JSON (garantindo que novos jogos publicados no GitHub Pages apareçam imediatamente quando houver conexão) e *Cache-First* com atualização em segundo plano para ícones e recursos estáticos.

* **Módulos Globais (`common.js`, `pwa-fix.js` & `analytics.js`):** Ponto de entrada único (`common.js`) carregado pelas páginas, responsável por acionar de forma independente o `pwa-fix.js` (que sincroniza o `visualViewport` e a área segura inferior `env(safe-area-inset-bottom)` no modo `standalone`) e o `analytics.js` (registro de estatísticas via Google Analytics 4 em produção e online).

## 🎮 Catálogo de Jogos (Ordem Alfabética)

| Jogo | Categoria | Descrição | Link Direto | 
| ----- | ----- | ----- | ----- | 
| [**2048**](./2048/) | Estratégia & Lógica | Puzzle matemático de deslize e fusão de blocos em grades `4×4` e `5×5` até o bloco `2048` e além, com histórico de **Desfazer**, auto-save e escala sonora ascendente. | [Jogar 2048](https://denis-tek.github.io/jogos/2048/) | 
| [**Aquaplay**](./aquaplay/) | Arcade & Ação | Recriação tátil do brinquedo aquático retrô com simulação de empuxo, correntes de jatos d'água acionadas por botões laterais, argolas coloridas e encaixe nos pinos. | [Jogar Aquaplay](https://denis-tek.github.io/jogos/aquaplay/) | 
| [**Arkanoid & Pong**](./arkanoid-pong/) | Arcade & Ação | Dois clássicos dos arcades em um só app: *Arkanoid Pro* com 5 fases cíclicas e 5 cápsulas de Power-Up, além de *Pong 1P* (vs IA) e *2P* local na mesma tela. | [Jogar Arkanoid & Pong](https://denis-tek.github.io/jogos/arkanoid-pong/) | 
| [**Batalha Naval**](./batalha-naval/) | Raciocínio & Tabuleiro | Comando tático de frota em grade `10×10` com estética de radar naval, posicionamento interativo, modo 2 jogadores com cortina de privacidade e IA probabilística. | [Jogar Batalha Naval](https://denis-tek.github.io/jogos/batalha-naval/) | 
| [**Bingo**](./bingo/) | Raciocínio & Tabuleiro | Sorteador e cartelas interativas de Bingo com globo animado, conferência automática e suporte a partidas em grupo ou solo. | [Jogar Bingo](https://denis-tek.github.io/jogos/bingo/) | 
| [**Caça-Palavras Bíblico**](./caca-palavras/) | Palavras & Memória | Gerador procedural de grades em 3 dificuldades com palavras bíblicas, Modo Estudo baseado em dicas, traçado vetorial colorido em SVG e referências bíblicas. | [Jogar Caça-Palavras](https://denis-tek.github.io/jogos/caca-palavras/) | 
| [**Campo Minado Pro**](./campo-minado/) | Estratégia & Lógica | Versão responsiva do clássico *Minesweeper* com 1º clique seguro, abertura rápida (*Chording*), dica lógica e temas Dark Moderno e Clássico Anos 90. | [Jogar Campo Minado](https://denis-tek.github.io/jogos/campo-minado/) | 
| [**Come-Come**](./come-come/) | Arcade & Ação | Clássico *Pac-Man* em labirinto neon com IA individual para os 4 fantasmas (*Blinky*, *Pinky*, *Inky* e *Clyde*), pílulas de poder, frutas bônus e áudio procedural. | [Jogar Come-Come](https://denis-tek.github.io/jogos/come-come/) | 
| [**Cubo Mágico 3x3**](./cubo-magico/) | Estratégia & Lógica | Simulador 3D interativo com motor gráfico próprio em Canvas 2D, notação oficial WCA, cronômetro de *Speedcubing*, *Auto-Solve* e temas claro/escuro. | [Jogar Cubo Mágico](https://denis-tek.github.io/jogos/cubo-magico/) | 
| [**Cubos de Kohs 3D**](./cubos-kohs/) | Estratégia & Lógica | Reproduza cartões-modelo geométricos `2×2` e `3×3` girando cubos 3D com faces coloridas e diagonais. Inclui 18 cartões clínicos, inspetor 3D, modo terapêutico e relatório via BFS. | [Jogar Cubos de Kohs 3D](https://denis-tek.github.io/jogos/cubos-kohs/) | 
| [**Dots & Boxes**](./dots-and-boxes/) | Raciocínio & Tabuleiro | O clássico *Jogo dos Pontinhos* em SVG vetorial com modos 1P vs IA (3 níveis com análise de cadeias) ou 2 Jogadores, 3 tamanhos de grade e temas claro/escuro. | [Jogar Dots & Boxes](https://denis-tek.github.io/jogos/dots-and-boxes/) | 
| [**Food Hunt**](./food-hunt/) | Estratégia & Lógica | Quebra-cabeça casual onde você gerencia 5 slots de cores para comandar formigas pixeladas que escavam desenhos e fotos enviadas pelo jogador. | [Jogar Food Hunt](https://denis-tek.github.io/jogos/food-hunt/) | 
| [**Genius Estrela**](./genius-estrela/) | Palavras & Memória | Recriação fiel do brinquedo eletrônico dos anos 80 com 4 arcos luminosos, visor LED de 4 segmentos, 3 modos de jogo e 4 níveis de dificuldade. | [Jogar Genius Estrela](https://denis-tek.github.io/jogos/genius-estrela/) | 
| [**Grand Prix 3D**](./grand-prix-3d/) | Arcade & Ação | Simulador de Fórmula 1 pseudo-3D com câmeras *Externa* e *Cockpit*, 4 circuitos (*Interlagos*, *Mônaco*, *Monza* e *Silverstone*), *Pit Stop* com escolha de compostos, *DRS* e vácuo. | [Jogar Grand Prix 3D](https://denis-tek.github.io/jogos/grand-prix-3d/) | 
| [**Jogo da Forca**](./jogo-da-forca/) | Palavras & Memória | Passatempo clássico de adivinhação de palavras e expressões bíblicas por categoria, com banco de dados em JSON, dicas, referências bíblicas e modo 2 jogadores. | [Jogar Jogo da Forca](https://denis-tek.github.io/jogos/jogo-da-forca/) | 
| [**Jogo da Memória**](./jogo-da-memoria/) | Palavras & Memória | Encontre todos os pares em grades de `4×3` a `6×6` com 4 temas vetoriais em SVG (*Bíblia*, *Brasil*, *Animais* e *Clássico*), espiada rápida, modo Solo, vs IA e 2 Jogadores local. | [Jogar Jogo da Memória](https://denis-tek.github.io/jogos/jogo-da-memoria/) | 
| [**Jogo da Velha 2D & 3D**](./jogo-da-velha/) | Raciocínio & Tabuleiro | Reúne o *Clássico 2D* (`3×3` em grade `#`), o modo *Infinito 2D* (limite de 3 peças sem empates) e o *Cubo 3D* (`3×3×3` com 49 linhas vencedoras), IA em 3 níveis e 2 jogadores. | [Jogar Jogo da Velha](https://denis-tek.github.io/jogos/jogo-da-velha/) | 
| [**Jogo de Damas**](./damas/) | Raciocínio & Tabuleiro | Edição de luxo em tabuleiro `8×8` com regras brasileiras (*Dama Voadora* e *Lei da Maioria*), modo casual, 2 jogadores e IA com algoritmo Minimax Alfa-Beta. | [Jogar Damas](https://denis-tek.github.io/jogos/damas/) | 
| [**Labirinto**](./labirinto/) | Estratégia & Lógica | Labirintos gerados proceduralmente em múltiplos níveis de dificuldade com modo *Névoa de Guerra*, solucionador de rota mínima via BFS e controles por teclado, swipe ou toque. | [Jogar Labirinto](https://denis-tek.github.io/jogos/labirinto/) | 
| [**Mahjong Brasil**](./vita-mahjong/) | Estratégia & Lógica | Edição Vita acessível em modo retrato com 34 peças vetoriais, 3 temas (*Bíblia*, *Brasil* e *Clássico*), 5 formatos verticais e gerador 100% solucionável. | [Jogar Mahjong Brasil](https://denis-tek.github.io/jogos/vita-mahjong/) | 
| [**Paciência Clássica**](./paciencia/) | Raciocínio & Tabuleiro | Versão completa do *Klondike Solitaire* com compra de 1 ou 3 cartas, detector de impasses via BFS, dicas inteligentes e temas Esmeralda e Meia-Noite. | [Jogar Paciência](https://denis-tek.github.io/jogos/paciencia/) | 
| [**Palavras Cruzadas Bíblicas**](./palavras-cruzadas/) | Palavras & Memória | Gerador procedural de grades cruzadas inéditas com palavras bíblicas em 6 temas, 3 tamanhos de tabuleiro, teclado virtual integrado e referências bíblicas. | [Jogar Palavras Cruzadas](https://denis-tek.github.io/jogos/palavras-cruzadas/) | 
| [**Pinball**](./pinball/) | Arcade & Ação | Mesa de fliperama arcade em Canvas 2D com física contínua em sub-passos, flippers responsivos, bumpers luminosos, rampas, multiplicadores de bônus e áudio procedural. | [Jogar Pinball](https://denis-tek.github.io/jogos/pinball/) | 
| [**Pipes**](./pipes/) | Estratégia & Lógica | Gire e conecte os segmentos de tubulação para ligar a fonte a todas as saídas sem vazamentos, em fases progressivas de raciocínio lógico. | [Jogar Pipes](https://denis-tek.github.io/jogos/pipes/) | 
| [**Quebra-Cabeça Studio**](./quebra-cabeca/) | Estratégia & Lógica | Jigsaw Puzzle com recorte realista por curvas de Bézier, 8 cenários procedurais, upload de fotos próprias, agrupamento magnético e modo rotação `90°`. | [Jogar Quebra-Cabeça](https://denis-tek.github.io/jogos/quebra-cabeca/) | 
| [**Resta Um**](./resta-um/) | Raciocínio & Tabuleiro | O clássico *Peg Solitaire* em tabuleiro circular de madeira nobre com 5 variantes, 4 acabamentos de peças e solucionador inteligente integrado. | [Jogar Resta Um](https://denis-tek.github.io/jogos/resta-um/) | 
| [**Sinuca Pro**](./sinuca/) | Arcade & Ação | Bilhar 2D com *Mata-Mata Par ou Ímpar* (Bola 15 decisiva), *Bola 8 (8-Ball)* e *Sinuca 7 Bolas*, física *sub-stepped*, efeito *spin* na bola branca, IA em 3 níveis e modo 2 jogadores. | [Jogar Sinuca Pro](https://denis-tek.github.io/jogos/sinuca/) | 
| [**Snake**](./snake/) | Arcade & Ação | Clássico Jogo da Cobrinha em Canvas 2D com temas **Neon Moderno** e **Nokia 3310**, arenas com ou sem paredes, fruta bônus temporária e D-Pad tátil. | [Jogar Snake](https://denis-tek.github.io/jogos/snake/) | 
| [**Space Invaders**](./space-invaders/) | Arcade & Ação | Defenda a Terra contra ondas de invasores alienígenas que aceleram a cada abate, com barreiras destrutíveis, OVNI bônus e áudio chiptune. | [Jogar Space Invaders](https://denis-tek.github.io/jogos/space-invaders/) | 
| [**Sudoku Pro**](./sudoku/) | Estratégia & Lógica | Quebra-cabeça numérico com geração de solução única via *backtracking*, modo lápis, dicas pedagógicas (*Naked/Hidden Single*) e temas claro/escuro. | [Jogar Sudoku Pro](https://denis-tek.github.io/jogos/sudoku/) | 
| [**Super Mario Web**](./super-mario/) | Arcade & Ação | Aventura de plataforma em 3 fases temáticas (*Reino dos Cogumelos*, *Subterrâneo* e *Fortaleza*) com *Super Cogumelo*, *Flor de Fogo*, cascos de *Koopa* e áudio chiptune. | [Jogar Super Mario Web](https://denis-tek.github.io/jogos/super-mario/) | 
| [**Tetris**](./tetris/) | Arcade & Ação | Clássico empilhador de tetrominós em matriz `10×20` com gerador *7-Bag*, rotação com *wall kicks*, peça fantasma (*Ghost Piece*), reserva (*Hold*) e progressão de velocidade. | [Jogar Tetris](https://denis-tek.github.io/jogos/tetris/) | 
| [**Torre de Hanói 3D**](./torre-de-hanoi/) | Raciocínio & Tabuleiro | Quebra-cabeça clássico em renderização 3D volumétrica com 3 a 8 discos, física parabólica, temas *Madeira Nobre* e *Cristal Neon*, solucionador ótimo e áudio procedural. | [Jogar Torre de Hanói 3D](https://denis-tek.github.io/jogos/torre-de-hanoi/) | 
| [**Two Dots**](./two-dots/) | Estratégia & Lógica | Quebra-cabeça minimalista de conexão de pontos iguais em grade `6×6` com eliminação global de cor por circuitos fechados (*loops*), 3 modos e escala pentatônica. | [Jogar Two Dots](https://denis-tek.github.io/jogos/two-dots/) | 
| [**Water Sort Puzzle**](./water-sort/) | Estratégia & Lógica | Quebra-cabeça de tubos de ensaio onde você separa líquidos coloridos com fases validadas via DFS, paleta de alto contraste e temas claro/escuro. | [Jogar Water Sort](https://denis-tek.github.io/jogos/water-sort/) | 
| [**Watermelon Maker**](./watermelon-maker/) | Estratégia & Lógica | Combine frutas iguais que caem com física realista para evoluir até a grande melancia sem deixar transbordar o recipiente, com combos e recorde. | [Jogar Watermelon Maker](https://denis-tek.github.io/jogos/watermelon-maker/) | 
| [**Wolfenstein 3D**](./wolfenstein/) | Arcade & Ação | Clássico jogo de tiro em primeira pessoa com motor de *raycasting* em tempo real, exploração de corredores, chaves, inimigos e áudio procedural. | [Jogar Wolfenstein 3D](https://denis-tek.github.io/jogos/wolfenstein/) | 
| [**Xadrez Mestre**](./xadrez/) | Raciocínio & Tabuleiro | Edição de clube com peças Staunton em SVG, regras oficiais completas, IA Minimax Alfa-Beta, relógio digital, revisão tática pós-partida e exportação PGN. | [Jogar Xadrez](https://denis-tek.github.io/jogos/xadrez/) | 

## 🛠️ Tecnologias Utilizadas

Todo o ecossistema foi projetado sob o conceito **Single-File Self-Contained Architecture** (cada jogo encapsulado em seu próprio `index.html`, com catálogo desacoplado em `jogos.json`, suporte PWA offline via `sw.js` e miniaturas `thumb.svg` dedicadas no launcher), garantindo portabilidade instantânea, carregamento ultrarrápido e compatibilidade nativa com qualquer navegador moderno ou hospedagem estática.

### 1. Arquitetura, PWA & Persistência (`JSON`, `Service Worker` & `Storage`)

* **Catálogo e Bancos Desacoplados (`JSON`):** Carregamento dinâmico do menu principal via `jogos.json` (incluindo mapeamento declarativo `extraAssets`) e leitura de conteúdos/configurações externos editáveis para palavras bíblicas (`palavras.json` no *Jogo da Forca*, *Caça-Palavras* e *Palavras Cruzadas*), traçados de pistas (`circuitos.json` no *Grand Prix 3D*) e parâmetros de tema/dificuldade (`config.json` no *Jogo da Memória*).

* **Configuração Centralizada (`config.js`) & Módulos Compartilhados (`common.js`):** As constantes de cache do Service Worker (`CACHE_NAME` e `CORE_ASSETS`) ficam unificadas no `config.js`, enquanto o `common.js` atua como carregador único dos scripts globais independentes (`pwa-fix.js` e `analytics.js`), facilitando futuras adições sem editar cada subpasta.

* **Progressive Web App (`manifest.json`, `sw.js` & `Cache Storage API`):** Instalação nativa via evento `beforeinstallprompt`, pré-cache do launcher e download sob demanda de todos os jogos catalogados e seus `extraAssets` para execução 100% offline, além de normalização de viewport (`pwa-fix.js`) no modo `standalone`.

* **Metadados Sociais & Compartilhamento (`Open Graph` & `Twitter Cards`):** Meta tags `og:title`, `og:description`, `og:image`, `og:url` e `twitter:card` configuradas no launcher e em cada jogo para pré-visualizações ricas em aplicativos de mensagens e redes sociais (como WhatsApp, Telegram e Discord).

* **Armazenamento Local (`localStorage`):** Persistência automática de jogos favoritados no launcher, status de sincronização offline, recordes de pontuação/tempo, fases desbloqueadas, partidas em andamento e preferências de tema e áudio.

### 2. Renderização Gráfica & Interface (`HTML5 Canvas 2D`, `SVG` & `CSS3`)

* **Motores 3D & Pseudo-3D em Software (`Canvas 2D`):** Projeção 3D com matrizes ortonormais $3\times3$ e *backface culling* (*Cubo Mágico 3x3* e *Cubos de Kohs 3D*), renderização 3D volumétrica em duas passagens (*Torre de Hanói 3D*) e motor pseudo-3D estilo *OutRun* com câmeras *Externa* e *Cockpit* (*Grand Prix 3D*).

* **Renderização Arcade & Física em 60 FPS (`Canvas 2D`):** Simulação de tanque aquático e argolas (*Aquaplay*), mesa de fliperama com iluminação dinâmica (*Pinball*), mesa de bilhar com rotação adaptativa retrato/paisagem e mira *Ghost Ball* (*Sinuca Pro*), rolagem lateral *side-scrolling* com câmera (*Super Mario Web*) e renderização High-DPI com partículas (*Arkanoid & Pong*, *Come-Come*, *Snake*, *Space Invaders* e *Tetris*).

* **Gráficos Vetoriais & Acessibilidade (`SVG` & `HTML5 Semântico`):** Peças Staunton (*Xadrez*), símbolos temáticos (*Mahjong Brasil* e *Jogo da Memória*), projeção isométrica 3D interativa com 3 planos empilhados (*Jogo da Velha 2D & 3D*), recortes por curvas de Bézier cúbicas (*Quebra-Cabeça Studio*), traçados dinâmicos (*Caça-Palavras*), miniaturas `thumb.svg` do launcher e atributos ARIA com áreas de toque ampliadas (`hit-area`).

* **Estilização Responsiva (`CSS3` & `Tailwind CSS`):** Variáveis dinâmicas (`Custom Properties`) para temas Claro/Escuro, `CSS Grid`, `Flexbox`, `clamp()`, `100dvh`, `ResizeObserver`, `scroll-snap` e transformações aceleradas por GPU (`translate3d` e `rotateY(180deg)`) para layouts *zero-scroll*.

### 3. Inteligência Artificial, Algoritmos & Física (`JavaScript ES2020+`)

* **IA & Árvores de Decisão:** *Minimax* com poda Alfa-Beta e *Piece-Square Tables* (*Xadrez*, *Damas* e *Jogo da Velha 2D*), avaliação heurística das 49 linhas vencedoras em $3\times3\times3$ (*Jogo da Velha 3D*), memória recente calibrada por dificuldade (*Jogo da Memória*), avaliação geométrica de ângulos de encaçapamento em 6 caçapas (*Sinuca Pro*), mapa de densidade probabilística e *Hunt & Target* (*Batalha Naval*), análise heurística de cadeias (*Dots & Boxes*) e máquina de estados individualizada (*Come-Come*).

* **Busca, Grafos & Geração Procedural:** `DFS` com `BigInt` Bitboard (*Resta Um* e *Water Sort*), solucionador recursivo ótimo $2^n - 1$ (*Torre de Hanói 3D*), cálculo de movimentos mínimos via `BFS` (*Cubos de Kohs 3D*), geração de labirintos e rota mínima via `BFS` (*Labirinto*), *Flood-Fill* e detector de impasses (*Campo Minado* e *Paciência*), *backtracking* com unicidade (*Sudoku*), geração reversa solucionável em 3D (*Mahjong*), cruzamentos por interseção (*Palavras Cruzadas* e *Caça-Palavras*), detecção de *loops* e agrupamento magnético por grafos (*Two Dots* e *Quebra-Cabeça*) e clusterização *K-Means* (*Food Hunt*).

* **Simulação Física & Controles Híbridos:** Empuxo e jatos hidrodinâmicos (*Aquaplay*), corpo rígido 2D em sub-passos com colisões elásticas, atrito contínuo e efeito *spin* na bola branca (*Sinuca Pro*, *Pinball* e *Arkanoid*), plataforma com *Coyote Time* e *Jump Buffering* (*Super Mario Web*), dinâmica veicular com vácuo e desgaste de pneus (*Grand Prix 3D*), *7-Bag* com *Wall Kicks* (*Tetris*), *Input Buffering* e eventos unificados (`Pointer Events`, *multi-touch* e *Long Press*).

### 4. Áudio Procedural (`Web Audio API`)

* **Síntese Sonora em Tempo Real:** Motor 100% procedural baseado em osciladores, ruído filtrado (bolhas d'água), escalas pentatônicas e envelopes ADSR que gera tons musicais, impacto entre esferas de bilhar, ronco de motor por RPM, efeitos chiptune, sons mecânicos de fliperama, fluxos líquidos e fanfarras sem depender de arquivos `.mp3` ou `.wav`.

## 📁 Estrutura do Repositório

```text
jogos/
├── index.html                                # Launcher principal dinâmico alimentado por jogos.json (com suporte PWA)
├── config.js                                 # Constantes centralizadas de cache e assets do PWA (APP_CONFIG)
├── common.js                                 # Ponto de entrada único que carrega pwa-fix.js e analytics.js
├── jogos.json                                # Catálogo estruturado dos jogos, categorias, tags, miniaturas e extraAssets
├── manifest.json                             # Manifesto PWA (nome, ícones, cores e modo standalone)
├── sw.js                                     # Service Worker para cache offline e atualização inteligente
├── pwa-fix.js                                # Ajuste compartilhado de viewport para jogos em tela cheia no PWA
├── analytics.js                              # Coletor independente de estatísticas (Google Analytics 4)
├── favicon.ico                               # Ícone multi-resolução compartilhado pelo launcher e pelos jogos
├── icon-192.png                              # Ícone do aplicativo PWA (192×192)
├── icon-512.png                              # Ícone do aplicativo PWA (512×512)
├── preview.png                               # Imagem de pré-visualização utilizada nas tags Open Graph e Twitter Cards
├── README.md                                 # Documentação geral do repositório
├── _aux/
│   ├── abrir no navegador.url                # Atalho direto para http://localhost:8000/
│   ├── levantar-servidor-python.bat          # Atalho Windows para iniciar servidor HTTP local na raiz (porta 8000)
│   ├── script add pwa-fix.js nos jogos.py    # Utilitário legado para vincular ../pwa-fix.js nos jogos catalogados
│   ├── script atualizar-favicons-jogos.py    # Utilitário para vincular ../favicon.ico nos jogos catalogados
│   ├── script atualizar-para-common.py       # Utilitário para substituir ../pwa-fix.js por ../common.js nos jogos
│   └── script gerar-favicon.py               # Gerador do favicon.ico multi-resolução (16×16, 32×32 e 48×48) na raiz
├── 2048/
│   ├── index.html                            # Aplicação completa do 2048 (grades 4×4 e 5×5)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, controles e mecânicas do 2048
├── aquaplay/
│   ├── index.html                            # Aplicação completa do Aquaplay (brinquedo aquático retrô)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, física de fluidos e controles do Aquaplay
├── arkanoid-pong/
│   ├── index.html                            # Aplicação completa do Arkanoid & Pong (3 modos arcade)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, modos, power-ups e controles
├── batalha-naval/
│   ├── index.html                            # Aplicação completa da Batalha Naval — Comando Tático
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, regras e algoritmos da Batalha Naval
├── bingo/
│   ├── index.html                            # Aplicação completa do Bingo (sorteador e cartelas interativas)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, controles e regras do Bingo
├── caca-palavras/
│   ├── index.html                            # Aplicação completa do Caça-Palavras Bíblico
│   ├── palavras.json                         # Banco de dados externo opcional com palavras, dicas e referências bíblicas
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, Modo Estudo e regras do Caça-Palavras Bíblico
├── campo-minado/
│   ├── index.html                            # Aplicação completa do Campo Minado Pro
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, regras e algoritmos do Campo Minado
├── come-come/
│   ├── index.html                            # Aplicação completa do Come-Come (Pac-Man)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, IA dos 4 fantasmas e controles do Come-Come
├── cubo-magico/
│   ├── index.html                            # Aplicação completa do Cubo Mágico 3x3 (Simulador 3D)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, controles e algoritmos do Cubo Mágico
├── cubos-kohs/
│   ├── index.html                            # Aplicação completa dos Cubos de Kohs 3D (18 cartões e modo terapêutico)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, modos clínicos e relatório BFS dos Cubos de Kohs 3D
├── damas/
│   ├── index.html                            # Aplicação completa do Jogo de Damas — Edição de Luxo
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, regras e algoritmos do Jogo de Damas
├── dots-and-boxes/
│   ├── index.html                            # Aplicação completa do Dots & Boxes (Jogo dos Pontinhos)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, regras e algoritmos do Dots & Boxes
├── food-hunt/
│   ├── index.html                            # Aplicação completa do Food Hunt: Formigas Pixeladas
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, regras e algoritmos do Food Hunt
├── genius-estrela/
│   ├── index.html                            # Aplicação completa do Genius da Estrela
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica e regras do Genius
├── grand-prix-3d/
│   ├── index.html                            # Aplicação completa do Grand Prix 3D — Simulador de Fórmula 1
│   ├── circuitos.json                        # Traçados, paletas e setores dos 4 circuitos (Interlagos, Mônaco, Monza, Silverstone)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, câmeras, Pit Stop e controles do Grand Prix 3D
├── jogo-da-forca/
│   ├── index.html                            # Aplicação completa do Jogo da Forca
│   ├── palavras.json                         # Banco de dados de palavras, categorias, dicas e referências bíblicas
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, modos e estrutura do Jogo da Forca
├── jogo-da-memoria/
│   ├── index.html                            # Aplicação completa do Jogo da Memória (4 temas SVG, 4 grades e IA)
│   ├── config.json                           # Configuração externa opcional de temas, grades e parâmetros de jogo
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, temas, modos de jogo e estrutura do Jogo da Memória
├── jogo-da-velha/
│   ├── index.html                            # Aplicação completa do Jogo da Velha 2D & 3D (Clássico, Infinito e Cubo 3×3×3)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, modos 2D/3D e as 49 linhas vencedoras
├── labirinto/
│   ├── index.html                            # Aplicação completa do Labirinto (gerador procedural e solver BFS)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, algoritmos de geração e controles do Labirinto
├── paciencia/
│   ├── index.html                            # Aplicação completa da Paciência Clássica (Klondike)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, regras e algoritmos da Paciência
├── palavras-cruzadas/
│   ├── index.html                            # Aplicação completa do Palavras Cruzadas Bíblicas
│   ├── palavras.json                         # Banco de dados externo com palavras, dicas e referências bíblicas
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, gerador dinâmico e regras do Palavras Cruzadas
├── pinball/
│   ├── index.html                            # Aplicação completa do Pinball (mesa de fliperama arcade)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, física 2D e controles do Pinball
├── pipes/
│   ├── index.html                            # Aplicação completa do Pipes (conexão de tubulações)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, controles e mecânicas do Pipes
├── quebra-cabeca/
│   ├── index.html                            # Aplicação completa do Quebra-Cabeça Studio
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, regras e algoritmos do Quebra-Cabeça Studio
├── resta-um/
│   ├── index.html                            # Aplicação completa do Resta Um (Peg Solitaire)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, variantes e algoritmos do Resta Um
├── sinuca/
│   ├── index.html                            # Aplicação completa do Sinuca Pro (Par ou Ímpar, Bola 8 e Sinuca 7 Bolas)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, modalidades, física 2D e controles do Sinuca Pro
├── snake/
│   ├── index.html                            # Aplicação completa do Snake — Jogo da Cobrinha
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, controles e regras do Snake
├── space-invaders/
│   ├── index.html                            # Aplicação completa do Space Invaders (ondas progressivas, escudos e OVNI)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, controles, pontuação e mecânicas do Space Invaders
├── sudoku/
│   ├── index.html                            # Aplicação completa do Sudoku Pro
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, regras e algoritmos do Sudoku
├── super-mario/
│   ├── index.html                            # Aplicação completa do Super Mario Web (3 fases temáticas)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, fases, power-ups e física do Super Mario Web
├── tetris/
│   ├── index.html                            # Aplicação completa do Tetris
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, controles e regras do Tetris
├── torre-de-hanoi/
│   ├── index.html                            # Aplicação completa da Torre de Hanói 3D (3 a 8 discos)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, renderização 3D e solucionador ótimo
├── two-dots/
│   ├── index.html                            # Aplicação completa do Two Dots — Puzzle de Conexões
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, regras e algoritmos do Two Dots
├── vita-mahjong/
│   ├── index.html                            # Aplicação completa do Mahjong Brasil — Edição Vita
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, temas, tabuleiros e regras do Mahjong Brasil
├── water-sort/
│   ├── index.html                            # Aplicação completa do Water Sort Puzzle
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, regras e algoritmos do Water Sort
├── watermelon-maker/
│   ├── index.html                            # Aplicação completa do Watermelon Maker (fusão de frutas com física)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, mecânicas e controles do Watermelon Maker
├── wolfenstein/
│   ├── index.html                            # Aplicação completa do Wolfenstein 3D (FPS com motor de raycasting)
│   ├── thumb.svg                             # Miniatura vetorial exibida no launcher
│   ├── imagem.png                            # Captura de tela do jogo em execução
│   └── README.md                             # Documentação técnica, controles e motor 3D do Wolfenstein 3D
└── xadrez/
    ├── index.html                            # Aplicação completa do Xadrez Mestre — Edição de Clube
    ├── thumb.svg                             # Miniatura vetorial exibida no launcher
    ├── imagem.png                            # Captura de tela do jogo em execução
    └── README.md                             # Documentação técnica, regras e revisão tática do Xadrez Mestre
```

## 🚀 Como Executar Localmente

Como o launcher carrega o catálogo dinamicamente via `fetch('./jogos.json')` (e os jogos de palavras, memória e corrida leem seus respectivos arquivos JSON externos), utilize um servidor HTTP local simples na raiz do projeto:

1. Clone este repositório:

   ```bash
   git clone https://github.com/Denis-Tek/jogos.git
   ```

2. Inicie o servidor local apontando para a pasta raiz `jogos/`:

   * **Via script Windows (`_aux/`):** execute `_aux/levantar-servidor-python.bat` e abra `_aux/abrir no navegador.url`.

   * **Via terminal (na pasta raiz `jogos/`):**

     ```bash
     python -m http.server 8000
     ```

3. Acesse `http://localhost:8000/` no seu navegador preferido.

---

Desenvolvido por [**Denis-Tek**](https://github.com/Denis-Tek).