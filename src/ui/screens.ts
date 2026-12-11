import {
  getPokemonRole,
  getPokemonTypes,
  getUnlockedFinalTypes,
  POKEMON_MAP,
  SHOP_POOL_SPECIES,
} from '../data/pokemon';
import {
  HAIR_COLOR_PRESETS,
  OUTFIT_COLOR_PRESETS,
  profileStore,
  SKIN_TONE_PRESETS,
  TrainerGender,
  TrainerHairStyle,
  TrainerHatStyle,
} from '../data/profile';
import { SYNERGY_MAP, TYPE_COLORS } from '../data/synergies';
import { CostTier, SkillTargetMode, UnitRole } from '../data/types';
import { WEATHER_LIST } from '../data/weather';
import { retroAudio } from './audio';
import { getGbaSpriteUrl } from './sprites';
import { Trainer3DPreview } from './trainer3d';

const ROLE_ICON: Record<UnitRole, string> = {
  Tanque: '🛡️',
  Lutador: '⚔️',
  Atirador: '🎯',
  Mago: '✨',
};

export type AppScreen = 'login' | 'hub' | 'pokedex' | 'trainer' | 'game';

export interface ScreenNavigator {
  goTo: (screen: AppScreen) => void;
}

// =========================================================
// 1. TELA INICIAL / LOGIN
// =========================================================
export function mountLoginScreen(root: HTMLElement, nav: ScreenNavigator): void {
  let mode: 'login' | 'register' = 'login';
  let errorMsg = '';

  const render = () => {
    const savedUsers = profileStore.getSavedUsernames();
    root.innerHTML = `
      <div class="screen-shell login-screen">
        <div class="screen-bg-decor">
          <div class="bg-pokeball-ring"></div>
          <img class="pixel-sprite float-mon fm-1" src="${getGbaSpriteUrl(6)}" alt="Charizard" />
          <img class="pixel-sprite float-mon fm-2" src="${getGbaSpriteUrl(9)}" alt="Blastoise" />
          <img class="pixel-sprite float-mon fm-3" src="${getGbaSpriteUrl(25)}" alt="Pikachu" />
          <img class="pixel-sprite float-mon fm-4" src="${getGbaSpriteUrl(150)}" alt="Mewtwo" />
        </div>

        <div class="login-card">
          <div class="hero-logo">
            <div class="hero-kicker">AUTO-BATTLER 3D • ERA GBA</div>
            <h1 class="hero-title">POKÉ<span>TACTICS</span></h1>
            <div class="hero-region">LIGA DE KANTO</div>
          </div>

          <div class="auth-tabs">
            <button class="auth-tab ${mode === 'login' ? 'active' : ''}" id="tab-login">🔑 Entrar</button>
            <button class="auth-tab ${mode === 'register' ? 'active' : ''}" id="tab-register">✨ Criar Conta</button>
          </div>

          <form class="auth-form" id="auth-form">
            <label class="field-group">
              <span>Nome do Treinador</span>
              <input
                type="text"
                id="input-username"
                placeholder="Ex.: Red, Ash, Misty..."
                maxlength="20"
                autocomplete="username"
                required
              />
            </label>
            <label class="field-group">
              <span>Senha <small>(para salvar sua Pokédex e histórico)</small></span>
              <input
                type="password"
                id="input-password"
                placeholder="Digite sua senha"
                maxlength="32"
                autocomplete="${mode === 'login' ? 'current-password' : 'new-password'}"
              />
            </label>

            ${errorMsg ? `<div class="auth-error">⚠️ ${errorMsg}</div>` : ''}

            <button type="submit" class="btn-hero btn-hero-primary">
              ${mode === 'login' ? '⚡ Entrar na Liga' : '🌟 Registrar Treinador'}
            </button>
          </form>

          ${
            savedUsers.length > 0 && mode === 'login'
              ? `
              <div class="saved-accounts">
                <span>Contas salvas neste navegador:</span>
                <div class="saved-chips">
                  ${savedUsers
                    .map(
                      (u) =>
                        `<button type="button" class="saved-chip" data-fill-user="${u}">🧢 ${u}</button>`
                    )
                    .join('')}
                </div>
              </div>
            `
              : ''
          }

          <div class="auth-divider"><span>OU</span></div>

          <button type="button" class="btn-hero btn-hero-guest" id="btn-guest">
            🎮 Jogar sem Login (Modo Convidado)
          </button>
          <p class="guest-note">
            Com login, sua <strong>Pokédex</strong>, <strong>Shinies</strong> e estatísticas ficam salvos automaticamente no seu perfil.
          </p>
        </div>
      </div>
    `;

    root.querySelector('#tab-login')?.addEventListener('click', () => {
      mode = 'login';
      errorMsg = '';
      retroAudio.play('click');
      render();
    });
    root.querySelector('#tab-register')?.addEventListener('click', () => {
      mode = 'register';
      errorMsg = '';
      retroAudio.play('click');
      render();
    });

    root.querySelectorAll<HTMLButtonElement>('[data-fill-user]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = root.querySelector('#input-username') as HTMLInputElement | null;
        if (input) {
          input.value = btn.dataset.fillUser!;
          (root.querySelector('#input-password') as HTMLInputElement | null)?.focus();
        }
      });
    });

    root.querySelector('#auth-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = (root.querySelector('#input-username') as HTMLInputElement).value;
      const password = (root.querySelector('#input-password') as HTMLInputElement).value;

      const res =
        mode === 'login'
          ? profileStore.login(username, password)
          : profileStore.register(username, password);

      if (!res.ok) {
        errorMsg = res.error ?? 'Erro ao autenticar.';
        render();
        return;
      }
      retroAudio.play('victory');
      nav.goTo('hub');
    });

    root.querySelector('#btn-guest')?.addEventListener('click', () => {
      profileStore.loginAsGuest();
      retroAudio.play('click');
      nav.goTo('hub');
    });
  };

  render();
}

