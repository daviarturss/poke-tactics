# PokéTactics: Kanto — Game Design Document (GDD v1.0)

## 1. Visão Geral
**PokéTactics: Kanto** é um jogo de estratégia *auto-battler* (estilo Teamfight Tactics) rodando no navegador, combinando a estética nostálgica de **Game Boy Advance (FireRed/LeafGreen)** com **cortes cinematográficos dinâmicos de anime** durante evoluções e poderes especiais (*cut-ins*).

- **Modo v1 (MVP):** Single-player contra 7 treinadores controlados por IA (bots) em um lobby de 8 jogadores + rodadas PvE contra Pokémon selvagens.
- **Visão v2 (Multiplayer):** A camada de regras (`src/engine/`) é 100% independente da interface de navegador, preparada para rodar em servidor autoritativo (Node.js + WebSockets) para partidas multiplayer em tempo real, mantendo o modo contra bots para treino e testes de composições.

---

## 2. Fluxo de Telas & Pokédex do Jogo
1. **Tela Inicial / Login:**
   - Permite **Criar Conta / Entrar** (salvando Pokédex, Shinies, estatísticas e dados futuros localmente por Treinador) ou **Jogar sem Login (Modo Convidado)**.
2. **Tela de Seleção de Modos (Hub):**
   - **Singleplayer (Liga de Kanto):** disponível agora contra 7 treinadores IA.
   - **Multiplayer (Arena Online — 8 Jogadores):** marcado como **Em Breve**.
   - **Pokédex de Kanto:** consulta específica do jogo com progresso de descoberta e Shinies.
3. **Pokédex Progressiva & Silhuetas Shiny:**
   - Ao criar perfil, apenas os **Pokémon Comuns iniciais (Custo 1)** vêm registrados na forma normal; todos os demais (Custos 2 a 5) aparecem como **silhuetas pretas (`???`)** até serem avistados em campo em uma partida.
   - Sempre que um Pokémon (aliado ou adversário) entra em campo, ele é **cadastrado automaticamente na Pokédex**, revelando sua **tipagem, cadeia evolutiva, atributos e ataque especial**.
   - A **versão Shiny** de cada Pokémon aparece como **silhueta preta** até o jogador visualizar aquele Pokémon Shiny em partida (cadastro automático, já preparando o terreno para a mecânica dedicada de Shinies).

---

## 3. Loop Principal da Partida
1. **Fase de Preparação (Cronômetro Obrigatório — sem pausa):**
   - **30 segundos** antes de batalhas **PvE selvagens** (Rota 1 e Chefes) e **15 segundos** entre duelos de **Treinadores (PvP)**.
   - Comprar Pokémon na loja (5 slots), fazer **Reroll** (2 de ouro) ou comprar **XP** (4 de ouro).
   - Posicionar/trocar Pokémon no **Tabuleiro Hexagonal 3D** ou no **Banco** (9 espaços), visualizando as **barras de HP e PP/Mana em tempo real** também durante a preparação.
   - Usar **Pokébolas** (Poké Bola, Great Ball, Ultra Ball e **Master Ball roxa** para clonar Lendários de custo 5!).
   - Arrastar ou clicar sobre a **Zona de Venda** da Loja para vender instantaneamente.
2. **Fase de Combate Automático:**
   - Metade superior (4×7) recebe o time inimigo (selvagens PvE ou um dos 7 treinadores IA).
   - Pokémon se movimentam pelos hexágonos, atacam automaticamente e acumulam **PP (Mana)**.
   - Ao atingir PP máximo, lançam sua **Habilidade Especial** (disparando um *Cut-In* dinâmico).
3. **Resolução da Rodada:**
   - Vencedor mantém sua sequência de vitórias; perdedor recebe dano de HP proporcional aos Pokémon inimigos sobreviventes + estágio.
   - Distribuição de ouro base + juros + bônus de sequência + XP automático (+2 XP/rodada).
   - Último treinador de pé vence a Liga!

---

## 3. Rodadas PvE Iniciais (Rota 1 & Floresta de Viridian)
As 3 primeiras rodadas funcionam como os Minions iniciais do TFT, recompensando com **Itens** e **Pokébolas**:

| Rodada | Oponentes Selvagens | Recompensas Garantidas |
| :---: | :--- | :--- |
| **1-1** | 2× **Caterpie** | Ouro + 1× **Poké Bola** |
| **1-2** | 2× **Rattata** + 1× **Caterpie** | Ouro + 1× **Held Item** + 1× **Poké Bola** |
| **1-3** | 2× **Pidgey** + 2× **Rattata** | Ouro + 1× **Held Item** + 1× **Great Ball** |

