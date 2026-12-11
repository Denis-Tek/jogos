# 🃏 Jogo da Memória

[![▶ Jogar Agora](https://img.shields.io/badge/▶%20Jogar%20Agora-GitHub%20Pages-2563eb?style=for-the-badge&logo=github)](https://denis-tek.github.io/jogos/jogo-da-memoria/)
[![⬅ Voltar ao Menu](https://img.shields.io/badge/⬅%20Voltar%20ao%20Menu-Denis--Tek%2Fjogos-0f172a?style=for-the-badge)](https://denis-tek.github.io/jogos/)

Uma versão moderna, acessível e responsiva do clássico **Jogo da Memória** (*Concentration*), desenvolvida em **HTML5, CSS3 e JavaScript puro** com cartas 3D, ilustrações vetoriais em SVG, Inteligência Artificial com memória limitada realista e parâmetros personalizáveis via arquivo JSON externo (`config.json`).

🔗 **Jogar Online:** [https://denis-tek.github.io/jogos/jogo-da-memoria/](https://denis-tek.github.io/jogos/jogo-da-memoria/)

---

## 🖼️ Preview

![Preview do Jogo da Memória](./imagem.png)

---

## ✨ Principais Recursos

### 🎨 4 Temas Visuais Exclusivos (18 Ilustrações SVG por Tema)
Todas as cartas são renderizadas vetorialmente em alta definição com rótulo legível na base, dispensando dependências de imagens externas:
- **🕊️ Bíblia:** Arca, Pomba, Tábuas, Coroa, Harpa, Peixe, Leão, Cordeiro, Estrela, Rolo, Menorá, Shofar, Oliveira, Pães, Videira, Aliança, Escudo e Candeia.
- **🇧🇷 Brasil:** Bandeira, Tucano, Arara, Onça, Café, Futebol, Pandeiro, Violão, Água de Coco, Brigadeiro, Pão de Queijo, Ipê Amarelo, Corcovado, Araucária, Capivara, Sol & Mar, Açaí e Chimarrão.
- **🐾 Animais:** Cachorro, Gato, Raposa, Coruja, Elefante, Panda, Pinguim, Sapo, Tartaruga, Abelha, Borboleta, Baleia, Polvo, Coelho, Urso, Golfinho, Galo e Macaco.
- **💠 Clássico:** Foguete, Âncora, Diamante, Troféu, Chave, Raio, Coração, Lua, Sol, Música, Relógio, Bússola, Câmera, Maçã, Guarda-Chuva, Planeta, Trevo e Ideia.

### 🧩 4 Níveis de Grade Adaptativos
O tabuleiro se ajusta automaticamente à proporção da tela (`100dvh`, zero rolagem) tanto em dispositivos móveis quanto em desktop:
- **Fácil (`4×3`):** 12 cartas (6 pares)
- **Médio (`4×4`):** 16 cartas (8 pares)
- **Difícil (`6×4`):** 24 cartas (12 pares)
- **Mestre (`6×6`):** 36 cartas (18 pares)

### 🤖 Modos de Jogo e Inteligência Artificial
- **👤 1 Jogador:** Desafio individual com cronômetro, contador de jogadas, combo sonoro progressivo e salvamento automático dos melhores recordes por grade no `localStorage`.
- **🤖 vs IA (Fácil, Médio e Difícil):** A IA utiliza uma janela deslizante de memória recente (`memorySize`) e probabilidade de lembrança (`recallChance`) calibradas por nível, priorizando cartas inéditas quando ainda não conhece um par.
- **👥 2 Jogadores (Local):** Disputa alternada de turnos no mesmo dispositivo com placar individual e indicador de vez.

### ⚙️ Configuração Externa via `config.json`
Todos os tempos de visualização (espiada rápida inicial/manual, permanência de pares diferentes antes de desvirar, velocidade do giro 3D e pausas da IA), além da capacidade de memória da IA e regras da partida, ficam isolados em `config.json` — com *fallback* interno embutido no `index.html` para execução direta offline.

---

## 🎮 Como Jogar

1. Selecione o **Tema**, o **Tamanho da Grade** e o **Modo de Jogo** na barra superior.
2. Clique ou toque em duas cartas viradas para baixo para revelar suas faces:
   - **Se formarem um par idêntico:** As cartas permanecem abertas com destaque verde e você marca ponto (mantendo o turno nos modos multiplayer).
   - **Se forem diferentes:** Após um breve intervalo para memorização, ambas viram novamente para baixo e a vez passa ao próximo jogador.
3. Utilize o botão **👁️ Espiada Rápida** quando precisar revelar temporariamente o tabuleiro (uso limitado por partida conforme configurado em `config.json`).

---

## 📁 Estrutura do Projeto

```text
jogo-da-memoria/
├── index.html   # Aplicação completa (HTML5 + CSS3 3D + JS + SVG + Web Audio API)
├── config.json  # Parâmetros ajustáveis de tempos, níveis de IA, grades e regras
├── thumb.svg    # Miniatura vetorial exibida no launcher principal
├── imagem.png   # Captura de tela do jogo em execução
└── README.md    # Documentação do projeto
```

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico:** Estrutura acessível com atributos ARIA (`role="grid"`, `role="dialog"`, `aria-live`).
- **CSS3 3D & Responsivo:** Transformações em perspectiva (`perspective`, `transform-style: preserve-3d`, `rotateY(180deg)`), variáveis dinâmicas para temas **Escuro / Claro** e layout `100dvh` sem rolagem.
- **JavaScript (ES6+):** Carregamento dinâmico de configurações via `fetch('./config.json')` com *deep merge* sobre o *fallback* interno, IA com memória limitada e `ResizeObserver`.
- **SVG Vetorial & Web Audio API:** 72 ilustrações vetoriais inline e efeitos sonoros procedurais sintetizados em tempo real sem arquivos externos.

---

## 🚀 Como Executar Localmente

1. Clone este repositório:
   ```bash
   git clone https://github.com/Denis-Tek/jogos.git
   ```
2. Inicie um servidor HTTP simples na pasta raiz `jogos/` (ex.: `_aux/levantar-servidor-python.bat` ou `python -m http.server 8000`) e acesse `http://localhost:8000/jogo-da-memoria/`, ou abra `jogo-da-memoria/index.html` diretamente no navegador.

---

Desenvolvido por **[Denis-Tek](https://github.com/Denis-Tek)**.