// =========================================================
// 2. TELA DE SELEÇÃO DE MODOS (HUB)
// =========================================================
export function mountModeHubScreen(root: HTMLElement, nav: ScreenNavigator): () => void {
  const account = profileStore.currentAccount;
  if (!account) {
    nav.goTo('login');
    return () => {};
  }

  const dex = profileStore.getPokedexCounts();
  const dexPct = Math.round((dex.seenNormal / dex.total) * 100);

  root.innerHTML = `
    <div class="screen-shell hub-screen">
      <header class="hub-topbar">
        <div class="hub-brand">
          <span class="hub-logo">POKÉ<b>TACTICS</b> KANTO</span>
          <span class="hub-ver">MVP v0.5 • 3D ARENA</span>
        </div>

        <div class="hub-trainer-bar">
          <div class="trainer-pill-box">
            <div class="hub-avatar-3d" id="hub-trainer-3d"></div>
            <div>
              <div class="hub-user-name">${account.username}</div>
              <div class="hub-user-sub">
                ${account.isGuest ? 'Modo Convidado (não salvo)' : `Conta Salva • ${account.stats.wins}V / ${account.stats.matchesPlayed}J`}
              </div>
            </div>
          </div>
          <button class="btn btn-customize btn-sm" id="btn-edit-trainer">
            🎨 Personalizar Treinador
          </button>
          <button class="btn btn-glass btn-sm" id="btn-logout">
            ${account.isGuest ? '🔑 Fazer Login' : '🚪 Sair'}
          </button>
        </div>
      </header>

      <main class="hub-main">
        <div class="hub-welcome">
          <h2>SELECIONE O MODO DE JOGO</h2>
          <p>Monte sua equipe de Kanto, ative sinergias posicionais e descubra novos Pokémon e versões Shiny em batalha!</p>
        </div>

        <div class="mode-cards-grid">
          <!-- SINGLEPLAYER (DISPONÍVEL) -->
          <div class="mode-card mode-single">
            <div class="mode-badge badge-live">● DISPONÍVEL</div>
            <div class="mode-art">
              <img class="pixel-sprite mode-sprite" src="${getGbaSpriteUrl(6)}" alt="Charizard" />
              <img class="pixel-sprite mode-sprite-sm" src="${getGbaSpriteUrl(25)}" alt="Pikachu" />
            </div>
            <h3>SINGLEPLAYER</h3>
            <p class="mode-sub">Liga de Kanto vs 7 Treinadores IA</p>
            <ul class="mode-perks">
              <li>🌿 Rodadas iniciais contra Caterpie, Rattata e Pidgey</li>
              <li>⚔️ 7 Líderes & Rivais de Kanto em arena 3D</li>
              <li>📖 Cadastra Pokémon & Shinies na Pokédex ao vê-los</li>
            </ul>
            <button class="btn-hero btn-hero-primary" id="btn-play-single">
              ⚔️ JOGAR SINGLEPLAYER
            </button>
          </div>

          <!-- MULTIPLAYER (EM BREVE) -->
          <div class="mode-card mode-multi locked">
            <div class="mode-badge badge-soon">🔒 EM BREVE</div>
            <div class="mode-art">
              <img class="pixel-sprite mode-sprite locked-art" src="${getGbaSpriteUrl(150)}" alt="Mewtwo" />
              <img class="pixel-sprite mode-sprite-sm locked-art" src="${getGbaSpriteUrl(149)}" alt="Dragonite" />
            </div>
            <h3>MULTIPLAYER</h3>
            <p class="mode-sub">Arena Online • 8 Jogadores</p>
            <ul class="mode-perks">
              <li>🌐 Salas privadas com código para jogar com amigos</li>
              <li>🏆 Fila ranqueada da Liga Índigo em tempo real</li>
              <li>🔄 Motor de combate já preparado para servidor</li>
            </ul>
            <button class="btn-hero btn-hero-locked" disabled>
              🔒 MULTIPLAYER EM BREVE
            </button>
          </div>

          <!-- POKÉDEX DO JOGO -->
          <div class="mode-card mode-dex">
            <div class="mode-badge badge-dex">📖 COLEÇÃO DO JOGO</div>
            <div class="mode-art">
              <img class="pixel-sprite mode-sprite" src="${getGbaSpriteUrl(151)}" alt="Mew" />
              <img class="pixel-sprite mode-sprite-sm" src="${getGbaSpriteUrl(26, true)}" alt="Raichu Shiny" />
            </div>
            <h3>POKÉDEX KANTO</h3>
            <p class="mode-sub">Tipagens, Ataques & Silhuetas Shiny</p>
            <div class="dex-progress-box">
              <div class="dex-prog-row">
                <span>Descobertos</span>
                <strong>${dex.seenNormal} / ${dex.total} (${dexPct}%)</strong>
              </div>
              <div class="dex-prog-bar"><div class="dex-prog-fill" style="width:${dexPct}%"></div></div>
              <div class="dex-prog-row shiny-row">
                <span>✨ Versões Shiny</span>
                <strong>${dex.seenShiny} / ${dex.total}</strong>
              </div>
            </div>
            <button class="btn-hero btn-hero-dex" id="btn-open-dex">
              📖 ABRIR POKÉDEX
            </button>
          </div>
        </div>
      </main>
    </div>
  `;

  const hubAvatarHost = root.querySelector('#hub-trainer-3d') as HTMLElement | null;
  let hubPreview: Trainer3DPreview | null = null;
  if (hubAvatarHost) {
    hubPreview = new Trainer3DPreview(hubAvatarHost, {
      width: 50,
      height: 50,
      appearance: profileStore.getTrainerAppearance(),
      portraitFocus: true,
    });
  }

  root.querySelector('#btn-edit-trainer')?.addEventListener('click', () => {
    retroAudio.play('click');
    nav.goTo('trainer');
  });

  root.querySelector('#btn-play-single')?.addEventListener('click', () => {
    retroAudio.play('victory');
    nav.goTo('game');
  });

  root.querySelector('#btn-open-dex')?.addEventListener('click', () => {
    retroAudio.play('click');
    nav.goTo('pokedex');
  });

  root.querySelector('#btn-logout')?.addEventListener('click', () => {
    profileStore.logout();
    retroAudio.play('click');
    nav.goTo('login');
  });

  return () => {
    hubPreview?.dispose();
    hubPreview = null;
  };
}