**PvEs Posteriores (Estágios 2-5, 3-5, 4-5...):**
- **2-5 (Equipe Rocket):** Ekans, Koffing e Meowth → dropam Held Item + Great Ball / Ultra Ball.
- **3-5 (Lago da Fúria):** Gyarados Furioso + Magikarp/Poliwag → dropam Held Item + Ultra Ball.
- **4-5+ (Chefe Lendário / Snorlax):** Snorlax Gigante / Guardiões → chance de **Master Ball** + Held Items.

---

## 4. Sistema de Pokébolas
Mecânica assinatura que substitui e expande os orbes/duplicadores do TFT:

| Pokébola | Função |
| :--- | :--- |
| **Poké Bola** | Captura instantânea de 1 Pokémon aleatório de **custo 1–2** direto no banco (ou ouro se banco cheio). |
| **Great Ball** | Abre o encontro na grama alta: **escolha 1 entre 3** Pokémon de **custo 2–3** para capturar. |
| **Ultra Ball** | Duplicador: clona qualquer Pokémon aliado de **custo 1–4**. |
| **Master Ball** | Duplicador Lendário (roxo): clona qualquer Pokémon aliado — até **Lendários de custo 5**! |
| **✨ Amuleto Shiny** | **Item Ultrarraro (máximo de 2 por partida por jogador)!** Transforma qualquer Pokémon aliado em sua versão **SHINY** (estético por enquanto, persistindo nas evoluções e desbloqueando a silhueta Shiny na Pokédex; base pronta para a futura mecânica exclusiva de Pokémon Shiny!). |
| **Ultra Ball** | **Duplicador de Pokémon:** use sobre um Pokémon aliado (custo 1–4) para gerar uma cópia exata e acelerar evoluções 2★/3★. |
| **Master Ball** | **Duplicador Supremo:** clona **qualquer** Pokémon aliado, inclusive **Lendários de Custo 5**! |

---

## 5. Economia, Loja, Alcance e Evolução
- **Abertura da Partida — Escolha das 3 Pokébolas Iniciais:** antes da Rodada 1-1 começar, uma cerimônia rápida apresenta **3 Pokébolas misteriosas** (`POKÉBOLA I`, `II`, `III`) com contagem regressiva de 10s. Internamente, o sorteio garante **3 Pokémon Comuns de espécies e tipagens totalmente distintas entre si**, mas isso fica oculto para o jogador — a escolha é 100% surpresa, revelando o Pokémon, sua categoria e tipagem somente quando a Pokébola explode aberta!
- **Pool Compartilhado (Estilo TFT):** Cada espécie tem um número finito de cópias na bolsa (22 para Custo 1, 18 para Custo 2, 14 para Custo 3, 10 para Custo 4 e 8 para Custo 5), seguindo puramente as probabilidades da loja por Nível.
- **Alcance Tático Real por Categoria:**
  - **Atiradores (`Pikachu`, `Zubat`, `Zapdos`) e Magos de Longo Alcance (`Abra`, `Magnemite`, `Articuno`, `Mewtwo`):** alcance **5 casas** — atingem imediatamente a linha de frente inimiga parados na última fileira, movimentando-se depois conforme os tanques caem.
  - **Magos de Médio Alcance (`Charmander`, `Oddish`, `Gastly`, `Mew`, `Moltres`):** alcance **4 casas** (`Dratini`: 3 casas).
  - **Tanques e Lutadores Corpo a Corpo:** alcance **1 casa** (`Bulbasaur`: 2 casas).
- **Posicionamento Tático & Sinergias de Fileira:**
  - Não existe bônus gratuito apenas por casa: quem está na frente tanca **naturalmente** por proximidade, maior HP/Armadura base e geração de PP ao receber golpes.
  - **Sinergias Posicionais:** ativar **Lutador (2/4)** ou **Pedra (2/4)** fortalece as **2 fileiras da frente** com Armadura, HP e Escudo Rochoso (iluminando os hexágonos frontais na arena 3D!); ativar **Psíquico (2/4)** fortalece as **2 fileiras de trás** com Poder de Habilidade e Escudo Psíquico.
