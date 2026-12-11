# ⚔️ Poké Tactics

Um jogo de estratégia tática estilo **Auto Battler (TFT)** no universo Pokémon, construído para web com renderização 3D em **Three.js**, motor de física **Rapier3D**, animações com **Tween.js** e lógica desacoplada em **TypeScript**.

---

## ✨ Principais Funcionalidades

- **Arena Tática Hexagonal 3D:** Tabuleiro hexagonal interativo com renderização 3D (`board3d.ts`), canvas auxiliar (`boardCanvas.ts`), treinadores em 3D (`trainer3d.ts`) e efeitos visuais de habilidades (`vfx3d.ts`).
- **Sistema de Combate Automatizado:** Simulação completa de turnos e rodadas em tempo real (`combat.ts` e `game.ts`) com posicionamento tático em grade hexagonal (`hex.ts`).
- **Sinergias, Clima e Eventos:**
  - Composição de equipes baseada em tipos e classes (`synergies.ts` e `pokemon.ts`).
  - Sistema dinâmico de condições climáticas (`weather.ts`) e eventos de partida (`events.ts`).
  - Equipamentos e itens combináveis para fortalecer unidades (`items.ts`).
- **Oponentes Controlados por IA:** Bots com lógica de tomada de decisão para compra, posicionamento e economia (`bots.ts`).
- **Apresentação Audiovisual:** Cut-ins animados para habilidades especiais (`cutinPlayer.ts` e `public/cutins/`), sprites e trilha/efeitos sonoros (`audio.ts`).
- **Perfil de Jogador e Balanceamento:** Sistema de progressão/perfil (`profile.ts`) e script dedicado para auditoria de balanceamento (`scripts/balance_audit.ts`).

---

## 🛠️ Tecnologias Utilizadas

- **[TypeScript](https://www.typescriptlang.org/)** — Tipagem estática para engine, dados e UI.
- **[Vite](https://vitejs.dev/)** — Bundler e servidor de desenvolvimento rápido.
- **[Three.js](https://threejs.org/)** — Renderização gráfica 3D da arena, treinadores e VFX.
- **[Rapier3D (`@dimforge/rapier3d-compat`)](https://rapier.rs/)** — Simulação física em WebAssembly.
- **[Tween.js (`@tweenjs/tween.js`)](https://github.com/tweenjs/tween.js/)** — Interpolação e animações fluidas de combate e interface.
- **HTML5 & CSS3** — Telas de menu, HUD e estilização responsiva (`src/styles/`).

---

## 🚀 Como Rodar o Jogo Localmente

### 1. Pré-requisitos

Antes de começar, verifique se você possui as seguintes ferramentas instaladas na sua máquina:

- **[Git](https://git-scm.com/)** — Para clonar o repositório.
- **[Node.js](https://nodejs.org/)** (versão **18 ou superior** recomendada) — Inclui o gerenciador de pacotes **npm**.
- **Navegador moderno com suporte a WebGL e WebAssembly** (Chrome, Edge, Firefox ou Brave atualizados) — Necessário para a renderização 3D (Three.js) e física (Rapier3D).

Você pode conferir se o Node e o npm estão instalados executando no terminal:

```bash
node -v
npm -v