// =========================================================
// 2.5. ESTÚDIO DE PERSONALIZAÇÃO DO TREINADOR 3D
// =========================================================
export function mountTrainerStudioScreen(root: HTMLElement, nav: ScreenNavigator): () => void {
  const account = profileStore.currentAccount;
  if (!account) {
    nav.goTo('login');
    return () => {};
  }

  let appearance = profileStore.getTrainerAppearance();

  root.innerHTML = `
    <div class="screen-shell trainer-studio-screen">
      <header class="dex-header trainer-studio-header">
        <div class="dex-header-left">
          <button class="btn btn-glass btn-sm" id="btn-studio-back">← Voltar ao Hub</button>
          <div class="dex-title-wrap">
            <span class="dex-led studio-led"></span>
            <h1>PERSONALIZAR TREINADOR 3D</h1>
          </div>
        </div>
        <div class="dex-header-stats">
          <span class="dex-stat-chip">🧢 <strong>${account.username}</strong></span>
        </div>
      </header>

      <main class="studio-main">
        <section class="studio-stage-panel">
          <div class="studio-stage-kicker">ARRASTE PARA GIRAR 360° • MODELO 3D KANTO</div>
          <div class="studio-3d-host" id="studio-3d-host"></div>
          <div class="studio-stage-actions">
            <button class="btn btn-glass btn-sm" id="btn-rot-left">⟲ Girar</button>
            <button class="btn btn-glass btn-sm" id="btn-emote">🎉 Comemorar</button>
            <button class="btn btn-glass btn-sm" id="btn-rot-right">Girar ⟳</button>
          </div>
        </section>

        <section class="studio-controls-panel">
          <div class="studio-group">
            <div class="studio-group-head">
              <h3>👤 PERSONAGEM</h3>
            </div>
            <div class="hat-options hat-options-2" id="gender-options">
              ${(
                [
                  { id: 'male', label: '👦 Masculino' },
                  { id: 'female', label: '👧 Feminino' },
                ] as { id: TrainerGender; label: string }[]
              )
                .map(
                  (g) => `
                  <button class="hat-btn ${(appearance.gender ?? 'male') === g.id ? 'active' : ''}" data-gender="${g.id}">
                    ${g.label}
                  </button>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="studio-group">
            <div class="studio-group-head">
              <h3>🎨 COR DA PELE</h3>
              <input type="color" id="picker-skin" class="studio-color-input" value="${appearance.skinColor}" title="Escolher cor livre" />
            </div>
            <div class="swatch-grid" id="swatches-skin">
              ${SKIN_TONE_PRESETS.map(
                (p) => `
                  <button
                    class="color-swatch ${appearance.skinColor.toLowerCase() === p.hex.toLowerCase() ? 'active' : ''}"
                    data-skin="${p.hex}"
                    style="background:${p.hex}"
                    title="${p.name}"
                  ></button>
                `
              ).join('')}
            </div>
          </div>

          <div class="studio-group">
            <div class="studio-group-head">
              <h3>💇 COR DO CABELO</h3>
              <input type="color" id="picker-hair" class="studio-color-input" value="${appearance.hairColor}" title="Escolher cor livre" />
            </div>
            <div class="swatch-grid" id="swatches-hair">
              ${HAIR_COLOR_PRESETS.map(
                (p) => `
                  <button
                    class="color-swatch ${appearance.hairColor.toLowerCase() === p.hex.toLowerCase() ? 'active' : ''}"
                    data-hair="${p.hex}"
                    style="background:${p.hex}"
                    title="${p.name}"
                  ></button>
                `
              ).join('')}
            </div>
          </div>

          <div class="studio-group">
            <div class="studio-group-head">
              <h3>🧥 COR DA ROUPA & BONÉ</h3>
              <input type="color" id="picker-outfit" class="studio-color-input" value="${appearance.outfitColor}" title="Escolher cor livre" />
            </div>
            <div class="swatch-grid" id="swatches-outfit">
              ${OUTFIT_COLOR_PRESETS.map(
                (p) => `
                  <button
                    class="color-swatch ${appearance.outfitColor.toLowerCase() === p.hex.toLowerCase() ? 'active' : ''}"
                    data-outfit="${p.hex}"
                    style="background:${p.hex}"
                    title="${p.name}"
                  ></button>
                `
              ).join('')}
            </div>
          </div>

          <div class="studio-group">
            <div class="studio-group-head">
              <h3>✂️ CORTE DE CABELO</h3>
            </div>
            <div class="hat-options hat-options-4" id="hairstyle-options">
              ${(
                [
                  { id: 'spiky', label: '⚡ Repicado' },
                  { id: 'swept', label: '🌊 Franja' },
                  { id: 'long', label: '✨ Longo' },
                  { id: 'ponytail', label: '🎀 Rabo' },
                ] as { id: TrainerHairStyle; label: string }[]
              )
                .map(
                  (hs) => `
                  <button class="hat-btn ${(appearance.hairStyle ?? 'spiky') === hs.id ? 'active' : ''}" data-hairstyle="${hs.id}">
                    ${hs.label}
                  </button>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="studio-group">
            <div class="studio-group-head">
              <h3>🧢 ACESSÓRIO DE CABEÇA</h3>
            </div>
            <div class="hat-options hat-options-4" id="hat-options">
              ${(
                [
                  { id: 'bandana', label: '🧣 Bandana' },
                  { id: 'cap', label: '🧢 Boné' },
                  { id: 'visor', label: '🕶️ Viseira' },
                  { id: 'none', label: '✨ Nenhum' },
                ] as { id: TrainerHatStyle; label: string }[]
              )
                .map(
                  (h) => `
                  <button class="hat-btn ${appearance.hatStyle === h.id ? 'active' : ''}" data-hat="${h.id}">
                    ${h.label}
                  </button>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="studio-footer-btns">
            <button class="btn btn-glass" id="btn-random-style">🎲 Estilo Aleatório</button>
            <button class="btn-hero btn-hero-primary" id="btn-save-trainer">💾 SALVAR E VOLTAR</button>
          </div>
        </section>
      </main>
    </div>
  `;

  const host = root.querySelector('#studio-3d-host') as HTMLElement;
  const preview = new Trainer3DPreview(host, {
    width: 340,
    height: 360,
    appearance,
    interactive: true,
    showPedestal: true,
  });

  const syncUi = () => {
    preview.setAppearance(appearance);
    const pSkin = root.querySelector('#picker-skin') as HTMLInputElement;
    const pHair = root.querySelector('#picker-hair') as HTMLInputElement;
    const pOut = root.querySelector('#picker-outfit') as HTMLInputElement;
    if (pSkin) pSkin.value = appearance.skinColor;
    if (pHair) pHair.value = appearance.hairColor;
    if (pOut) pOut.value = appearance.outfitColor;

    root.querySelectorAll<HTMLButtonElement>('[data-skin]').forEach((b) =>
      b.classList.toggle('active', b.dataset.skin!.toLowerCase() === appearance.skinColor.toLowerCase())
    );
    root.querySelectorAll<HTMLButtonElement>('[data-hair]').forEach((b) =>
      b.classList.toggle('active', b.dataset.hair!.toLowerCase() === appearance.hairColor.toLowerCase())
    );
    root.querySelectorAll<HTMLButtonElement>('[data-outfit]').forEach((b) =>
      b.classList.toggle('active', b.dataset.outfit!.toLowerCase() === appearance.outfitColor.toLowerCase())
    );
    root.querySelectorAll<HTMLButtonElement>('[data-gender]').forEach((b) =>
      b.classList.toggle('active', b.dataset.gender === (appearance.gender ?? 'male'))
    );
    root.querySelectorAll<HTMLButtonElement>('[data-hat]').forEach((b) =>
      b.classList.toggle('active', b.dataset.hat === appearance.hatStyle)
    );
    root.querySelectorAll<HTMLButtonElement>('[data-hairstyle]').forEach((b) =>
      b.classList.toggle('active', b.dataset.hairstyle === (appearance.hairStyle ?? 'spiky'))
    );
  };

  const applyChange = (patch: Partial<typeof appearance>) => {
    appearance = profileStore.updateTrainerAppearance(patch);
    syncUi();
  };

  root.querySelectorAll<HTMLButtonElement>('[data-gender]').forEach((btn) =>
    btn.addEventListener('click', () => {
      retroAudio.play('click');
      const nextGender = btn.dataset.gender as TrainerGender;
      // Ao trocar de gênero, sugere um corte característico se estiver no oposto (todos os 4 seguem livres!)
      const curHair = appearance.hairStyle ?? 'spiky';
      let nextHair: TrainerHairStyle = curHair;
      if (nextGender === 'male' && (curHair === 'long' || curHair === 'ponytail')) {
        nextHair = 'spiky';
      } else if (nextGender === 'female' && (curHair === 'spiky' || curHair === 'swept')) {
        nextHair = 'long';
      }
      applyChange({ gender: nextGender, hairStyle: nextHair });
    })
  );

  root.querySelectorAll<HTMLButtonElement>('[data-skin]').forEach((btn) =>
    btn.addEventListener('click', () => {
      retroAudio.play('click');
      applyChange({ skinColor: btn.dataset.skin! });
    })
  );
  root.querySelectorAll<HTMLButtonElement>('[data-hair]').forEach((btn) =>
    btn.addEventListener('click', () => {
      retroAudio.play('click');
      applyChange({ hairColor: btn.dataset.hair! });
    })
  );
  root.querySelectorAll<HTMLButtonElement>('[data-outfit]').forEach((btn) =>
    btn.addEventListener('click', () => {
      retroAudio.play('click');
      applyChange({ outfitColor: btn.dataset.outfit! });
    })
  );
  root.querySelectorAll<HTMLButtonElement>('[data-hat]').forEach((btn) =>
    btn.addEventListener('click', () => {
      retroAudio.play('click');
      applyChange({ hatStyle: btn.dataset.hat as TrainerHatStyle });
    })
  );
  root.querySelectorAll<HTMLButtonElement>('[data-hairstyle]').forEach((btn) =>
    btn.addEventListener('click', () => {
      retroAudio.play('click');
      applyChange({ hairStyle: btn.dataset.hairstyle as TrainerHairStyle });
    })
  );

  root.querySelector('#picker-skin')?.addEventListener('input', (e) => {
    applyChange({ skinColor: (e.target as HTMLInputElement).value });
  });
  root.querySelector('#picker-hair')?.addEventListener('input', (e) => {
    applyChange({ hairColor: (e.target as HTMLInputElement).value });
  });
  root.querySelector('#picker-outfit')?.addEventListener('input', (e) => {
    applyChange({ outfitColor: (e.target as HTMLInputElement).value });
  });

  root.querySelector('#btn-rot-left')?.addEventListener('click', () => preview.rotateBy(-0.75));
  root.querySelector('#btn-rot-right')?.addEventListener('click', () => preview.rotateBy(0.75));
  root.querySelector('#btn-emote')?.addEventListener('click', () => {
    retroAudio.play('loot_pokeball');
    preview.triggerReaction('victory');
  });

  root.querySelector('#btn-random-style')?.addEventListener('click', () => {
    retroAudio.play('reroll');
    const genders: TrainerGender[] = ['male', 'female'];
    const hats: TrainerHatStyle[] = ['bandana', 'cap', 'visor', 'none'];
    const gender = genders[Math.floor(Math.random() * genders.length)];
    const hairs: TrainerHairStyle[] =
      gender === 'male' ? ['spiky', 'swept'] : ['long', 'ponytail'];
    applyChange({
      gender,
      skinColor: SKIN_TONE_PRESETS[Math.floor(Math.random() * SKIN_TONE_PRESETS.length)].hex,
      hairColor: HAIR_COLOR_PRESETS[Math.floor(Math.random() * HAIR_COLOR_PRESETS.length)].hex,
      outfitColor: OUTFIT_COLOR_PRESETS[Math.floor(Math.random() * OUTFIT_COLOR_PRESETS.length)].hex,
      hatStyle: hats[Math.floor(Math.random() * hats.length)],
      hairStyle: hairs[Math.floor(Math.random() * hairs.length)],
    });
    preview.triggerReaction('victory');
  });

  root.querySelector('#btn-studio-back')?.addEventListener('click', () => {
    retroAudio.play('click');
    nav.goTo('hub');
  });
  root.querySelector('#btn-save-trainer')?.addEventListener('click', () => {
    retroAudio.play('victory');
    nav.goTo('hub');
  });

  return () => {
    preview.dispose();
  };
}

// =========================================================
// 3. TELA DA POKÉDEX ESPECÍFICA DO JOGO
// =========================================================
type DexFilter = 'all' | 'seen' | 'shiny' | CostTier | UnitRole;

const ROLE_TACTICAL_INFO: Record<
  UnitRole,
  { badgeClass: string; summary: string; idealPos: string }
> = {
  Tanque: {
    badgeClass: 'role-tank',
    summary: 'Segura o dano inimigo e protege a equipe (baixo dano)',
    idealPos: 'Linha de Frente (Fileiras 1–2)',
  },
  Lutador: {
    badgeClass: 'role-fighter',
    summary: 'Combate direto com pressão física e resistência média',
    idealPos: 'Linha de Frente / Flanco (Fileiras 1–2)',
  },
  Atirador: {
    badgeClass: 'role-marksman',
    summary: 'Alto dano contínuo à distância; frágil se focado',
    idealPos: 'Linha de Trás (Fileiras 3–4)',
  },
  Mago: {
    badgeClass: 'role-mage',
    summary: 'Alto impacto em habilidades mágicas e controle',
    idealPos: 'Linha de Trás (Fileiras 3–4)',
  },
};

function describeAttackDistance(range: number): {
  label: string;
  shortTag: string;
  isMelee: boolean;
} {
  if (range <= 1) {
    return { label: 'Ataque de Perto (Corpo a Corpo • 1 casa)', shortTag: '🗡️ De Perto', isMelee: true };
  }
  if (range === 2) {
    return { label: 'Curta / Média Distância (2 casas)', shortTag: '⚡ Curta Dist.', isMelee: false };
  }
  if (range === 3) {
    return { label: 'Média Distância (3 casas)', shortTag: '🏹 Média Dist.', isMelee: false };
  }
  return {
    label: `Ataque de Longe (${range} casas)`,
    shortTag: `🎯 De Longe (${range})`,
    isMelee: false,
  };
}

function describeTargetMode(mode: SkillTargetMode, radius?: number, chainCount?: number): string {
  switch (mode) {
    case 'single':
      return 'Alvo Único';
    case 'aoe':
      return `Área (raio ${radius ?? 1})`;
    case 'chain':
      return `Cadeia (${chainCount ?? 2} alvos)`;
    case 'shield_aoe':
      return `Escudo + Área (raio ${radius ?? 1})`;
    case 'self_heal_aoe':
      return `Autocura + Área (raio ${radius ?? 1})`;
    case 'ally_heal_aoe':
      return `Cura Aliados (raio ${radius ?? 2}) + Dano`;
    case 'global':
      return 'Global (todo o campo)';
  }
}

export function mountPokedexScreen(root: HTMLElement, nav: ScreenNavigator): void {
  const account = profileStore.currentAccount;
  if (!account) {
    nav.goTo('login');
    return;
  }

  let activeFilter: DexFilter = 'all';
  let selectedSpeciesId: string = SHOP_POOL_SPECIES[0].id;

  const render = () => {
    const counts = profileStore.getPokedexCounts();
    const dexMap = account.pokedex;

    const filtered = SHOP_POOL_SPECIES.filter((sp) => {
      const entry = dexMap[sp.id];
      if (activeFilter === 'all') return true;
      if (activeFilter === 'seen') return Boolean(entry?.seenNormal);
      if (activeFilter === 'shiny') return Boolean(entry?.seenShiny);
      if (
        activeFilter === 'Tanque' ||
        activeFilter === 'Lutador' ||
        activeFilter === 'Atirador' ||
        activeFilter === 'Mago'
      ) {
        return Boolean(entry?.seenNormal) && getPokemonRole(sp.id) === activeFilter;
      }
      return sp.cost === activeFilter;
    });

    if (filtered.length > 0 && !filtered.some((s) => s.id === selectedSpeciesId)) {
      selectedSpeciesId = filtered[0].id;
    }

    const selectedSp = POKEMON_MAP[selectedSpeciesId] ?? SHOP_POOL_SPECIES[0];
    const selectedEntry = dexMap[selectedSp.id];
    const isDiscovered = Boolean(selectedEntry?.seenNormal);
    const isShinyDiscovered = Boolean(selectedEntry?.seenShiny);
    const role = getPokemonRole(selectedSp.id);

    const gridHtml =
      filtered.length === 0
        ? `<div class="dex-empty">Nenhum Pokémon registrado neste filtro ainda. Jogue partidas para descobrir novos Pokémon!</div>`
        : filtered
            .map((sp) => {
              const entry = dexMap[sp.id];
              const seen = Boolean(entry?.seenNormal);
              const shinySeen = Boolean(entry?.seenShiny);
              const baseStage = sp.stages[0];
              const sprite = getGbaSpriteUrl(baseStage.dexId, false);
              const isSelected = sp.id === selectedSp.id;
              const spRole = getPokemonRole(sp.id);

              return `
                <button
                  class="dex-tile cost-${sp.cost} ${isSelected ? 'selected' : ''} ${seen ? 'discovered' : 'undiscovered'}"
                  data-dex-id="${sp.id}"
                >
                  <div class="dex-tile-top">
                    <span class="dex-cost-pill cost-text-${sp.cost}">${sp.cost}g${seen ? ` · ${ROLE_ICON[spRole]}` : ''}</span>
                    <span class="dex-shiny-flag ${shinySeen ? 'unlocked' : ''}" title="${shinySeen ? 'Shiny Registrado!' : 'Shiny não registrado'}">✨</span>
                  </div>
                  <div class="dex-tile-sprite-wrap">
                    <img
                      class="pixel-sprite dex-tile-sprite ${seen ? '' : 'silhouette-black'}"
                      src="${sprite}"
                      alt="${seen ? baseStage.name : '???'}"
                    />
                  </div>
                  <div class="dex-tile-name">${seen ? baseStage.name : '???'}</div>
                  <div class="dex-tile-sub">
                    ${
                      seen
                        ? sp.types
                            .map(
                              (t) =>
                                `<span class="mini-type" style="background:${TYPE_COLORS[t]}">${t}</span>`
                            )
                            .join('')
                        : `<span class="dex-locked-tag">${sp.rarityLabel}</span>`
                    }
                  </div>
                </button>
              `;
            })
            .join('');

    // Right Detail Panel
    let detailHtml = '';
    if (!isDiscovered) {
      const baseStage = selectedSp.stages[0];
      detailHtml = `
        <div class="dex-detail-locked">
          <div class="dex-detail-rarity cost-text-${selectedSp.cost}">
            ${selectedSp.rarityLabel.toUpperCase()} • CUSTO ${selectedSp.cost} OURO
          </div>
          <div class="dex-silhouette-stage">
            <img
              class="pixel-sprite dex-big-sprite silhouette-black"
              src="${getGbaSpriteUrl(baseStage.dexId)}"
              alt="Desconhecido"
            />
          </div>
          <h2 class="dex-detail-name">??? (NÃO DESCOBERTO)</h2>
          <p class="dex-locked-desc">
            Este Pokémon ainda não foi avistado em batalha.<br /><br />
            Jogue no modo <strong>Singleplayer</strong> — assim que ele aparecer em campo (no seu time ou no do adversário),
            sua função tática, alcance, sinergias e ataques serão <strong>registrados automaticamente</strong> na Pokédex!
          </p>
        </div>
      `;
    } else {
      const baseStage = selectedSp.stages[0];
      const normalSprite = getGbaSpriteUrl(baseStage.dexId, false);
      const shinySprite = getGbaSpriteUrl(baseStage.dexId, true);
      const roleInfo = ROLE_TACTICAL_INFO[role];
      const distInfo = describeAttackDistance(selectedSp.baseStats.range);
      const baseTypes = getPokemonTypes(selectedSp.id, 1);
      const unlocked3 = getUnlockedFinalTypes(selectedSp.id);
      const allTypes = [...baseTypes, ...unlocked3];

      const favoredWeathers = WEATHER_LIST.filter((w) =>
        allTypes.some((t) => w.favoredTypes.includes(t))
      );

      const skill = selectedSp.skill;
      const skillExtras: string[] = [];
      if (skill.shieldAmount) skillExtras.push(`🛡️ Escudo ${skill.shieldAmount}`);
      if (skill.healAmount) skillExtras.push(`💚 Cura ${skill.healAmount}`);
      if (skill.stunSeconds) skillExtras.push(`💫 Atordoa ${skill.stunSeconds}s`);
      if (skill.rootSeconds) skillExtras.push(`🌿 Prende ${skill.rootSeconds}s`);
      if (skill.applyBurn) skillExtras.push(`🔥 Queima ${skill.applyBurn}/s`);
      if (skill.attackSpeedBuff) skillExtras.push(`⚡ +${Math.round(skill.attackSpeedBuff * 100)}% Vel. Atq`);

      const hp1 = selectedSp.baseStats.hp;
      const hp2 = Math.round(hp1 * 1.7);
      const hp3 = Math.round(hp1 * 2.65);
      const atk1 = selectedSp.baseStats.atk;
      const atk2 = Math.round(atk1 * 1.5);
      const atk3 = Math.round(atk1 * 2.2);
      const arm1 = selectedSp.baseStats.armor;
      const arm2 = arm1 + 4;
      const arm3 = arm1 + 8;
      const pow1 = skill.basePower;
      const pow2 = Math.round(pow1 * 1.45);
      const pow3 = Math.round(pow1 * 2.15);

      const synItemsHtml = allTypes
        .map((t) => {
          const def = SYNERGY_MAP[t];
          if (!def) return '';
          const tiers = def.tiers.map((tr) => tr.count).join('/');
          const isUnlock3 = unlocked3.includes(t);
          return `
            <div class="dex-syn-row">
              <span class="dex-syn-pill" style="background:${TYPE_COLORS[t]}">${def.icon} ${t} (${tiers})${isUnlock3 ? ' · 3★' : ''}</span>
              <span class="dex-syn-desc">${def.tiers[0].summary}</span>
            </div>
          `;
        })
        .filter(Boolean)
        .join('');

      detailHtml = `
        <div class="dex-detail-card">
          <div class="dex-detail-header">
            <div>
              <div class="dex-detail-rarity cost-text-${selectedSp.cost}">
                ${selectedSp.rarityLabel.toUpperCase()} • CUSTO ${selectedSp.cost} OURO
              </div>
              <h2 class="dex-detail-name">${baseStage.name}</h2>
              <div class="dex-detail-types">
                ${baseTypes
                  .map(
                    (t) =>
                      `<span class="type-badge" style="background:${TYPE_COLORS[t]}">${SYNERGY_MAP[t]?.icon ?? '✦'} ${t}</span>`
                  )
                  .join('')}
                ${unlocked3
                  .map(
                    (t) =>
                      `<span class="type-badge type-unlock-hint" title="Desbloqueado na última evolução (3★)">+${SYNERGY_MAP[t]?.icon ?? '✦'} ${t} (3★)</span>`
                  )
                  .join('')}
              </div>
            </div>
            <div class="dex-seen-count">Avistado ${selectedEntry?.timesSeen ?? 1}×</div>
          </div>

          <!-- Tactical Match Role, Distance & Ideal Board Position -->
          <div class="dex-tactical-box">
            <div class="dex-tactical-badges">
              <span class="dex-role-pill ${roleInfo.badgeClass}">${ROLE_ICON[role]} ${role.toUpperCase()}</span>
              <span class="dex-dist-pill ${distInfo.isMelee ? 'dist-melee' : 'dist-ranged'}">${distInfo.shortTag}</span>
            </div>
            <div class="dex-tactical-lines">
              <div><b>Função na Partida:</b> ${roleInfo.summary}</div>
              <div><b>Tipo de Ataque:</b> ${distInfo.label}</div>
              <div><b>Posição Ideal:</b> ${roleInfo.idealPos}</div>
            </div>
          </div>

          <!-- Normal vs Shiny Showcase (Shiny = Black Silhouette until registered in match!) -->
          <div class="dex-forms-compare">
            <div class="dex-form-box form-normal">
              <div class="form-label">FORMA NORMAL</div>
              <img class="pixel-sprite dex-form-sprite" src="${normalSprite}" alt="${baseStage.name}" />
              <div class="form-status ok">✔ Registrado</div>
            </div>

            <div class="dex-form-box form-shiny ${isShinyDiscovered ? 'shiny-unlocked' : 'shiny-locked'}">
              <div class="form-label">✨ FORMA SHINY</div>
              <img
                class="pixel-sprite dex-form-sprite ${isShinyDiscovered ? 'shiny-glow' : 'silhouette-black'}"
                src="${shinySprite}"
                alt="${isShinyDiscovered ? `${baseStage.name} Shiny` : 'Shiny ???'}"
              />
              <div class="form-status ${isShinyDiscovered ? 'gold' : 'locked'}">
                ${
                  isShinyDiscovered
                    ? '✨ SHINY REGISTRADO!'
                    : '??? — Aviste Shiny em partida'
                }
              </div>
            </div>
          </div>

          <!-- Basic Attack + Special Move -->
          <div class="dex-section dex-basic-box">
            <div class="dex-sec-title">⚔️ ATAQUE BÁSICO: ${(selectedSp.basicAttackName ?? 'Ataque Básico').toUpperCase()}</div>
            <div class="dex-basic-meta">
              <span>Estilo: <b>${distInfo.isMelee ? 'Corpo a Corpo' : 'À Distância'}</b></span>
              <span>Vel. Ataque: <b>${selectedSp.baseStats.attackSpeed.toFixed(2)}/s</b></span>
              <span>Alcance: <b>${selectedSp.baseStats.range} ${selectedSp.baseStats.range === 1 ? 'casa' : 'casas'}</b></span>
            </div>
          </div>

          <div class="dex-section dex-attack-box" style="border-color: ${skill.color}">
            <div class="dex-sec-title" style="color: ${skill.color}">
              ✨ ATAQUE ESPECIAL: ${skill.name.toUpperCase()} (${selectedSp.baseStats.startMana}/${selectedSp.baseStats.maxMana} PP)
            </div>
            <p class="dex-attack-desc">${skill.description}</p>
            <div class="dex-attack-meta">
              <span>Alvo: <b>${describeTargetMode(skill.targetMode, skill.radius, skill.chainCount)}</b></span>
              <span>Poder: <b>${pow1} / ${pow2} / ${pow3}</b></span>
            </div>
            ${
              skillExtras.length > 0
                ? `<div class="dex-skill-extras">${skillExtras.map((e) => `<span class="dex-extra-chip">${e}</span>`).join('')}</div>`
                : ''
            }
          </div>

          <!-- Evolution Chain -->
          <div class="dex-section">
            <div class="dex-sec-title">CADEIA EVOLUTIVA (1★ ➔ 2★ ➔ 3★)</div>
            <div class="dex-evo-chain">
              ${selectedSp.stages
                .map((st, idx) => {
                  const isStageShiny = Boolean(st.shiny);
                  const hideStageSprite = isStageShiny && !isShinyDiscovered;
                  return `
                    <div class="evo-node">
                      <span class="evo-stars star-${idx + 1}">${'★'.repeat(idx + 1)}</span>
                      <img
                        class="pixel-sprite evo-node-sprite ${hideStageSprite ? 'silhouette-black' : ''}"
                        src="${getGbaSpriteUrl(st.dexId, isStageShiny)}"
                        alt="${hideStageSprite ? 'Shiny ???' : st.name}"
                      />
                      <span class="evo-node-name">${hideStageSprite ? '??? ★' : st.name}</span>
                    </div>
                  `;
                })
                .join('<span class="evo-arrow">➔</span>')}
            </div>
          </div>

          <!-- Star Progression Table -->
          <div class="dex-section">
            <div class="dex-sec-title">ESCALA DE ATRIBUTOS NA PARTIDA (1★ / 2★ / 3★)</div>
            <div class="dex-scale-grid">
              <div>❤️ HP: <b>${hp1}</b> / <b>${hp2}</b> / <b class="star-3">${hp3}</b></div>
              <div>⚔️ ATK: <b>${atk1}</b> / <b>${atk2}</b> / <b class="star-3">${atk3}</b></div>
              <div>🛡️ ARM: <b>${arm1}</b> / <b>${arm2}</b> / <b class="star-3">${arm3}</b></div>
              <div>✨ AP Base: <b>${selectedSp.baseStats.ap}</b> · PP: <b>${selectedSp.baseStats.startMana}/${selectedSp.baseStats.maxMana}</b></div>
            </div>
          </div>

          <!-- Synergies & Weather Connections -->
          <div class="dex-section">
            <div class="dex-sec-title">🔗 SINERGIAS & CLIMAS QUE FAVORECEM</div>
            ${synItemsHtml ? `<div class="dex-syn-list">${synItemsHtml}</div>` : ''}
            ${
              favoredWeathers.length > 0
                ? `<div class="dex-weather-chips">${favoredWeathers
                    .map(
                      (w) =>
                        `<span class="dex-weather-chip" style="border-color:${w.accentColor}; color:${w.accentColor}" title="${w.description}">${w.icon} ${w.name} (${w.bonusSummary})</span>`
                    )
                    .join('')}</div>`
                : `<div class="dex-weather-none">Sem bônus específico de clima da arena.</div>`
            }
          </div>
        </div>
      `;
    }

    const filterBtns: { id: DexFilter; label: string }[] = [
      { id: 'all', label: `Todos (${counts.total})` },
      { id: 'seen', label: `Descobertos (${counts.seenNormal})` },
      { id: 'shiny', label: `✨ Shinies (${counts.seenShiny})` },
      { id: 'Tanque', label: '🛡️ Tanques' },
      { id: 'Lutador', label: '⚔️ Lutadores' },
      { id: 'Atirador', label: '🎯 Atiradores' },
      { id: 'Mago', label: '✨ Magos' },
      { id: 1, label: '1g' },
      { id: 2, label: '2g' },
      { id: 3, label: '3g' },
      { id: 4, label: '4g' },
      { id: 5, label: '5g' },
    ];

    root.innerHTML = `
      <div class="screen-shell dex-screen">
        <header class="dex-header">
          <div class="dex-header-left">
            <button class="btn btn-glass btn-sm" id="btn-dex-back">← Voltar ao Menu</button>
            <div class="dex-title-wrap">
              <span class="dex-led"></span>
              <h1>POKÉDEX — POKÉTACTICS KANTO</h1>
            </div>
          </div>
          <div class="dex-header-stats">
            <span class="dex-stat-chip">📖 Descobertos: <b>${counts.seenNormal}/${counts.total}</b></span>
            <span class="dex-stat-chip chip-shiny">✨ Shinies: <b>${counts.seenShiny}/${counts.total}</b></span>
          </div>
        </header>

        <div class="dex-filters">
          ${filterBtns
            .map(
              (f) => `
              <button class="dex-filter-btn ${activeFilter === f.id ? 'active' : ''}" data-filter="${f.id}">
                ${f.label}
              </button>
            `
            )
            .join('')}
        </div>

        <div class="dex-body">
          <div class="dex-grid">${gridHtml}</div>
          <aside class="dex-detail-pane">${detailHtml}</aside>
        </div>
      </div>
    `;

    root.querySelector('#btn-dex-back')?.addEventListener('click', () => {
      retroAudio.play('click');
      nav.goTo('hub');
    });

    root.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.filter!;
        activeFilter =
          val === 'all' ||
          val === 'seen' ||
          val === 'shiny' ||
          val === 'Tanque' ||
          val === 'Lutador' ||
          val === 'Atirador' ||
          val === 'Mago'
            ? val
            : (Number(val) as CostTier);
        retroAudio.play('click');
        render();
      });
    });

    root.querySelectorAll<HTMLButtonElement>('[data-dex-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSpeciesId = btn.dataset.dexId!;
        retroAudio.play('click');
        render();
      });
    });
  };

  render();
}