- **Ouro base:** 5 ouro/rodada (4 nas rodadas 1-1 a 1-3).
- **Juros:** +1 ouro para cada 10 ouro guardados (máximo +5 em 50 ouro).
- **Sequência (Streak):** 2–3 (+1), 4 (+2), 5+ (+3) vitórias ou derrotas seguidas.
- **Nível do Treinador (1 a 8):** Define quantos Pokémon podem entrar em campo simultaneamente e as probabilidades de custo na loja.
- **Evolução (Estrelas) & Escala Dinâmica:**
  - Números base enxutos (HP ~235–560, ATK ~24–58, Armadura ~9–26) para que evoluções, sinergias e itens tenham impacto nítido e combates sejam rápidos.
  - **3× Estágio 1 (1★) → Estágio 2 (2★)** (`1.65× HP` e `1.65× ATK` + sprite evoluído).
  - **3× Estágio 2 (2★) → Estágio 3 (3★)** (`2.55× HP` e `2.65× ATK` + forma final ou **Forma Shiny Suprema** com aura dourada).
  - **Tipagem Dinâmica por Evolução:** evoluir para 3★ desbloqueia novos tipos fiéis à franquia em tempo real — **Charmander/Charmeleon (`Fogo`) ➔ Charizard (`Fogo / Voador`)**, **Poliwag/Poliwhirl (`Água`) ➔ Poliwrath (`Água / Lutador`)**, **Nidoran♂/Nidorino (`Veneno`) ➔ Nidoking (`Veneno / Pedra`)** e **Dratini/Dragonair (`Dragão`) ➔ Dragonite (`Dragão / Voador`)**!
  - **⚡ Frenesi (Overtime após 18s de combate):** `+85% Vel. Ataque`, `+55% Dano` e `-55% Curas`, garantindo que batalhas de tanques no late game sempre terminem com ritmo dinâmico.
- **Usabilidade de Posicionamento (Pegar & Trocar):**
  - **Clique 1** em qualquer Pokémon (Tabuleiro ou Banco) pega o Pokémon no cursor com sprite flutuante; **Clique 2** posiciona em casa vazia ou **substitui automaticamente** outro Pokémon (inclusive Banco ⇄ Tabuleiro). Botão direito ou `Esc` cancela.

---

## 6. Elenco de Kanto (35 Pokémon Jogáveis — Pontes de Composições para 8 Jogadores)
Elenco expandido com **35 linhas evolutivas da 1ª Geração** (9 de Custo 1, 9 de Custo 2, 7 de Custo 3, 5 de Custo 4 e 5 de Custo 5), incluindo pontes de tipagem dupla/tripla para diversificar composições em lobbies de 8 jogadores:
- **Novos Custo 1 (+3):** **Vulpix → Ninetales** (`Fogo` / 3★ `Fogo + Psíquico`, Atirador), **Tentacool → Tentacruel** (`Água / Veneno`, Mago), **Mankey → Primeape** (`Lutador`, Lutador).
- **Novos Custo 2 (+3):** **Exeggcute → Exeggutor** (`Grama / Psíquico`, Atirador — desbloqueia Grama 3!), **Slowpoke → Slowbro** (`Água / Psíquico`, Tanque), **Rhyhorn → Rhydon** (`Pedra / Lutador`, Tanque).
- **Novos Custo 3 (+3):** **Omanyte → Omastar** (`Água / Pedra`, Atirador), **Electabuzz** (`Elétrico / Lutador`, Lutador single-target), **Magmar** (`Fogo / Lutador`, Mago).
- **Novos Custo 4 (+2):** **Aerodactyl** (`Pedra / Voador`, Atirador), **Lapras** (`Água / Psíquico`, Tanque).
- **Novo Custo 5 (+1):** **Gyarados** (`Água / Voador / Dragão`, Lutador — ativa a nova sinergia **Dragão (2)** junto com Dratini/Dragonite!).
- **Sinergias Expandidas:** **Pedra (2 / 4)**, **Lutador (2 / 4)**, **Psíquico (2 / 4)** e nova sinergia **Dragão (2)** (`+24 Armadura e +25% AP para Dragões`).

| Custo | Raridade | Pokémon (1★ → 2★ → 3★) | Tipos (Sinergias) | Habilidade Especial |
| :---: | :--- | :--- | :--- | :--- |
| **1** | Comum | **Pikachu** → Raichu → Raichu ★ | Elétrico | *Choque do Trovão* (dano + atordoamento) |
| **1** | Comum | **Nidoran♂** → Nidorino → Nidoking | Veneno / Terra | *Chifre Tóxico* (dano físico + veneno) |
| **1** | Comum | **Zubat** → Golbat → Golbat ★ | Veneno / Voador | *Suga-Vidas* (dano + roubo de vida) |
| **1** | Comum | **Geodude** → Graveler → Golem | Pedra / Terra | *Defesa Rochosa* (escudo + dano em área) |
| **1** | Comum | **Poliwag** → Poliwhirl → Poliwrath | Água / Lutador | *Soco Bolha* (dano + escudo leve) |
| **1** | Comum | **Oddish** → Gloom → Vileplume | Grama / Veneno | *Pólen Curativo* (cura aliados próximos + veneno) |
| **2** | Incomum | **Charmander** → Charmeleon → Charizard | Fogo / Voador | *Lança-Chamas* (cone/área flamejante) |
| **2** | Incomum | **Squirtle** → Wartortle → Blastoise | Água | *Hidro Bomba* (rajada de água + escudo) |
| **2** | Incomum | **Bulbasaur** → Ivysaur → Venusaur | Grama / Veneno | *Raio Solar* (dano mágico + cura própria) |
| **2** | Incomum | **Abra** → Kadabra → Alakazam | Psíquico | *Psíquico* (alto dano mágico no alvo mais forte) |
| **2** | Incomum | **Machop** → Machoke → Machamp | Lutador | *Golpe Cruzado* (dano físico pesado) |
| **3** | Raro | **Gastly** → Haunter → Gengar | Fantasma / Veneno | *Bola Sombria* (dano explosivo em área) |
| **3** | Raro | **Growlithe** → Arcanine → Arcanine ★ | Fogo | *Velocidade Extrema* (investida flamejante + vel. ataque) |
| **3** | Raro | **Magnemite** → Magneton → Magneton ★ | Elétrico / Pedra | *Canhão Relâmpago* (raio em cadeia em 3 inimigos) |
| **3** | Raro | **Scyther** → Scyther Elite → Scyther ★ | Voador / Lutador | *Corte Aéreo* (múltiplos golpes críticos rápidos) |
| **4** | Mítico / Elite | **Mew** (1★ → 2★ → Mew ★) | Psíquico / Mítico | *Gênese Psíquica* (dano em área + cura aliados) |
| **4** | Mítico / Elite | **Dratini** → Dragonair → Dragonite | Dragão / Voador | *Fúria do Dragão* (meteoro em área) |
| **4** | Mítico / Elite | **Snorlax** (1★ → 2★ → Snorlax ★) | Pedra / Lutador *(Tanque)* | *Descanso Pesado* (cura massiva + impacto em área) |
| **5** | Lendário | **Articuno** (→ Articuno ★) | Água / Voador / Lendário | *Nevasca* (dano global congelante + slow/stun) |
| **5** | Lendário | **Zapdos** (→ Zapdos ★) | Elétrico / Voador / Lendário | *Trovão Tempestuoso* (raios múltiplos em 4 alvos) |
| **5** | Lendário | **Moltres** (→ Moltres ★) | Fogo / Voador / Lendário | *Ataque do Céu* (explosão solar em área) |
| **5** | Lendário | **Mewtwo** (→ Mewtwo ★) | Psíquico / Lendário | *Golpe Psíquico* (onda devastadora em vários alvos) |

---

## 7. Sinergias de Tipos (Kanto)
- **Fogo (2 / 4):** +20% / +45% Poder de Habilidade e queimadura ao atingir.
- **Água (2 / 4):** +4 / +9 PP extra por segundo para o time de Água.
- **Grama (2 / 4):** Regenera 3% / 7% do HP máximo a cada 2 segundos.
- **Elétrico (2 / 4 — Ricochete com Dissipação):** Todos os Pokémon Elétricos (*Pikachu, Voltorb, Magnemite, Zapdos*) atacam exclusivamente **1 alvo** por si só; com **2 Elétricos**, ataques e habilidades ricocheteiam para **+1 alvo próximo** com **55% do dano** (+12% Vel. Atq); com **4 Elétricos**, saltam em cadeia para **até +3 alvos** (**80% → 65% → 50%**) + **25% Vel. Atq**!
- **Sistema de Climas da Partida (bônus sutis de ~5–8% + atmosfera 3D):**
  - **💨 Ventos de Kanto** (*Voador/Dragão*), **☀️ Sol Forte** (*Fogo/Grama*), **🌧️ Chuva de Cerulean** (*Água/Elétrico*), **🏜️ Tempestade de Areia** (*Pedra/Lutador*), **🌫️ Névoa de Lavender** (*Fantasma/Psíquico/Veneno*) e **❄️ Brisa Glacial** (*Água/Mítico/Lendário*).
- **Linha do Tempo & Marcos de Estágio (Insígnias de Ginásio):**
  - Barra de timeline no topo mostrando os próximos encontros (`🌿 PvE`, `⚔️ Duelo`, `🏅 Marco de Insígnia` em 2-1, 3-1 e 4-1 com escolha de 1 de 3 benefícios/Mudança Climática, e `👑 Chefe PvE`).
- **Veneno (2 / 4 / 6):** Exclusividade de sinergia! Ataques básicos (como o *Espinho Venenoso* do Zubat) e habilidades de Pokémon Venenosos só aplicam envenenamento contínuo quando a sinergia **Veneno** está ativa (+1 / +2 / +4 acúmulos por golpe).
- **Controle de Grupo — Enraizamento (`Root / PRESO!`):** Habilidades como **Vinhas Espinhosas** do *Bulbasaur / Ivysaur / Venusaur* brotam plantas espinhosas 3D do chão e **prendem os inimigos no lugar** (sem poder andar até sua linha de trás — no **Venusaur 3★** a área dobra e dura ainda mais!).
- **Voador (2 / 4 / 6):** +15% / +30% / +45% Esquiva e +15% Velocidade de Ataque.
- **Psíquico (2 / 4):** Escudo inicial (150 / 350 HP) + Poder de Habilidade bônus.
- **Pedra / Terra (2 / 4):** +30 / +70 Armadura para resistir na linha de frente.
- **Lutador (2 / 4):** +20% / +45% Dano de Ataque e +150 / +350 HP.
- **Lendário (1 / 2 / 3):** Aura épica que concede +10% / +20% / +35% em HP, ATK e AP dos Lendários.

---

## 7.5. Ritmo de Combate, Balanceamento de Raridades e Animações por Estado
- **Ritmo Médio Equilibrado (~14–22s):** HP base reforçado, escala de estrelas mais contida no dano (`2★: 1.5x ATK / 1.45x Skill`, `3★: 2.2x ATK / 2.15x Skill`), Frenesi ativado aos **25s** e **Veneno** aplicando dano contínuo (`☠️`) a cada **0.85s** com bônus de `% HP máx`, bolhas tóxicas 3D e contador de acúmulos (`☠N`) na barra de vida.
- **Raros (3g), Míticos (4g) e Lendários (5g):** Dano reduzido proporcionalmente para evitar limpezas instantâneas. **Mewtwo** inicia com **0/115 PP**, exigindo proteção da linha de frente antes de liberar *Golpe Psíquico*.
- **Animações por Estado (`board3d.ts`):**
  - **Preparação (Parado):** respiração calma e suave, pés e sombra ancorados no hex.
  - **Caminhando:** deslocamento fluido com passos saltitados, gingado alternado, compressão/alongamento e poeira leve no chão.
  - **Atacando:** diferenciação clara entre **Corpo a Corpo** (recuo de impulso → investida explosiva → retorno) e **À Distância** (mira com brilho elemental → coice para trás no disparo → recuperação).
  - **Golpe Especial (Cast):** levitação com carga de energia, aura ampliada, impulso/coice de liberação e pouso com impacto (sombra encolhe no chão conforme a altura).
- **Proporções Reais de Kanto & Pisos de Estrela (`sprites.ts`, `board3d.ts`):**
  - Escala fiel por espécie sem achatamento de asas largas: **Gyarados** e as **Aves Lendárias (Moltres, Articuno, Zapdos)** ocupam o topo da hierarquia visual, seguidos por gigantes (Dragonite, Snorlax, Mewtwo, Charizard), evoluções médias (Vileplume, Golbat) e formas iniciais compactas.
  - **Destaque de Piso por Estrela:** o hexágono exato sob os pés de Pokémon **2★** brilha em **Prata metálico**, e sob Pokémon **3★** brilha em **Dourado**, tanto na preparação quanto acompanhando cada passo em combate.
- **Timer de Preparação, Botão Lutar (Singleplayer) & Notificações de Pokébolas (`app.ts`, `audio.ts`):**
  - **Botão `⚔️ Lutar` (e atalho Espaço):** protegido por flag `isMultiplayer`, funcionando exclusivamente no modo Singleplayer para adiantar a batalha (no Multiplayer futuro o cronômetro sincronizado será obrigatório).
  - **Timer em Destaque:** medidor maior com números tabulares (`18px`) e barra de progresso contínua mudando de ciano/verde → âmbar (≤8s) → vermelho pulsante (≤4s).
  - **Pop-ups Laterais de Pokébolas (Esquerda) + Sons por Raridade:** sempre que o jogador recebe `+1 Poké Bola`, `+1 Great Ball`, `+1 Ultra Ball` ou `+1 Master Ball`, surge um banner animado ao lado da Mochila com emblema estilizado e fanfarra sonora distinta por raridade — com destaque extravagante prismático (`★ ITEM LENDÁRIO ★`, raios giratórios e fanfarra multi-vozes) para a **Master Ball**.
- **Treinador 3D Personalizável & Espionagem de Tabuleiros (Estilo TFT — `trainer3d.ts`, `screens.ts`, `board3d.ts`):**
  - **Estúdio 3D no Hub (`🎨 Personalizar Treinador`):** modelo 3D cel-shaded inspirado em *Pokémon Legends: Arceus* / Nintendo Switch (sombreamento anime em 3 faixas + contorno escuro estilizado, cabeça com maxilar esculpido, olhos ovais expressivos que piscam, lenço vermelho esvoaçante, mangas dobradas e pose de arremesso de Pokébola), com **Personagem Masculino e Feminino** (silhuetas e detalhes faciais distintos: casaco atlético reto vs túnica acinturada em camadas), **4 cortes de cabelo** (`Repicado`, `Franja`, `Longo`, `Rabo`), **Acessórios** (`Bandana`, `Boné`, `Viseira`, `Nenhum`) com encaixe modular sem *clipping* (cabelo nunca transpassa o boné/bandana e vice-versa), além de **Cor da Pele**, **Cor do Cabelo** e **Cor da Roupa**.
  - **Card do Treinador 3D & Reações de Fim de Rodada:** no canto inferior esquerdo, exibe Nome, Nível e HP. Ao **vencer** a rodada, o Treinador faz comemoração com olhos `^ ^`, sorriso, pulo duplo e punho com Pokébola erguida + selo `🏆 VITÓRIA!`; ao **perder e tomar dano**, faz expressão `> <` de recuo com luz vermelha, tremor no card, vinheta rubra rápida nas bordas e pop-up `💥 -XX HP`.
  - **Hover na Loja & Atalhos de Teclado (TFT):** passar o mouse em qualquer carta da roleta exibe instantaneamente Tipagem, Categoria (Tanque/Lutador/Atirador/Mago), Alcance, Atributos, Skill e Evoluções sem precisar comprar. Atalhos: **`D`** (Roleta), **`F`** (Comprar XP), **`E`** (Vender Pokémon sob o cursor do mouse), **`Espaço` / `1` / `Home` / `Esc`** (Voltar ao seu tabuleiro ao espiar rivais).
  - **Placar de Treinadores Destacado & Scouting (Espiar Tabuleiro):** lista lateral direita reforçada com posição (`#1`–`#8`), borda dourada/esmeralda + badge **`VOCÊ`** para identificar o jogador imediatamente, e clique em qualquer adversário para **visitar o tabuleiro 3D dele** e visualizar **as sinergias dele** no painel esquerdo (retornando às suas sinergias somente ao voltar para o seu tabuleiro).

---

## 8. Estética GBA + Cortes de Anime (Cut-Ins)
- **Visual do Campo:** Paleta inspirada em **Pokémon FireRed/LeafGreen (GBA)**, sprites pixel art nítidos (`image-rendering: pixelated`), bordas de caixa de diálogo clássicas e efeitos sonoros chiptune via Web Audio API.
- **Player de Cortes de Anime:**
  - Suporta vídeos curtos `.mp4`/`.webm` colocados em `public/cutins/` (ou carregados em tempo real pelo botão **Clipes** no topo da tela).
  - Fallback embutido com animações estilo GBA/Anime (*flash* de evolução retrô + faixa diagonal *cut-in* com nome do golpe e retrato ampliado).
  - Modos configuráveis: **Todos**, **Só Evoluções e 3★/Lendários**, **Só 1ª vez na partida** ou **Desligado**.

---

## 9. Roadmap Futuro
- **v1.1:** Mais Pokémon de Kanto (Eevee com evoluções por item/sinergia, Magikarp → Gyarados, Lapras, Aerodactyl) e combinação de 2 componentes de itens igual TFT.
- **v1.2:** Carrossel compartilhado / Escolha de Ginásio (Augments estilo TFT: Insígnias de Kanto!).
- **v2.0 (Multiplayer):** Servidor Node.js + WebSocket reutilizando `src/engine/`, salas privadas com código para jogar com amigos e matchmaking.
