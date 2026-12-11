import {
  getRuntimeClipKeys,
  registerRuntimeClip,
  removeRuntimeClip,
} from '../data/cutins';
import { GYM_BADGE_MAP } from '../data/events';
import { HELD_ITEM_MAP, POKEBALL_DEFS } from '../data/items';
import {
  getPokemonRole,
  getPokemonStage,
  getPokemonTypes,
  getUnlockedFinalTypes,
  POKEMON_MAP,
  SHOP_POOL_SPECIES,
} from '../data/pokemon';
import { profileStore } from '../data/profile';
import { SYNERGY_MAP, TYPE_COLORS } from '../data/synergies';
import {
  CutInMode,
  HexCoord,
  PokeballGainEvent,
  PokeballKind,
  PokeType,
  UnitRole,
} from '../data/types';
import {
  BENCH_SIZE,
  GameEngine,
  MAX_LEVEL,
  SHOP_ODDS,
  StarterBallOption,
  ToastMessage,
  XP_TO_NEXT,
} from '../engine/game';
import { PLAYER_START_ROW } from '../engine/hex';
import { retroAudio } from './audio';
import { Board3DRenderer, ScoutedBoardView } from './board3d';
import { CutInPlayer } from './cutinPlayer';
import { getArenaAnimatedUrl, getGbaSpriteUrl, getVisualStyle, setVisualStyle } from './sprites';
import { Trainer3DPreview } from './trainer3d';

type PendingTargetAction =
  | { kind: 'item'; entryId: string; label: string }
  | { kind: 'cloner'; ballId: string; ballKind: PokeballKind; label: string }
  | null;

const ROLE_ICON: Record<UnitRole, string> = {
  Tanque: '🛡️',
  Lutador: '⚔️',
  Atirador: '🎯',
  Mago: '✨',
};

export class PokeTacticsApp {
  private root: HTMLElement;
  private onExitToMenu: () => void;
  private engine: GameEngine;
  private boardCanvas!: Board3DRenderer;
  private cutInPlayer!: CutInPlayer;
  private resizeHandler!: () => void;
  private keydownHandler!: (e: KeyboardEvent) => void;
  private pointerMoveHandler!: (e: PointerEvent) => void;
  private contextMenuHandler!: (e: MouseEvent) => void;

  private selectedUid: string | null = null;
  private heldUid: string | null = null;
  private draggingUid: string | null = null;
  private hoveredBenchUnitUid: string | null = null;
  private scoutingTrainerId: string | null = null;
  private hoveredSynergy: PokeType | null = null;
  private pinnedSynergy: PokeType | null = null;
  private lastKnownPlayerHp = 100;
  private lastKnownPlayerLevel = 2;
  private lastKnownPhase: string = 'prep';
  private lastHandledRoundSummary: unknown = null;
  private trainerCard3d: Trainer3DPreview | null = null;
  private lastPointerPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  private pendingTarget: PendingTargetAction = null;
  private clipModalOpen = false;
  private rafId = 0;
  private lastFrameTime = 0;
  private hudDirty = true;

  // Floating HUD refs
  private topLeftEl!: HTMLElement;
  private stagePillEl!: HTMLElement;
  private topRightEl!: HTMLElement;
  private leftSynergiesEl!: HTMLElement;
  private synergyPopoverEl!: HTMLElement;
  private leftBagEl!: HTMLElement;
  private trainerCardEl!: HTMLElement;
  private trainerCardInfoEl!: HTMLElement;
  private scoutBannerEl!: HTMLElement;
  private rightLeaderboardEl!: HTMLElement;
  private inspectorPopoverEl!: HTMLElement;
  private benchEl!: HTMLElement;
  private shopDockEl!: HTMLElement;
  private roundBannerEl!: HTMLElement;
  private modalLayerEl!: HTMLElement;
  private toastLayerEl!: HTMLElement;
  private lootPopupLayerEl!: HTMLElement;
  private levelUpLayerEl!: HTMLElement;
  private levelUpTimeoutId: number | null = null;
  private starterDraftLayerEl!: HTMLElement;
  private shopHoverCardEl!: HTMLElement;
  private damageVignetteEl!: HTMLElement;
  private heldCursorEl!: HTMLElement;
  private timerSpanEl: HTMLElement | null = null;
  private timerBarFillEl: HTMLElement | null = null;
  private starterDraftTimerEl: HTMLElement | null = null;
  private starterReveal: { option: StarterBallOption; phase: 'shaking' | 'opened' } | null = null;
  private starterDraftRenderedKey: string | null = null;
  private starterRevealTimeouts: number[] = [];
  private lootPopupQueue: PokeballGainEvent[] = [];
  private lootPopupDrainTimer: number | null = null;

  constructor(root: HTMLElement, onExitToMenu: () => void) {
    this.root = root;
    this.onExitToMenu = onExitToMenu;
    const trainerName = profileStore.currentAccount?.username ?? 'Red';
    this.engine = new GameEngine(trainerName);
    this.lastKnownPlayerLevel = this.engine.player.level;
    this.mountSkeleton();

    this.cutInPlayer = new CutInPlayer(this.root);
    this.engine.setCallbacks({
      onCutIn: (ev) => this.cutInPlayer.trigger(ev),
      onSfx: (sfx) => retroAudio.play(sfx),
      onToast: (t) => this.showToast(t),
      onPokeballGained: (ev) => this.enqueuePokeballPopup(ev),
      onPokemonSeen: (speciesId, isShiny) => {
        const res = profileStore.registerSighting(speciesId, isShiny);
        const sp = POKEMON_MAP[speciesId];
        if (!sp) return;
        if (res.isNewShiny) {
          retroAudio.play('evolve');
          this.showToast({
            text: `✨ SHINY REGISTRADO NA POKÉDEX: ${sp.stages[0].name} ★!`,
            tone: 'legendary',
          });
        } else if (res.isNewNormal) {
          this.showToast({
            text: `📖 Novo registro na Pokédex: ${sp.stages[0].name}!`,
            tone: 'info',
          });
        }
      },
      onMatchEnd: (won, roundLabel) => {
        profileStore.recordMatchEnd(won, roundLabel);
      },
    });

    this.engine.subscribe(() => {
      // Auto-return to player's own board when combat starts so you never miss your battle!
      if (this.engine.phase === 'combat' && this.lastKnownPhase !== 'combat') {
        this.scoutingTrainerId = null;
      }
      if (this.engine.phase === 'round_end' && this.engine.lastRoundSummary && this.engine.lastRoundSummary !== this.lastHandledRoundSummary) {
        this.lastHandledRoundSummary = this.engine.lastRoundSummary;
        const summary = this.engine.lastRoundSummary;
        if (summary.won) {
          this.trainerCard3d?.triggerReaction('victory');
          this.triggerTrainerCardEffect('victory');
        } else if (summary.damageTaken > 0) {
          this.trainerCard3d?.triggerReaction('hurt');
          this.triggerTrainerCardEffect('damage', summary.damageTaken);
        }
      }
      this.lastKnownPhase = this.engine.phase;

      // Detect Player Level Up (from either round XP or buying XP!)
      const curLevel = this.engine.player.level;
      if (curLevel > this.lastKnownPlayerLevel) {
        const prevLevel = this.lastKnownPlayerLevel;
        this.lastKnownPlayerLevel = curLevel;
        this.triggerLevelUpPopup(prevLevel, curLevel);
      } else if (curLevel < this.lastKnownPlayerLevel) {
        this.lastKnownPlayerLevel = curLevel;
      }

      // Also catch HP drop if triggered on defeat screen directly
      const curHp = this.engine.player.hp;
      if (curHp < this.lastKnownPlayerHp && this.engine.phase === 'defeat') {
        const lost = this.lastKnownPlayerHp - curHp;
        this.trainerCard3d?.triggerReaction('hurt');
        this.triggerTrainerCardEffect('damage', lost);
      }
      this.lastKnownPlayerHp = curHp;

      // Clear scouting if that rival was eliminated
      if (this.scoutingTrainerId) {
        const scoutedT = this.engine.trainers.find((t) => t.id === this.scoutingTrainerId);
        if (!scoutedT || scoutedT.eliminated) {
          this.scoutingTrainerId = null;
        }
      }

      // If combat started or held unit evolved/disappeared, drop cursor ghost cleanly
      if (this.heldUid) {
        const stillExists = this.engine.units.find((u) => u.uid === this.heldUid);
        if (!stillExists || (this.engine.phase === 'combat' && stillExists.location === 'board')) {
          this.heldUid = null;
        }
      }
      this.hudDirty = true;
    });

    const arenaHost = this.root.querySelector('#arena-3d-host') as HTMLElement;
    this.boardCanvas = new Board3DRenderer(arenaHost, this.engine, {
      onSelectUnit: (uid) => {
        if (this.scoutingTrainerId) {
          this.selectedUid = uid;
          this.hudDirty = true;
          return;
        }
        this.handleSelectUnit(uid);
      },
      onHexClicked: (hex) => this.handleHexClicked(hex),
      onBoardDropUnit: (uid, hex) => {
        this.engine.moveUnitToBoard(uid, hex.row, hex.col);
        this.selectedUid = uid;
        this.heldUid = null;
        this.hudDirty = true;
      },
      onUnitDraggedOffBoard: (uid, clientX, clientY) => {
        const el = document.elementFromPoint(clientX, clientY);
        const shopSell = el?.closest('#shop-dock');
        if (shopSell) {
          if (this.engine.sellUnit(uid)) {
            if (this.selectedUid === uid) this.selectedUid = null;
            if (this.heldUid === uid) this.heldUid = null;
          }
          return;
        }
        const benchSlot = el?.closest('[data-bench-index]') as HTMLElement | null;
        if (benchSlot) {
          const idx = Number(benchSlot.dataset.benchIndex);
          this.engine.moveUnitToBench(uid, idx);
        }
      },
      onBoardDragStateChange: (uid) => {
        this.draggingUid = uid;
        this.hudDirty = true;
      },
      getSelectedUid: () => this.selectedUid,
      getHeldUid: () => this.heldUid,
      getTargetingLabel: () => this.pendingTarget?.label ?? null,
      getScoutedView: () => this.getActiveScoutedView(),
    });

    this.resizeHandler = () => this.boardCanvas.resize();
    this.pointerMoveHandler = (e: PointerEvent) => {
      this.lastPointerPos.x = e.clientX;
      this.lastPointerPos.y = e.clientY;
      if ((this.heldUid || this.pendingTarget?.kind === 'cloner') && this.heldCursorEl) {
        this.heldCursorEl.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };
    this.contextMenuHandler = (e: MouseEvent) => {
      if (this.heldUid || this.pendingTarget) {
        e.preventDefault();
        this.heldUid = null;
        this.pendingTarget = null;
        retroAudio.play('click');
        this.hudDirty = true;
      }
    };
    window.addEventListener('resize', this.resizeHandler);
    window.addEventListener('pointermove', this.pointerMoveHandler);
    window.addEventListener('contextmenu', this.contextMenuHandler);
    this.bindHotkeys();
    this.renderHud();

    this.lastFrameTime = performance.now();
    this.loop(this.lastFrameTime);
  }

  private mountSkeleton(): void {
    this.root.innerHTML = `
      <div class="game-viewport">
        <!-- Full-Screen Integrated 3D WebGL Pokémon Stadium Arena -->
        <div class="arena-3d-host" id="arena-3d-host"></div>

        <!-- Floating Top HUD (TFT Style) -->
        <div class="hud-top-left" id="hud-top-left"></div>
        <div class="hud-stage-pill" id="hud-stage-pill"></div>
        <div class="hud-scout-banner" id="hud-scout-banner"></div>
        <div class="hud-top-right" id="hud-top-right"></div>

        <!-- Floating Left Edge: Synergies + Pokébolas & Item Bench -->
        <div class="hud-left-stack">
          <div class="hud-synergies" id="hud-synergies"></div>
          <div class="hud-item-rack" id="hud-bag"></div>
        </div>

        <!-- Bottom-Left Live 3D Player Trainer Avatar Card (Name + HP!) -->
        <div class="hud-trainer-card" id="hud-trainer-card" title="Seu Treinador 3D — Clique para voltar ao seu tabuleiro">
          <div class="trainer-card-3d-host" id="trainer-card-3d-host"></div>
          <div class="trainer-card-info" id="trainer-card-info"></div>
        </div>

        <!-- Floating Synergy Detail Card (Hover + Click to Pin!) -->
        <div class="hud-synergy-popover" id="hud-synergy-popover"></div>

        <!-- Floating Right Edge: 8-Trainer Standings -->
        <div class="hud-right-stack" id="hud-leaderboard"></div>

        <!-- Floating Inspector Popover (only visible when a unit is clicked) -->
        <div class="hud-inspector-popover" id="hud-inspector"></div>

        <!-- Floating Center Round Result Banner -->
        <div class="round-banner-slot" id="round-banner"></div>

        <!-- Bottom Integrated Bench + TFT Shop Dock -->
        <div class="hud-bottom-dock">
          <div class="bench-strip" id="bench-slots"></div>
          <div class="tft-shop-dock" id="shop-dock"></div>
        </div>

        <div class="modal-layer" id="modal-layer"></div>
        <div class="toast-layer" id="toast-layer"></div>
        <div class="loot-popup-layer" id="loot-popup-layer"></div>
        <div class="level-up-layer" id="level-up-layer"></div>
        <div class="shop-hover-card" id="shop-hover-card"></div>
        <div class="damage-vignette" id="damage-vignette"></div>
        <div class="starter-draft-layer" id="starter-draft-layer"></div>
        <div class="held-cursor-ghost" id="held-cursor-ghost"></div>
      </div>
    `;

    this.topLeftEl = this.root.querySelector('#hud-top-left')!;
    this.stagePillEl = this.root.querySelector('#hud-stage-pill')!;
    this.topRightEl = this.root.querySelector('#hud-top-right')!;
    this.leftSynergiesEl = this.root.querySelector('#hud-synergies')!;
    this.synergyPopoverEl = this.root.querySelector('#hud-synergy-popover')!;
    this.leftBagEl = this.root.querySelector('#hud-bag')!;
    this.trainerCardEl = this.root.querySelector('#hud-trainer-card')!;
    this.trainerCardInfoEl = this.root.querySelector('#trainer-card-info')!;
    this.scoutBannerEl = this.root.querySelector('#hud-scout-banner')!;
    this.rightLeaderboardEl = this.root.querySelector('#hud-leaderboard')!;

    // Mount live 3D Nintendo-style Player Trainer inside bottom-left card!
    const trainer3dHost = this.root.querySelector('#trainer-card-3d-host') as HTMLElement;
    this.trainerCard3d = new Trainer3DPreview(trainer3dHost, {
      width: 66,
      height: 76,
      appearance: profileStore.getTrainerAppearance(),
      portraitFocus: true,
    });
    this.trainerCardEl.addEventListener('click', () => {
      if (this.scoutingTrainerId) {
        this.scoutingTrainerId = null;
        this.selectedUid = null;
        this.pinnedSynergy = null;
        retroAudio.play('click');
        this.hudDirty = true;
      } else {
        this.trainerCard3d?.triggerReaction('victory');
      }
    });
    this.inspectorPopoverEl = this.root.querySelector('#hud-inspector')!;
    this.benchEl = this.root.querySelector('#bench-slots')!;
    this.shopDockEl = this.root.querySelector('#shop-dock')!;
    this.roundBannerEl = this.root.querySelector('#round-banner')!;
    this.modalLayerEl = this.root.querySelector('#modal-layer')!;
    this.toastLayerEl = this.root.querySelector('#toast-layer')!;
    this.lootPopupLayerEl = this.root.querySelector('#loot-popup-layer')!;
    this.levelUpLayerEl = this.root.querySelector('#level-up-layer')!;
    this.shopHoverCardEl = this.root.querySelector('#shop-hover-card')!;
    this.damageVignetteEl = this.root.querySelector('#damage-vignette')!;
    this.starterDraftLayerEl = this.root.querySelector('#starter-draft-layer')!;
    this.heldCursorEl = this.root.querySelector('#held-cursor-ghost')!;
  }

  private bindHotkeys(): void {
    this.keydownHandler = (e: KeyboardEvent) => {
      if (this.clipModalOpen || this.engine.pendingGreatBall) {
        if (e.key === 'Escape') {
          this.clipModalOpen = false;
          this.pendingTarget = null;
          this.hudDirty = true;
        }
        return;
      }
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key === 'd') {
        this.hideShopHoverCard();
        this.engine.rollShop();
      } else if (key === 'f') {
        this.engine.buyXp();
      } else if (key === 'e') {
        // TFT-style Hover-Sell: sells the Pokémon directly under the mouse (board or bench),
        // or falls back to the currently selected Pokémon!
        if (this.scoutingTrainerId) return;
        const targetUid =
          this.hoveredBenchUnitUid ??
          this.boardCanvas.getHoveredBoardUnitUid() ??
          this.selectedUid;
        if (targetUid && this.engine.sellUnit(targetUid)) {
          if (this.selectedUid === targetUid) this.selectedUid = null;
          if (this.heldUid === targetUid) this.heldUid = null;
          if (this.hoveredBenchUnitUid === targetUid) this.hoveredBenchUnitUid = null;
          this.hudDirty = true;
        }
      } else if (key === '1' || key === 'home') {
        // Instant return to player's own board (TFT key 1 / Home)
        if (this.scoutingTrainerId) {
          this.scoutingTrainerId = null;
          this.selectedUid = null;
          this.pinnedSynergy = null;
          retroAudio.play('click');
          this.hudDirty = true;
        }
      } else if (key === ' ') {
        e.preventDefault();
        if (this.scoutingTrainerId) {
          // TFT Spacebar: snaps straight back to your own arena!
          this.scoutingTrainerId = null;
          this.selectedUid = null;
          this.pinnedSynergy = null;
          retroAudio.play('click');
          this.hudDirty = true;
        } else if (this.engine.phase === 'prep' && !this.engine.isMultiplayer) {
          this.heldUid = null;
          this.engine.startCombatNow();
        }
      } else if (key === 'escape') {
        this.pendingTarget = null;
        this.heldUid = null;
        this.selectedUid = null;
        this.pinnedSynergy = null;
        this.scoutingTrainerId = null;
        this.hideShopHoverCard();
        this.hudDirty = true;
      }
    };
    window.addEventListener('keydown', this.keydownHandler);
  }

  private loop = (now: number): void => {
    const dt = Math.min(0.05, (now - this.lastFrameTime) / 1000);
    this.lastFrameTime = now;

    const prevStarterSec = Math.ceil(this.engine.starterPickTimer);
    const prevSec = Math.ceil(this.engine.prepTimer);
    this.engine.tick(dt);
    const nextStarterSec = Math.ceil(this.engine.starterPickTimer);
    const nextSec = Math.ceil(this.engine.prepTimer);

    if (this.engine.pendingStarterChoices && !this.starterReveal) {
      if (prevStarterSec !== nextStarterSec && this.starterDraftTimerEl) {
        const clamped = Math.max(0, nextStarterSec);
        this.starterDraftTimerEl.textContent = `${clamped}s`;
        this.starterDraftTimerEl.closest('.starter-timer-pill')?.classList.toggle('urgent', clamped <= 3);
      }
      if (this.engine.starterPickTimer <= 0 && this.engine.pendingStarterChoices.length > 0) {
        const autoPick =
          this.engine.pendingStarterChoices[
            Math.floor(Math.random() * this.engine.pendingStarterChoices.length)
          ];
        this.triggerStarterPickAnimation(autoPick);
      }
    }

    if (this.engine.phase === 'prep' && !this.engine.pendingStarterChoices) {
      if (prevSec !== nextSec && this.timerSpanEl) {
        const clamped = Math.max(0, nextSec);
        this.timerSpanEl.textContent = `${clamped}s`;
        const pill = this.timerSpanEl.closest('.stage-timer');
        if (pill) {
          pill.classList.toggle('warning', clamped <= 8 && clamped > 4);
          pill.classList.toggle('urgent', clamped <= 4);
        }
      }
      if (this.timerBarFillEl) {
        const pct = Math.max(
          0,
          Math.min(100, (this.engine.prepTimer / Math.max(1, this.engine.prepMaxDuration)) * 100)
        );
        this.timerBarFillEl.style.width = `${pct.toFixed(1)}%`;
      }
    }

    if (this.hudDirty) {
      this.hudDirty = false;
      this.renderHud();
    }

    this.boardCanvas.render(dt);
    this.rafId = requestAnimationFrame(this.loop);
  };

  private handleSelectUnit(uid: string | null): void {
    if (!uid) {
      this.heldUid = null;
      this.selectedUid = null;
      this.hudDirty = true;
      return;
    }

    if (this.pendingTarget) {
      this.applyPendingTarget(uid);
      return;
    }

    const clickedUnit = this.engine.units.find((u) => u.uid === uid);
    if (!clickedUnit) return;

    // If we are already holding a Pokémon on the cursor:
    if (this.heldUid) {
      if (this.heldUid === uid) {
        // Clicking the same unit puts it gently back down while keeping inspector open
        this.heldUid = null;
        retroAudio.play('click');
        this.hudDirty = true;
        return;
      }

      // Clicking ANOTHER Pokémon -> AUTO-SWAP!
      if (clickedUnit.location === 'board') {
        if (this.engine.moveUnitToBoard(this.heldUid, clickedUnit.row, clickedUnit.col)) {
          this.selectedUid = this.heldUid;
          this.heldUid = null;
        }
      } else {
        if (this.engine.moveUnitToBench(this.heldUid, clickedUnit.benchIndex)) {
          this.selectedUid = this.heldUid;
          this.heldUid = null;
        }
      }
      this.hudDirty = true;
      return;
    }

    // Not holding anything -> PICK UP this Pokémon onto the cursor!
    if (this.engine.phase === 'prep' || clickedUnit.location === 'bench') {
      this.heldUid = uid;
      this.selectedUid = uid;
      retroAudio.play('click');
      this.hudDirty = true;
    } else {
      this.selectedUid = uid;
      this.hudDirty = true;
    }
  }

  private handleHexClicked(hex: HexCoord): void {
    const occupant = this.engine.boardUnits.find(
      (u) => u.row === hex.row && u.col === hex.col
    );

    if (this.pendingTarget) {
      if (occupant) {
        this.applyPendingTarget(occupant.uid);
      } else {
        this.pendingTarget = null;
        this.hudDirty = true;
      }
      return;
    }

    if (this.heldUid) {
      if (hex.row >= PLAYER_START_ROW && this.engine.phase === 'prep') {
        // Place on empty hex OR automatically swap with occupant!
        if (this.engine.moveUnitToBoard(this.heldUid, hex.row, hex.col)) {
          this.selectedUid = this.heldUid;
          this.heldUid = null;
        }
        this.hudDirty = true;
      } else {
        // Clicked outside player's board -> drop back to original position
        this.heldUid = null;
        retroAudio.play('click');
        this.hudDirty = true;
      }
      return;
    }

    if (occupant) {
      this.handleSelectUnit(occupant.uid);
      return;
    }

    this.selectedUid = null;
    this.hudDirty = true;
  }

  private applyPendingTarget(unitUid: string): void {
    if (!this.pendingTarget) return;
    if (this.pendingTarget.kind === 'item') {
      this.engine.equipItemToUnit(this.pendingTarget.entryId, unitUid);
    } else if (this.pendingTarget.kind === 'cloner') {
      this.engine.useClonerBallOnUnit(this.pendingTarget.ballId, unitUid);
    }
    this.pendingTarget = null;
    this.selectedUid = unitUid;
    this.hudDirty = true;
  }

  private showToast(toast: ToastMessage): void {
    const el = document.createElement('div');
    el.className = `toast-item toast-${toast.tone}`;
    el.textContent = toast.text;
    this.toastLayerEl.appendChild(el);
    window.setTimeout(() => {
      el.classList.add('fade-out');
      window.setTimeout(() => el.remove(), 300);
    }, 3200);
  }

  // =========================================================
  // FLOATING TFT HUD RENDERING
  // =========================================================

  private getActiveScoutedView(): ScoutedBoardView | null {
    if (!this.scoutingTrainerId) return null;
    const trainer = this.engine.trainers.find(
      (t) => t.id === this.scoutingTrainerId && !t.isPlayer && !t.eliminated
    );
    if (!trainer) return null;
    return {
      trainerId: trainer.id,
      trainerName: trainer.name,
      units: this.engine.getBotBoardForScouting(trainer.id),
      synergies: this.engine.getBotSynergies(trainer.id),
    };
  }

  private renderHud(): void {
    this.renderTopHud();
    this.renderScoutBanner();
    this.renderSynergies();
    this.renderSynergyPopover();
    this.renderBag();
    this.renderTrainerCard();
    this.renderBench();
    this.renderLeaderboard();
    this.renderInspector();
    this.renderShopDock();
    this.renderRoundBanner();
    this.renderHeldCursor();
    this.renderModals();
    this.renderStarterDraft();
  }

  private renderTrainerCard(): void {
    const p = this.engine.player;
    const hpPct = Math.max(0, Math.min(100, (p.hp / p.maxHp) * 100));
    const hpClass = p.hp <= 25 ? 'hp-crit' : p.hp <= 50 ? 'hp-mid' : 'hp-high';
    this.trainerCardEl.classList.toggle('is-scouting-away', Boolean(this.scoutingTrainerId));

    this.trainerCardInfoEl.innerHTML = `
      <div class="tc-top-row">
        <span class="tc-you-badge">VOCÊ</span>
        <span class="tc-lvl">Nv.${p.level}</span>
      </div>
      <div class="tc-name" title="${p.name}">${p.name}</div>
      <div class="tc-hp-row ${hpClass}">
        <span>❤️</span>
        <b>${p.hp}</b><span class="tc-hp-max">/${p.maxHp}</span>
      </div>
      <div class="tc-hp-track">
        <div class="tc-hp-fill ${hpClass}" style="width:${hpPct}%"></div>
      </div>
      ${this.scoutingTrainerId ? `<div class="tc-return-hint">↩ Meu Campo</div>` : ''}
    `;
  }

  private renderScoutBanner(): void {
    const scouted = this.getActiveScoutedView();
    if (!scouted) {
      this.scoutBannerEl.innerHTML = '';
      this.scoutBannerEl.classList.remove('active');
      return;
    }
    const trainer = this.engine.trainers.find((t) => t.id === scouted.trainerId)!;
    this.scoutBannerEl.classList.add('active');
    this.scoutBannerEl.innerHTML = `
      <div class="scout-banner-pill">
        <span class="scout-eye">👁️</span>
        <span class="scout-text">
          VISITANDO <b>${trainer.name.toUpperCase()}</b>
          <small>Nv.${trainer.level} • ❤️ ${trainer.hp} HP • ${scouted.units.length} Pokémon</small>
        </span>
        <button class="btn btn-scout-return btn-sm" id="btn-return-board">
          ↩ Voltar ao Meu Tabuleiro <small>(Espaço / 1)</small>
        </button>
      </div>
    `;
    this.scoutBannerEl.querySelector('#btn-return-board')?.addEventListener('click', () => {
      this.scoutingTrainerId = null;
      this.selectedUid = null;
      this.pinnedSynergy = null;
      retroAudio.play('click');
      this.hudDirty = true;
    });
  }

  private renderHeldCursor(): void {
    // 1. Holding a Cloner Pokéball (Ultra / Master) or Amuleto Shiny on the mouse cursor!
    if (this.pendingTarget?.kind === 'cloner') {
      const def = POKEBALL_DEFS[this.pendingTarget.ballKind];
      const isShinyCharm = this.pendingTarget.ballKind === 'shiny_charm';
      const isMaster = this.pendingTarget.ballKind === 'masterball';
      this.heldCursorEl.innerHTML = isShinyCharm
        ? `
          <div class="held-pill held-ball-pill held-shiny-pill">
            <div class="held-shiny-orb">✨</div>
            <div class="held-caption">Amuleto Shiny • Clique no Pokémon p/ torná-lo SHINY!</div>
          </div>
        `
        : `
          <div class="held-pill held-ball-pill">
            <div class="held-pokeball-orb ${isMaster ? 'orb-master' : 'orb-ultra'}" style="--ball-top:${def.color}; --ball-accent:${def.accent}">
              <span class="orb-belt"></span>
              <span class="orb-btn">${isMaster ? 'M' : ''}</span>
            </div>
            <div class="held-caption">${def.name} • ${
              isMaster ? 'Clique no Pokémon p/ clonar com as estrelas!' : 'Clique no Pokémon p/ clonar (1★)'
            }</div>
          </div>
        `;
      this.heldCursorEl.style.transform = `translate3d(${this.lastPointerPos.x}px, ${this.lastPointerPos.y}px, 0)`;
      this.heldCursorEl.classList.add('active');
      document.body.classList.add('holding-unit');
      return;
    }

    // 2. Holding a Pokémon on the mouse cursor
    if (!this.heldUid) {
      this.heldCursorEl.classList.remove('active');
      this.heldCursorEl.innerHTML = '';
      document.body.classList.remove('holding-unit');
      return;
    }
    const unit = this.engine.units.find((u) => u.uid === this.heldUid);
    if (!unit) {
      this.heldUid = null;
      this.heldCursorEl.classList.remove('active');
      this.heldCursorEl.innerHTML = '';
      document.body.classList.remove('holding-unit');
      return;
    }

    const stage = getPokemonStage(unit.speciesId, unit.stars);
    const sprite = getGbaSpriteUrl(stage.dexId, Boolean(unit.isShiny || stage.shiny));
    this.heldCursorEl.innerHTML = `
      <div class="held-pill">
        <div class="held-stars star-${unit.stars}">${'★'.repeat(unit.stars)}</div>
        <img class="pixel-sprite held-sprite" src="${sprite}" alt="${stage.name}" />
        <div class="held-caption">${stage.name} • Clique p/ soltar ou trocar</div>
      </div>
    `;
    this.heldCursorEl.style.transform = `translate3d(${this.lastPointerPos.x}px, ${this.lastPointerPos.y}px, 0)`;
    this.heldCursorEl.classList.add('active');
    document.body.classList.add('holding-unit');
  }

  private renderTopHud(): void {
    const w = this.engine.weather;
    const badgesHtml = this.engine.ownedBadges
      .map((id) => {
        const b = GYM_BADGE_MAP[id];
        if (!b) return '';
        return `<span class="badge-mini-chip" style="border-color:${b.color}" title="${b.name}: ${b.description}">${b.icon}</span>`;
      })
      .join('');

    const deployedCount = this.engine.boardUnits.length;
    const maxDeploy = this.engine.player.level;
    const openSlots = Math.max(0, maxDeploy - deployedCount);
    const showOpenSlotAlert =
      openSlots > 0 &&
      this.engine.phase === 'prep' &&
      !this.engine.pendingStarterChoices;

    this.topLeftEl.innerHTML = `
      <div class="hud-top-left-col">
        <div class="hud-brand-pill">
          <span class="brand-title">POKÉTACTICS <b>KANTO</b></span>
          <span class="hud-sep">•</span>
          <span class="deploy-pill ${showOpenSlotAlert ? 'has-open-slot' : ''}" title="${
            showOpenSlotAlert
              ? `Você tem +${openSlots} espaço(s) livre(s) no tabuleiro! Coloque mais Pokémon em campo.`
              : 'Pokémon no tabuleiro / Nível atual'
          }">
            ⚔️ ${deployedCount}/${maxDeploy}${
              showOpenSlotAlert ? ` <span class="open-slot-tag">+${openSlots} VAGA${openSlots > 1 ? 'S' : ''}!</span>` : ''
            }
          </span>
        </div>
        <div class="weather-badge-row">
          <div class="weather-pill" style="border-color:${w.accentColor}" title="${w.description} (${w.favoredTypes.join(' / ')}: ${w.bonusSummary})">
            <span class="w-icon">${w.icon}</span>
            <span class="w-name">${w.name}</span>
            <span class="w-bonus">${w.favoredTypes.join('/')} · ${w.bonusSummary}</span>
          </div>
          ${badgesHtml}
        </div>
      </div>
    `;

    // TFT-style Match Timeline Bar
    const preview = this.engine.nextOpponentPreview;
    const isPve =
      this.engine.phase === 'combat' && this.engine.combat
        ? this.engine.combat.isPve
        : preview.isPve;
    const oppTitle =
      this.engine.phase === 'combat' && this.engine.combat
        ? this.engine.combat.opponentName
        : preview.title;

    const stageNodes: { label: string; icon: string; done: boolean; current: boolean; tip: string }[] = [];
    if (this.engine.stage === 1) {
      const s1Names = ['Caterpies Selvagens', 'Emboscada de Rattata', 'Bando de Pidgey'];
      for (let i = 1; i <= 3; i++) {
        stageNodes.push({
          label: `1-${i}`,
          icon: '🌿',
          done: i < this.engine.subRound,
          current: i === this.engine.subRound,
          tip: `Rodada 1-${i}: ${s1Names[i - 1]} (PvE)`,
        });
      }
      stageNodes.push({
        label: '2-1',
        icon: '🏅',
        done: false,
        current: false,
        tip: 'Próximo Marco (2-1): Escolha de Insígnia de Ginásio!',
      });
    } else {
      for (let i = 1; i <= 5; i++) {
        const isBoss = i === 5;
        const isMilestone = i === 1 && this.engine.stage <= 4;
        stageNodes.push({
          label: `${this.engine.stage}-${i}`,
          icon: isBoss ? '👑' : isMilestone ? '🏅' : '⚔️',
          done: i < this.engine.subRound,
          current: i === this.engine.subRound,
          tip: isBoss
            ? `Rodada ${this.engine.stage}-5: Chefe PvE (Loot Raro!)`
            : isMilestone
            ? `Rodada ${this.engine.stage}-1: Marco de Insígnia + Duelo PvP`
            : `Rodada ${this.engine.stage}-${i}: Duelo da Liga de Kanto`,
        });
      }
    }

    const pipsHtml = stageNodes
      .map(
        (n) =>
          `<span class="stage-pip ${n.done ? 'done' : ''} ${n.current ? 'current' : ''}" title="${n.tip}">${n.icon}</span>`
      )
      .join('<span class="pip-line"></span>');

    const prepSec = Math.max(0, Math.ceil(this.engine.prepTimer));
    const timerPct = Math.max(
      0,
      Math.min(100, (this.engine.prepTimer / Math.max(1, this.engine.prepMaxDuration)) * 100)
    );
    const timerStateClass =
      prepSec <= 4 ? 'urgent' : prepSec <= 8 ? 'warning' : '';

    this.stagePillEl.innerHTML = `
      <div class="stage-pill-inner ${isPve ? 'mode-pve' : 'mode-pvp'}">
        <div class="stage-code">${this.engine.roundLabel}</div>
        <div class="stage-pips">${pipsHtml}</div>
        <div class="stage-opp" title="${oppTitle}">${oppTitle}</div>
        ${
          this.engine.phase === 'prep'
            ? `
            <div class="stage-timer ${timerStateClass}" title="Tempo de preparação (${isPve ? '30s PvE' : '15s PvP'})">
              <div class="stage-timer-row">
                <span class="stage-timer-icon">⏱️</span>
                <b id="prep-timer-val">${prepSec}s</b>
              </div>
              <div class="stage-timer-track">
                <div class="stage-timer-fill" id="prep-timer-bar" style="width:${timerPct.toFixed(1)}%"></div>
              </div>
            </div>
            ${
              !this.engine.isMultiplayer
                ? `<button class="btn btn-fight btn-sm" id="btn-fight-now" title="Iniciar batalha agora (recurso exclusivo do Singleplayer • Espaço)">⚔️ Lutar</button>`
                : ''
            }
          `
            : `
            <span class="combat-live-pill">⚔️ EM COMBATE</span>
          `
        }
      </div>
    `;

    this.timerSpanEl = this.stagePillEl.querySelector('#prep-timer-val');
    this.timerBarFillEl = this.stagePillEl.querySelector('#prep-timer-bar');
    this.stagePillEl.querySelector('#btn-fight-now')?.addEventListener('click', () => {
      this.engine.startCombatNow();
    });

    this.topRightEl.innerHTML = `
      <div class="hud-util-pill">
        <button class="btn btn-glass btn-xs" id="btn-visual-style" title="Alternar entre visual 3D (Pokémon HOME) e Retrô GBA">
          ${getVisualStyle() === '3d' ? '🎨 3D' : '👾 GBA'}
        </button>
        <label class="cutin-mini" title="Cortes de Anime">
          🎬
          <select id="cutin-mode-select">
            <option value="all" ${this.cutInPlayer.mode === 'all' ? 'selected' : ''}>Todos</option>
            <option value="highlights" ${this.cutInPlayer.mode === 'highlights' ? 'selected' : ''}>Destaques</option>
            <option value="first_only" ${this.cutInPlayer.mode === 'first_only' ? 'selected' : ''}>1ª Vez</option>
            <option value="off" ${this.cutInPlayer.mode === 'off' ? 'selected' : ''}>Off</option>
          </select>
        </label>
        <button class="btn btn-accent btn-xs" id="btn-open-clips">🎞️ Clipes</button>
        <button class="btn btn-glass btn-xs" id="btn-toggle-sfx" title="Som">${retroAudio.muted ? '🔇' : '🔊'}</button>
        <button class="btn btn-glass btn-xs" id="btn-restart" title="Nova Partida">↻</button>
        <button class="btn btn-glass btn-xs" id="btn-exit-menu" title="Voltar ao Menu Principal">🏠 Menu</button>
      </div>
    `;

    this.topRightEl.querySelector('#btn-visual-style')?.addEventListener('click', () => {
      const next = getVisualStyle() === '3d' ? 'gba' : '3d';
      setVisualStyle(next);
      document.body.classList.toggle('style-gba', next === 'gba');
      retroAudio.play('click');
      this.hudDirty = true;
    });

    this.topRightEl.querySelector('#cutin-mode-select')?.addEventListener('change', (e) => {
      this.cutInPlayer.mode = (e.target as HTMLSelectElement).value as CutInMode;
    });
    this.topRightEl.querySelector('#btn-open-clips')?.addEventListener('click', () => {
      this.clipModalOpen = true;
      this.hudDirty = true;
    });
    this.topRightEl.querySelector('#btn-toggle-sfx')?.addEventListener('click', () => {
      retroAudio.muted = !retroAudio.muted;
      this.hudDirty = true;
    });
    this.topRightEl.querySelector('#btn-restart')?.addEventListener('click', () => {
      this.selectedUid = null;
      this.pendingTarget = null;
      this.cutInPlayer.resetMatchSeen();
      this.engine.startNewMatch();
    });
    this.topRightEl.querySelector('#btn-exit-menu')?.addEventListener('click', () => {
      retroAudio.play('click');
      this.onExitToMenu();
    });
  }

  private renderSynergies(): void {
    const scouted = this.getActiveScoutedView();
    const syns = scouted ? scouted.synergies : this.engine.activeSynergies;
    const headerHtml = scouted
      ? `<div class="syn-scout-header">👁️ SINERGIAS: <b>${scouted.trainerName}</b></div>`
      : '';

    if (syns.length === 0) {
      this.leftSynergiesEl.innerHTML = `
        ${headerHtml}
        <div class="floating-hint">${
          scouted
            ? `${scouted.trainerName} ainda sem sinergias em campo`
            : 'Posicione Pokémon para ativar Sinergias'
        }</div>
      `;
      return;
    }

    this.leftSynergiesEl.innerHTML =
      headerHtml +
      syns
        .slice(0, 7)
        .map((s) => {
          const active = s.activeTierIndex >= 0;
          const isPinned = this.pinnedSynergy === s.type;
          const tiersStr = s.def.tiers
            .map((t, idx) =>
              idx === s.activeTierIndex ? `<b class="tier-on">${t.count}</b>` : `${t.count}`
            )
            .join('/');

          return `
            <button
              type="button"
              class="trait-pill ${active ? 'trait-active' : ''} ${isPinned ? 'trait-pinned' : ''} ${scouted ? 'trait-scouted' : ''}"
              data-synergy-type="${s.type}"
            >
              <div class="trait-hex" style="border-color: ${s.def.color}">${s.def.icon}</div>
              <div class="trait-count">${s.count}</div>
              <div class="trait-text">
                <span class="trait-name">${s.type}</span>
                <span class="trait-tiers">${tiersStr}</span>
              </div>
              <span class="trait-chevron">${isPinned ? '📌' : '›'}</span>
            </button>
          `;
        })
        .join('');

    this.leftSynergiesEl.querySelectorAll<HTMLButtonElement>('[data-synergy-type]').forEach((btn) => {
      const type = btn.dataset.synergyType as PokeType;
      btn.addEventListener('pointerenter', () => {
        if (this.hoveredSynergy !== type) {
          this.hoveredSynergy = type;
          this.renderSynergyPopover();
        }
      });
      btn.addEventListener('pointerleave', () => {
        if (this.hoveredSynergy === type) {
          this.hoveredSynergy = null;
          this.renderSynergyPopover();
        }
      });
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.pinnedSynergy = this.pinnedSynergy === type ? null : type;
        retroAudio.play('click');
        this.hudDirty = true;
      });
    });
  }

  private renderSynergyPopover(): void {
    const targetType = this.pinnedSynergy ?? this.hoveredSynergy;
    if (!targetType) {
      this.synergyPopoverEl.innerHTML = '';
      this.synergyPopoverEl.classList.remove('open');
      return;
    }

    const def = SYNERGY_MAP[targetType];
    if (!def) {
      this.synergyPopoverEl.innerHTML = '';
      this.synergyPopoverEl.classList.remove('open');
      return;
    }

    const scouted = this.getActiveScoutedView();
    const activeList = scouted ? scouted.synergies : this.engine.activeSynergies;
    const live = activeList.find((s) => s.type === targetType);
    const count = live?.count ?? 0;
    const activeIdx = live?.activeTierIndex ?? -1;
    const isPinned = this.pinnedSynergy === targetType;

    const boardSpecies = new Set(
      (scouted ? scouted.units : this.engine.boardUnits).map((u) => u.speciesId)
    );

    // Find every Kanto Pokémon that has this type (base OR unlocked at 3★!)
    const matchingMons = SHOP_POOL_SPECIES.filter((sp) => {
      const base = getPokemonTypes(sp.id, 1);
      const finalTypes = getPokemonTypes(sp.id, 3);
      return base.includes(targetType) || finalTypes.includes(targetType);
    });

    const tiersHtml = def.tiers
      .map((t, idx) => {
        const isCurrent = idx === activeIdx;
        return `
          <div class="syn-card-tier ${isCurrent ? 'tier-current' : ''}">
            <span class="tier-num">(${t.count})</span>
            <span class="tier-text">${t.summary}</span>
          </div>
        `;
      })
      .join('');

    const monsHtml = matchingMons
      .map((sp) => {
        const ownedOnBoard = boardSpecies.has(sp.id);
        const isFinalOnly = !getPokemonTypes(sp.id, 1).includes(targetType);
        const stage = isFinalOnly ? sp.stages[2] : sp.stages[0];
        return `
          <div class="syn-mon-chip cost-${sp.cost} ${ownedOnBoard ? 'on-board' : ''}" title="${stage.name} (${sp.cost}g${isFinalOnly ? ' • Desbloqueia no 3★' : ''})">
            <img class="pixel-sprite syn-mon-sprite" src="${getGbaSpriteUrl(stage.dexId)}" alt="${stage.name}" />
            <span class="syn-mon-name">${stage.name}</span>
            ${isFinalOnly ? `<span class="syn-mon-3s">3★</span>` : ''}
            ${ownedOnBoard ? `<span class="syn-mon-check">✔</span>` : ''}
          </div>
        `;
      })
      .join('');

    this.synergyPopoverEl.innerHTML = `
      <div class="synergy-detail-card ${isPinned ? 'is-pinned' : ''}" style="border-color: ${def.color}">
        <div class="syn-card-head">
          <div class="syn-card-title-row">
            <span class="syn-card-icon" style="border-color:${def.color}">${def.icon}</span>
            <div>
              <div class="syn-card-name">${def.type.toUpperCase()}</div>
              <div class="syn-card-count ${activeIdx >= 0 ? 'active' : ''}">
                ${count} em campo ${activeIdx >= 0 ? '• ATIVA!' : `• falta ${Math.max(0, def.tiers[0].count - count)}`}
              </div>
            </div>
          </div>
          ${
            isPinned
              ? `<button class="insp-close syn-card-close" id="btn-close-syn" title="Fechar">✕</button>`
              : `<span class="syn-pin-hint">Clique p/ fixar</span>`
          }
        </div>

        <p class="syn-card-desc">${def.description}</p>

        <div class="syn-card-tiers">${tiersHtml}</div>

        <div class="syn-card-mons-title">POKÉMON DESTA SINERGIA (${matchingMons.length})</div>
        <div class="syn-card-mons">${monsHtml}</div>
      </div>
    `;
    this.synergyPopoverEl.classList.add('open');

    this.synergyPopoverEl.querySelector('#btn-close-syn')?.addEventListener('click', () => {
      this.pinnedSynergy = null;
      this.hoveredSynergy = null;
      this.hudDirty = true;
    });
  }

  private renderBag(): void {
    const balls = this.engine.pokeballs;

    if (balls.length === 0) {
      this.leftBagEl.innerHTML = '';
      return;
    }

    const ballsHtml = balls
      .map((b) => {
        const def = POKEBALL_DEFS[b.kind];
        const isTargeted =
          this.pendingTarget?.kind === 'cloner' && this.pendingTarget.ballId === b.id;
        const isTargetable =
          b.kind === 'ultraball' || b.kind === 'masterball' || b.kind === 'shiny_charm';
        const isShinyCharm = b.kind === 'shiny_charm';
        return `
          <button
            class="orb-chip ball-${b.kind} ${isShinyCharm ? 'chip-shiny' : ''} ${isTargeted ? 'chip-selected' : ''}"
            data-ball-id="${b.id}"
            data-ball-kind="${b.kind}"
            draggable="${isTargetable}"
            title="${def.name} — ${def.description}"
            style="border-color: ${def.color}"
          >
            ${
              isShinyCharm
                ? `<span class="shiny-chip-icon">✨</span>`
                : `<span class="ball-dot" style="background: linear-gradient(180deg, ${def.color} 50%, ${def.accent} 50%)"></span>`
            }
            <span>${def.name}</span>
          </button>
        `;
      })
      .join('');

    const hasMaster = balls.some((b) => b.kind === 'masterball' || b.kind === 'shiny_charm');
    this.leftBagEl.classList.toggle('has-loot', balls.length > 0);
    this.leftBagEl.classList.toggle('has-master', hasMaster);

    this.leftBagEl.innerHTML = `
      <div class="rack-title">
        <span>POKÉBOLAS</span>
        <span class="rack-count ${hasMaster ? 'master' : balls.length > 0 ? 'active' : ''}">${balls.length}</span>
      </div>
      <div class="rack-chips">${ballsHtml}</div>
    `;

    this.leftBagEl.querySelectorAll<HTMLButtonElement>('[data-ball-id]').forEach((btn) => {
      const ballId = btn.dataset.ballId!;
      const kind = btn.dataset.ballKind as PokeballKind;
      btn.addEventListener('click', () => {
        if (kind === 'pokeball' || kind === 'greatball') {
          this.pendingTarget = null;
          this.engine.openPokeball(ballId);
        } else {
          this.heldUid = null;
          if (this.pendingTarget?.kind === 'cloner' && this.pendingTarget.ballId === ballId) {
            this.pendingTarget = null;
          } else {
            this.pendingTarget = {
              kind: 'cloner',
              ballId,
              ballKind: kind,
              label:
                kind === 'shiny_charm'
                  ? 'Clique em qualquer Pokémon aliado para torná-lo SHINY ✨! (Botão direito ou Esc cancela)'
                  : kind === 'masterball'
                  ? 'Clique em um Pokémon aliado para clonar EXATAMENTE como está (mantendo 1★/2★/3★)! (Botão direito ou Esc cancela)'
                  : `Clique em um Pokémon aliado para clonar (1★) com ${POKEBALL_DEFS[kind].name}! (Botão direito ou Esc cancela)`,
            };
          }
          retroAudio.play('click');
          this.hudDirty = true;
        }
      });
      btn.addEventListener('dragstart', (e) => {
        if (kind === 'ultraball' || kind === 'masterball' || kind === 'shiny_charm') {
          e.dataTransfer?.setData('text/cloner-ball-id', ballId);
        }
      });
    });
  }

  private renderBench(): void {
    const slotsHtml: string[] = [];
    for (let i = 0; i < BENCH_SIZE; i++) {
      const u = this.engine.benchUnits.find((b) => b.benchIndex === i);
      if (!u) {
        slotsHtml.push(`<div class="bench-slot empty" data-bench-index="${i}"></div>`);
      } else {
        const sp = POKEMON_MAP[u.speciesId];
        const stage = getPokemonStage(u.speciesId, u.stars);
        const isUnitShiny = Boolean(u.isShiny || stage.shiny);
        const sprite = getGbaSpriteUrl(stage.dexId, isUnitShiny);
        const selected = u.uid === this.selectedUid;
        const isHeld = u.uid === this.heldUid;
        const canSwapHere = Boolean(this.heldUid) && this.heldUid !== u.uid;
        const itemIcons = u.items.map((id) => HELD_ITEM_MAP[id]?.icon ?? '').join('');
        slotsHtml.push(`
          <div
            class="bench-slot filled cost-${sp.cost} ${isUnitShiny ? 'is-shiny-unit' : ''} ${selected ? 'selected' : ''} ${isHeld ? 'is-held' : ''} ${canSwapHere ? 'swap-target' : ''}"
            data-bench-index="${i}"
            data-unit-uid="${u.uid}"
            draggable="true"
            title="${stage.name}${isUnitShiny ? ' ✨ SHINY' : ''} (${u.stars}★ • ${getPokemonRole(sp.id)}) — Clique para pegar ou [E] para vender"
          >
            <div class="bench-stars star-${u.stars}">${'★'.repeat(u.stars)}${isUnitShiny ? ' ✨' : ''}</div>
            ${canSwapHere ? `<div class="bench-swap-tag">⇄</div>` : ''}
            <img class="pixel-sprite bench-sprite" src="${sprite}" alt="${stage.name}" />
            <div class="bench-name">${stage.name}</div>
            ${itemIcons ? `<div class="bench-items">${itemIcons}</div>` : ''}
          </div>
        `);
      }
    }

    this.benchEl.innerHTML = slotsHtml.join('');

    this.benchEl.querySelectorAll<HTMLElement>('.bench-slot').forEach((slotEl) => {
      const idx = Number(slotEl.dataset.benchIndex);
      const uid = slotEl.dataset.unitUid;

      slotEl.addEventListener('pointerenter', () => {
        this.hoveredBenchUnitUid = uid ?? null;
      });
      slotEl.addEventListener('pointerleave', () => {
        if (this.hoveredBenchUnitUid === (uid ?? null)) {
          this.hoveredBenchUnitUid = null;
        }
      });

      slotEl.addEventListener('click', () => {
        if (uid) {
          this.handleSelectUnit(uid);
        } else if (this.heldUid) {
          if (this.engine.moveUnitToBench(this.heldUid, idx)) {
            this.selectedUid = this.heldUid;
            this.heldUid = null;
          }
          this.hudDirty = true;
        }
      });

      slotEl.addEventListener('dragstart', (e) => {
        if (uid) {
          e.dataTransfer?.setData('text/unit-uid', uid);
          this.draggingUid = uid;
          this.renderShopDock();
        }
      });

      slotEl.addEventListener('dragend', () => {
        if (this.draggingUid) {
          this.draggingUid = null;
          this.renderShopDock();
        }
      });

      slotEl.addEventListener('dragover', (e) => e.preventDefault());
      slotEl.addEventListener('drop', (e) => {
        e.preventDefault();
        const draggedUid = e.dataTransfer?.getData('text/unit-uid');
        if (draggedUid) {
          this.engine.moveUnitToBench(draggedUid, idx);
          return;
        }
        const itemEntryId = e.dataTransfer?.getData('text/item-entry-id');
        if (itemEntryId && uid) {
          this.engine.equipItemToUnit(itemEntryId, uid);
          return;
        }
        const clonerBallId = e.dataTransfer?.getData('text/cloner-ball-id');
        if (clonerBallId && uid) {
          this.engine.useClonerBallOnUnit(clonerBallId, uid);
        }
      });
    });
  }

  private renderLeaderboard(): void {
    const sorted = [...this.engine.trainers].sort((a, b) => {
      if (a.eliminated !== b.eliminated) return a.eliminated ? 1 : -1;
      return b.hp - a.hp;
    });

    const headerHtml = `
      <div class="lb-header">
        <span>🏆 LIGA DE KANTO</span>
        <span class="lb-hint">Clique p/ espiar</span>
      </div>
    `;

    this.rightLeaderboardEl.innerHTML =
      headerHtml +
      sorted
        .map((t, idx) => {
          const isCurrentOpp =
            this.engine.phase === 'combat' && t.id === this.engine.currentOpponentBotId;
          const isScoutingThis =
            (!t.isPlayer && this.scoutingTrainerId === t.id) ||
            (t.isPlayer && this.scoutingTrainerId === null);
          const avatar = getGbaSpriteUrl(t.avatarDexId);
          const hpPct = Math.max(0, Math.min(100, (t.hp / t.maxHp) * 100));
          const hpColor = t.hp <= 25 ? '#ef4444' : t.hp <= 50 ? '#f59e0b' : t.isPlayer ? '#4ade80' : '#38bdf8';

          return `
            <button
              type="button"
              class="standing-pill ${t.isPlayer ? 'is-player' : 'is-rival'} ${t.eliminated ? 'is-out' : ''} ${isCurrentOpp ? 'is-fighting' : ''} ${!t.isPlayer && this.scoutingTrainerId === t.id ? 'is-scouting' : ''}"
              data-trainer-id="${t.id}"
              ${t.eliminated ? 'disabled' : ''}
              title="${
                t.isPlayer
                  ? `${t.name} (VOCÊ) • Clique para voltar ao seu tabuleiro`
                  : t.eliminated
                  ? `${t.name} foi eliminado`
                  : `Clique para espiar o tabuleiro e sinergias de ${t.name} (Nível ${t.level})`
              }"
            >
              <span class="st-rank">#${idx + 1}</span>
              <div class="st-info">
                <div class="st-name-row">
                  <span class="st-name">${t.name}</span>
                  ${t.isPlayer ? `<span class="st-you-pill">VOCÊ</span>` : ''}
                  ${!t.isPlayer && isScoutingThis ? `<span class="st-eye-pill">👁️</span>` : ''}
                </div>
                <div class="st-bar"><div class="st-fill" style="width:${hpPct}%; background:${hpColor}"></div></div>
              </div>
              <div class="st-hp">${t.eliminated ? 'KO' : t.hp}</div>
              <div class="st-avatar-ring">
                <img class="pixel-sprite st-avatar" src="${avatar}" alt="${t.name}" />
                <span class="st-lvl">${t.level}</span>
              </div>
            </button>
          `;
        })
        .join('');

    this.rightLeaderboardEl.querySelectorAll<HTMLButtonElement>('[data-trainer-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.trainerId!;
        const trainer = this.engine.trainers.find((x) => x.id === id);
        if (!trainer || trainer.eliminated) return;

        if (trainer.isPlayer) {
          this.scoutingTrainerId = null;
        } else {
          this.scoutingTrainerId = this.scoutingTrainerId === id ? null : id;
          this.heldUid = null;
          this.pendingTarget = null;
        }
        this.selectedUid = null;
        this.pinnedSynergy = null;
        retroAudio.play('click');
        this.hudDirty = true;
      });
    });
  }

  private renderInspector(): void {
    const scouted = this.getActiveScoutedView();
    const unit = scouted
      ? scouted.units.find((u) => u.uid === this.selectedUid)
      : this.engine.units.find((u) => u.uid === this.selectedUid);
    if (!unit) {
      this.inspectorPopoverEl.innerHTML = '';
      this.inspectorPopoverEl.classList.remove('open');
      return;
    }

    const sp = POKEMON_MAP[unit.speciesId];
    const stage = getPokemonStage(unit.speciesId, unit.stars);
    const isUnitShiny = Boolean(unit.isShiny || stage.shiny);
    const role = getPokemonRole(unit.speciesId);
    const sprite = getGbaSpriteUrl(stage.dexId, isUnitShiny);
    const hpMult = unit.stars === 1 ? 1 : unit.stars === 2 ? 1.7 : 2.65;
    const atkMult = unit.stars === 1 ? 1 : unit.stars === 2 ? 1.5 : 2.2;
    const hp = Math.round(sp.baseStats.hp * hpMult);
    const atk = Math.round(sp.baseStats.atk * atkMult);
    const sellVal = scouted ? 0 : this.engine.getSellValue(unit);
    const inFrontTwo = unit.location === 'board' && (unit.row === 4 || unit.row === 5);
    const inBackTwo = unit.location === 'board' && (unit.row === 6 || unit.row === 7);
    const activeSyns = (scouted ? scouted.synergies : this.engine.activeSynergies).filter(
      (s) => s.activeTierIndex >= 0
    );
    const hasFrontSyn =
      inFrontTwo && activeSyns.some((s) => s.type === 'Lutador' || s.type === 'Pedra');
    const hasBackSyn = inBackTwo && activeSyns.some((s) => s.type === 'Psíquico');

    const currTypes = getPokemonTypes(unit.speciesId, unit.stars);
    const futureTypes = unit.stars < 3 ? getUnlockedFinalTypes(unit.speciesId) : [];

    const typesHtml = [
      ...currTypes.map(
        (t) => `<span class="type-badge" style="background:${TYPE_COLORS[t]}">${t}</span>`
      ),
      ...futureTypes.map(
        (t) =>
          `<span class="type-badge type-unlock-hint" title="Desbloqueado ao evoluir para 3★ (${sp.stages[2].name})">+${t} 3★</span>`
      ),
    ].join('');

    const itemsHtml =
      unit.items.length > 0
        ? unit.items
            .map((id) => {
              const it = HELD_ITEM_MAP[id];
              return `<span class="insp-item" title="${it.description}">${it.icon} ${it.name}</span>`;
            })
            .join('')
        : '<span class="muted">Sem itens (0/3)</span>';

    this.inspectorPopoverEl.innerHTML = `
      <div class="inspector-floating-card">
        <button class="insp-close" id="btn-close-insp" title="Fechar">✕</button>
        <div class="insp-head">
          <img class="pixel-sprite insp-sprite" src="${sprite}" alt="${stage.name}" />
          <div>
            <div class="insp-name">${stage.name} <span class="star-${unit.stars}">${'★'.repeat(unit.stars)}</span>${isUnitShiny ? ` <span class="insp-shiny-pill">✨ SHINY</span>` : ''}</div>
            <div class="insp-rarity cost-text-${sp.cost}">${ROLE_ICON[role]} ${role} • ${sp.rarityLabel} (${sp.cost}g)</div>
            <div class="insp-types">${typesHtml}</div>
          </div>
        </div>
        ${hasFrontSyn ? `<div class="frontline-badge">🥊⛰️ Sinergia de Linha de Frente ativa!</div>` : ''}
        ${hasBackSyn ? `<div class="frontline-badge">🔮 Sinergia Psíquica (Linha de Trás) ativa!</div>` : ''}
        <div class="insp-stats">
          <div>❤️ HP: <b>${hp}</b></div>
          <div>⚔️ ATK: <b>${atk}</b></div>
          <div>🛡️ ARM: <b>${sp.baseStats.armor}</b></div>
          <div>📏 Alcance: <b>${sp.baseStats.range}</b></div>
        </div>
        <div class="insp-skill">
          <div class="skill-title" style="color:${sp.skill.color}">✨ ${sp.skill.name} (${sp.baseStats.maxMana} PP)</div>
          <div class="skill-desc">${sp.skill.description}</div>
        </div>
        <div class="insp-actions">
          ${
            scouted
              ? `<span class="insp-scout-owner">👁️ Equipe de ${scouted.trainerName}</span>`
              : `
                ${
                  unit.location === 'board' && this.engine.phase === 'prep'
                    ? `<button class="btn btn-glass btn-sm" id="btn-to-bench">⬇ Banco</button>`
                    : ''
                }
                <button class="btn btn-danger btn-sm" id="btn-sell-unit">💰 Vender (+${sellVal}g)</button>
              `
          }
        </div>
      </div>
    `;
    this.inspectorPopoverEl.classList.add('open');

    this.inspectorPopoverEl.querySelector('#btn-close-insp')?.addEventListener('click', () => {
      this.selectedUid = null;
      this.hudDirty = true;
    });
    this.inspectorPopoverEl.querySelector('#btn-to-bench')?.addEventListener('click', () => {
      this.engine.moveUnitToBench(unit.uid);
    });
    this.inspectorPopoverEl.querySelector('#btn-sell-unit')?.addEventListener('click', () => {
      if (this.engine.sellUnit(unit.uid)) {
        this.selectedUid = null;
      }
    });
  }

  private renderShopDock(): void {
    const p = this.engine.player;
    const nextXp = XP_TO_NEXT[p.level] ?? 0;
    const xpPct = nextXp > 0 ? Math.min(100, Math.round((this.engine.xp / nextXp) * 100)) : 100;
    const odds = SHOP_ODDS[p.level] ?? SHOP_ODDS[MAX_LEVEL];
    const interest = Math.min(5, Math.floor(p.gold / 10));
    const baseInc = this.engine.stage === 1 ? 4 : 5;
    const absStreak = Math.abs(p.streak);
    const streakBonus = absStreak >= 5 ? 3 : absStreak >= 4 ? 2 : absStreak >= 2 ? 1 : 0;
    const nextRoundGold = baseInc + interest + streakBonus;

    // Gold-to-Level-Up Calculator (zero mental math!)
    const isMaxLevel = p.level >= MAX_LEVEL;
    const xpMissing = isMaxLevel ? 0 : Math.max(0, nextXp - this.engine.xp);
    const clicksToNext = isMaxLevel ? 0 : Math.ceil(xpMissing / 4);
    const goldToNext = clicksToNext * 4;
    const affordableXp = Math.floor(p.gold / 4) * 4;
    const affordPct =
      !isMaxLevel && nextXp > 0
        ? Math.min(100, Math.round(((this.engine.xp + affordableXp) / nextXp) * 100))
        : 100;

    let simGold = p.gold;
    let simLv = p.level;
    let simXp = this.engine.xp;
    while (simLv < MAX_LEVEL && simGold >= 4) {
      const need = XP_TO_NEXT[simLv] ?? 999;
      simGold -= 4;
      simXp += 4;
      if (simXp >= need) {
        simXp -= need;
        simLv += 1;
      }
    }
    const reachableLevel = simLv;
    const canUpNow = !isMaxLevel && reachableLevel > p.level;
    const missingGold = Math.max(0, goldToNext - p.gold);

    const xpCalcText = isMaxLevel
      ? '👑 Nível Máximo'
      : canUpNow
      ? reachableLevel > p.level + 1
        ? `✅ ${goldToNext}g p/ Nv.${p.level + 1} · Dá até Nv.${reachableLevel}!`
        : `✅ Upar Nv.${p.level + 1}: ${goldToNext}g (${clicksToNext}×)`
      : `💰 Nv.${p.level + 1}: ${goldToNext}g (falta ${missingGold}g)`;

    const xpBtnTitle = isMaxLevel
      ? 'Você já está no nível máximo!'
      : `Faltam ${xpMissing} XP (${clicksToNext} clique${clicksToNext > 1 ? 's' : ''} = ${goldToNext}g) para o Nível ${p.level + 1}. Com seus ${p.gold}g atuais você pode chegar ao Nível ${reachableLevel}.`;

    const activeWeather = this.engine.weather;
    const cardsHtml = this.engine.shop
      .map((slot, idx) => {
        if (slot.purchased) {
          return `<div class="shop-card purchased"><span>CAPTURADO</span></div>`;
        }
        const sp = POKEMON_MAP[slot.speciesId];
        const stage = sp.stages[0];
        const role = getPokemonRole(sp.id);
        const sprite = getGbaSpriteUrl(stage.dexId);
        const ownedCount = this.engine.units.filter(
          (u) => u.speciesId === sp.id && u.stars === 1
        ).length;
        const canAfford = p.gold >= sp.cost;
        const evoAlert = ownedCount >= 2;
        const allTypes = [...getPokemonTypes(sp.id, 1), ...getUnlockedFinalTypes(sp.id)];
        const isWeatherBoosted = allTypes.some((t) => activeWeather.favoredTypes.includes(t));

        return `
          <button
            class="shop-card cost-${sp.cost} ${!canAfford ? 'unaffordable' : ''} ${evoAlert ? 'evo-ready' : ''} ${isWeatherBoosted ? 'weather-favored' : ''}"
            ${isWeatherBoosted ? `style="--weather-color:${activeWeather.accentColor}"` : ''}
            data-shop-idx="${idx}"
          >
            ${
              evoAlert
                ? `<div class="evo-tag">✨ EVOLUÇÃO!</div>`
                : ownedCount === 1
                ? `<div class="pair-tag">PAR (1/3)</div>`
                : ''
            }
            <div class="shop-card-top">
              <span class="shop-rarity">${ROLE_ICON[role]} ${sp.rarityLabel}${
                isWeatherBoosted
                  ? ` <span class="shop-weather-pip" title="${activeWeather.icon} Favorecido por ${activeWeather.name} (${activeWeather.bonusSummary})">${activeWeather.icon}</span>`
                  : ''
              }</span>
              <span class="shop-cost">💰 ${sp.cost}</span>
            </div>
            <div class="shop-sprite-wrap">
              <img class="pixel-sprite shop-sprite" src="${sprite}" alt="${stage.name}" />
            </div>
            <div class="shop-name">${stage.name}</div>
            <div class="shop-types">
              ${getPokemonTypes(sp.id, 1)
                .map((t) => `<span class="mini-type" style="background:${TYPE_COLORS[t]}">${t}</span>`)
                .join('')}
              ${getUnlockedFinalTypes(sp.id)
                .map((t) => `<span class="mini-type mini-unlock" title="Ganha ${t} no 3★">+${t} 3★</span>`)
                .join('')}
            </div>
          </button>
        `;
      })
      .join('');

    const activeSellUid = this.heldUid ?? this.draggingUid;
    const sellCandidate = activeSellUid
      ? this.engine.units.find((u) => u.uid === activeSellUid) ?? null
      : null;
    const canSellCandidate =
      sellCandidate !== null &&
      !(this.engine.phase === 'combat' && sellCandidate.location === 'board');

    const sellZoneHtml =
      canSellCandidate && sellCandidate
        ? (() => {
            const val = this.engine.getSellValue(sellCandidate);
            const st = getPokemonStage(sellCandidate.speciesId, sellCandidate.stars);
            return `
              <div class="shop-sell-zone" id="shop-sell-zone">
                <div class="sell-zone-icon">💰</div>
                <div class="sell-zone-title">SOLTE AQUI PARA VENDER ${st.name.toUpperCase()} (${'★'.repeat(sellCandidate.stars)})</div>
                <div class="sell-zone-value">+${val} OURO</div>
              </div>
            `;
          })()
        : '';

    this.shopDockEl.innerHTML = `
      <!-- Floating Gold / Streak / Odds Ridge perched atop Shop like TFT -->
      <div class="shop-ridge">
        <div class="ridge-odds">
          <span class="cost-text-1">● ${odds[0]}%</span>
          <span class="cost-text-2">● ${odds[1]}%</span>
          <span class="cost-text-3">● ${odds[2]}%</span>
          <span class="cost-text-4">● ${odds[3]}%</span>
          <span class="cost-text-5">● ${odds[4]}%</span>
        </div>
        <div
          class="ridge-gold-pill"
          title="Próxima renda: +${nextRoundGold}g (Base +${baseInc}g • Juros +${interest}g • Sequência +${streakBonus}g). Mantenha 50g para juros máximos (+5g) e Slow Roll!"
        >
          <span class="gold-val">💰 <b>${p.gold}</b></span>
          <span class="gold-meta">Juros +${interest}</span>
          <span class="gold-meta">${p.streak > 0 ? `🔥+${p.streak}` : p.streak < 0 ? `❄️${p.streak}` : '—'}</span>
          <span class="gold-income-chip">+${nextRoundGold}g/rd</span>
        </div>
        <button class="btn btn-lock ${this.engine.shopLocked ? 'locked' : ''}" id="btn-lock-shop">
          ${this.engine.shopLocked ? '🔒 Trancada' : '🔓 Trancar'}
        </button>
      </div>

      <div class="shop-dock-body">
        <div class="shop-controls">
          <div class="level-compact ${canUpNow ? 'can-level-up' : ''}" title="${xpBtnTitle}">
            <div class="level-top">
              <span class="lvl-badge">NV. ${p.level}</span>
              <span class="xp-text">${isMaxLevel ? 'MAX' : `${this.engine.xp}/${nextXp} XP`}</span>
            </div>
            <div class="xp-bar">
              ${!isMaxLevel && affordPct > xpPct ? `<div class="xp-afford-fill ${canUpNow ? 'full' : ''}" style="width:${affordPct}%"></div>` : ''}
              <div class="xp-fill" style="width:${xpPct}%"></div>
            </div>
            <div class="xp-gold-helper ${canUpNow ? 'ready' : isMaxLevel ? 'maxed' : ''}">${xpCalcText}</div>
          </div>
          <button class="btn btn-xp ${canUpNow ? 'xp-ready-glow' : ''}" id="btn-buy-xp" title="${xpBtnTitle}" ${isMaxLevel || p.gold < 4 ? 'disabled' : ''}>
            ⬆ Comprar XP <small>(4g · F)</small>
          </button>
          <button class="btn btn-reroll" id="btn-reroll" ${p.gold < 2 ? 'disabled' : ''}>
            🔄 Roleta <small>(2g · D)</small>
          </button>
        </div>

        <div class="shop-cards-wrap">
          <div class="shop-cards">${cardsHtml}</div>
          ${sellZoneHtml}
        </div>
      </div>
    `;

    const sellZoneEl = this.shopDockEl.querySelector('#shop-sell-zone');
    if (sellZoneEl && sellCandidate) {
      sellZoneEl.addEventListener('click', () => {
        const uid = sellCandidate.uid;
        if (this.engine.sellUnit(uid)) {
          if (this.selectedUid === uid) this.selectedUid = null;
          this.heldUid = null;
          this.draggingUid = null;
          this.hudDirty = true;
        }
      });
      sellZoneEl.addEventListener('dragover', (e) => {
        e.preventDefault();
        sellZoneEl.classList.add('drag-over');
      });
      sellZoneEl.addEventListener('dragleave', () => {
        sellZoneEl.classList.remove('drag-over');
      });
      sellZoneEl.addEventListener('drop', (e) => {
        e.preventDefault();
        const draggedUid = (e as DragEvent).dataTransfer?.getData('text/unit-uid') || sellCandidate.uid;
        if (draggedUid && this.engine.sellUnit(draggedUid)) {
          if (this.selectedUid === draggedUid) this.selectedUid = null;
          this.heldUid = null;
          this.draggingUid = null;
          this.hudDirty = true;
        }
      });
    }

    this.shopDockEl.querySelector('#btn-buy-xp')?.addEventListener('click', () => {
      this.engine.buyXp();
    });
    this.shopDockEl.querySelector('#btn-reroll')?.addEventListener('click', () => {
      this.engine.rollShop();
    });
    this.shopDockEl.querySelector('#btn-lock-shop')?.addEventListener('click', () => {
      this.engine.toggleShopLock();
    });
    this.shopDockEl.querySelectorAll<HTMLButtonElement>('[data-shop-idx]').forEach((btn) => {
      const idx = Number(btn.dataset.shopIdx);
      btn.addEventListener('pointerenter', () => {
        const slot = this.engine.shop[idx];
        if (!slot || slot.purchased) return;
        this.showShopHoverCard(slot.speciesId, btn.getBoundingClientRect());
      });
      btn.addEventListener('pointerleave', () => {
        this.hideShopHoverCard();
      });
      btn.addEventListener('click', () => {
        this.hideShopHoverCard();
        this.engine.buyShopSlot(idx);
      });
    });
  }

  private hideShopHoverCard(): void {
    if (!this.shopHoverCardEl) return;
    this.shopHoverCardEl.classList.remove('open');
    this.shopHoverCardEl.innerHTML = '';
  }

  private showShopHoverCard(speciesId: string, anchorRect: DOMRect): void {
    const sp = POKEMON_MAP[speciesId];
    if (!sp) return;
    const stage = sp.stages[0];
    const role = getPokemonRole(sp.id);
    const baseTypes = getPokemonTypes(sp.id, 1);
    const unlocked3 = getUnlockedFinalTypes(sp.id);
    const sprite = getGbaSpriteUrl(stage.dexId);

    const w = this.engine.weather;
    const isWeatherFavored = [...baseTypes, ...unlocked3].some((t) =>
      w.favoredTypes.includes(t)
    );
    const poolRem = this.engine.getRemainingPoolCount(sp.id);
    const poolMax = this.engine.getMaxPoolCount(sp.id);
    const poolTone =
      poolRem <= 2 ? 'low' : poolRem <= Math.ceil(poolMax * 0.45) ? 'mid' : 'high';

    const roleDesc: Record<UnitRole, string> = {
      Tanque: 'Linha de frente resistente',
      Lutador: 'Combate corpo a corpo',
      Atirador: 'Dano físico à distância',
      Mago: 'Alto dano de habilidade',
    };

    this.shopHoverCardEl.innerHTML = `
      <div class="shc-inner cost-${sp.cost}">
        <div class="shc-head">
          <img class="pixel-sprite shc-sprite" src="${sprite}" alt="${stage.name}" />
          <div class="shc-title-col">
            <div class="shc-name-row">
              <span class="shc-name">${stage.name}</span>
              <span class="shc-cost cost-text-${sp.cost}">💰 ${sp.cost}g • ${sp.rarityLabel}</span>
            </div>
            <div class="shc-role-row">
              <span class="shc-role-pill">${ROLE_ICON[role]} ${role}</span>
              <span class="shc-role-hint">${roleDesc[role]}</span>
            </div>
            <div class="shc-types-row">
              ${baseTypes
                .map(
                  (t) =>
                    `<span class="shc-type-badge" style="background:${TYPE_COLORS[t]}">${SYNERGY_MAP[t]?.icon ?? '✦'} ${t}</span>`
                )
                .join('')}
              ${unlocked3
                .map(
                  (t) =>
                    `<span class="shc-type-unlock">+${SYNERGY_MAP[t]?.icon ?? '✦'} ${t} (3★)</span>`
                )
                .join('')}
            </div>
          </div>
        </div>

        ${
          isWeatherFavored
            ? `<div class="shc-weather-row" style="border-color:${w.accentColor}; color:${w.accentColor}">${w.icon} <b>${w.name}:</b> ${w.bonusSummary}</div>`
            : ''
        }

        <div class="shc-stats">
          <span>❤️ <b>${sp.baseStats.hp}</b></span>
          <span>⚔️ <b>${sp.baseStats.atk}</b></span>
          <span>🛡️ <b>${sp.baseStats.armor}</b></span>
          <span>📏 <b>${sp.baseStats.range} ${sp.baseStats.range === 1 ? 'casa' : 'casas'}</b></span>
        </div>

        <div class="shc-skill" style="border-color:${sp.skill.color}">
          <div class="shc-skill-head">
            <span style="color:${sp.skill.color}">✨ ${sp.skill.name}</span>
            <span class="shc-pp">${sp.baseStats.startMana}/${sp.baseStats.maxMana} PP</span>
          </div>
          <div class="shc-skill-desc">${sp.skill.description}</div>
        </div>

        <div class="shc-evo">
          <span>★ ${sp.stages[0].name}</span>
          <span class="shc-evo-arr">➔</span>
          <span>★★ ${sp.stages[1].name}</span>
          <span class="shc-evo-arr">➔</span>
          <span class="shc-evo-gold">★★★ ${sp.stages[2].name}</span>
        </div>

        <div class="shc-pool-row tone-${poolTone}">
          <span>📦 Pool compartilhado da partida:</span>
          <b>${poolRem} / ${poolMax} cópias restantes</b>
        </div>
      </div>
    `;

    const cardWidth = 312;
    const centerX = anchorRect.left + anchorRect.width / 2;
    const clampedLeft = Math.max(
      14,
      Math.min(window.innerWidth - cardWidth - 14, centerX - cardWidth / 2)
    );
    this.shopHoverCardEl.style.left = `${Math.round(clampedLeft)}px`;
    this.shopHoverCardEl.classList.add('open');
  }

  private triggerTrainerCardEffect(kind: 'victory' | 'damage', damageAmt = 0): void {
    this.trainerCardEl.classList.remove('fx-victory', 'fx-damage');
    void this.trainerCardEl.offsetWidth;
    this.trainerCardEl.classList.add(kind === 'victory' ? 'fx-victory' : 'fx-damage');

    const pop = document.createElement('div');
    pop.className = `trainer-fx-pop ${kind === 'victory' ? 'pop-victory' : 'pop-damage'}`;
    pop.innerHTML =
      kind === 'victory'
        ? `<span>✨ 🏆 VITÓRIA! ✨</span>`
        : `<span>💥 -${damageAmt} HP</span>`;
    this.trainerCardEl.appendChild(pop);

    if (kind === 'damage') {
      this.damageVignetteEl.classList.remove('active');
      void this.damageVignetteEl.offsetWidth;
      this.damageVignetteEl.classList.add('active');
      window.setTimeout(() => this.damageVignetteEl.classList.remove('active'), 650);
    }

    window.setTimeout(() => {
      pop.remove();
      this.trainerCardEl.classList.remove('fx-victory', 'fx-damage');
    }, kind === 'victory' ? 1600 : 1150);
  }

  private renderRoundBanner(): void {
    if (this.engine.phase !== 'round_end' || !this.engine.lastRoundSummary) {
      this.roundBannerEl.innerHTML = '';
      return;
    }
    const s = this.engine.lastRoundSummary;
    this.roundBannerEl.innerHTML = `
      <div class="round-summary-banner ${s.won ? 'win' : 'lose'}">
        <div class="rs-title">${s.won ? '🏆 VITÓRIA!' : '💥 DERROTA!'}</div>
        <div class="rs-sub">${s.opponentName}</div>
        <div class="rs-loot">
          +${s.goldEarned}g Renda ${s.damageTaken > 0 ? `• -${s.damageTaken} HP` : ''}
          ${s.lootText.length > 0 ? `• ${s.lootText.join(' · ')}` : ''}
        </div>
      </div>
    `;
  }

  private renderModals(): void {
    if (this.engine.phase === 'victory' || this.engine.phase === 'defeat') {
      const won = this.engine.phase === 'victory';
      this.modalLayerEl.innerHTML = `
        <div class="modal-backdrop">
          <div class="gba-modal end-modal">
            <div class="modal-title">${won ? '🏆 CAMPEÃO DA LIGA DE KANTO!' : '💀 FIM DE JOGO'}</div>
            <p class="modal-desc">
              ${
                won
                  ? `Parabéns! Você derrotou todos os 7 líderes e rivais de Kanto na rodada ${this.engine.roundLabel}!`
                  : `Sua equipe foi derrotada na rodada ${this.engine.roundLabel}. Ajuste sua linha de frente e tente novamente!`
              }
            </p>
            <div style="display:flex;gap:8px;justify-content:center">
              <button class="btn btn-fight" id="btn-play-again">🎮 Jogar Novamente</button>
              <button class="btn btn-glass" id="btn-end-menu">🏠 Voltar ao Menu</button>
            </div>
          </div>
        </div>
      `;
      this.modalLayerEl.querySelector('#btn-play-again')?.addEventListener('click', () => {
        this.selectedUid = null;
        this.pendingTarget = null;
        this.cutInPlayer.resetMatchSeen();
        this.engine.startNewMatch();
      });
      this.modalLayerEl.querySelector('#btn-end-menu')?.addEventListener('click', () => {
        this.onExitToMenu();
      });
      return;
    }

    // Stage Milestone Modal (Insígnias de Ginásio / Mudança Climática)
    if (this.engine.pendingBadgeChoices) {
      const choices = this.engine.pendingBadgeChoices;
      this.modalLayerEl.innerHTML = `
        <div class="modal-backdrop">
          <div class="gba-modal greatball-modal">
            <div class="modal-title">🏅 MARCO DO ESTÁGIO ${this.engine.stage} — ESCOLHA UMA INSÍGNIA DE KANTO</div>
            <p class="modal-desc">Um novo estágio da Liga começou! Escolha 1 benefício tático permanente ou recurso para moldar sua estratégia:</p>
            <div class="greatball-choices">
              ${choices
                .map(
                  (b) => `
                  <button class="gb-choice-card badge-choice-card" style="border-color:${b.color}" data-badge-pick="${b.id}">
                    <div class="badge-choice-icon" style="border-color:${b.color}">${b.icon}</div>
                    <div class="gb-name">${b.name}</div>
                    <p class="badge-choice-desc">${b.description}</p>
                  </button>
                `
                )
                .join('')}
            </div>
          </div>
        </div>
      `;

      this.modalLayerEl.querySelectorAll<HTMLButtonElement>('[data-badge-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.engine.confirmStageBadgePick(btn.dataset.badgePick!);
        });
      });
      return;
    }

    if (this.engine.pendingGreatBall) {
      const options = this.engine.pendingGreatBall.options;
      this.modalLayerEl.innerHTML = `
        <div class="modal-backdrop">
          <div class="gba-modal greatball-modal">
            <div class="modal-title">🔵 GREAT BALL — ENCONTRO NA GRAMA ALTA!</div>
            <p class="modal-desc">Escolha 1 Pokémon para capturar e adicionar ao seu banco:</p>
            <div class="greatball-choices">
              ${options
                .map((spId) => {
                  const sp = POKEMON_MAP[spId];
                  const stage = sp.stages[0];
                  const sprite = getGbaSpriteUrl(stage.dexId);
                  return `
                    <button class="gb-choice-card cost-${sp.cost}" data-gb-pick="${spId}">
                      <div class="gb-cost">${ROLE_ICON[getPokemonRole(sp.id)]} ${sp.rarityLabel} • ${sp.cost}g</div>
                      <img class="pixel-sprite gb-sprite" src="${sprite}" alt="${stage.name}" />
                      <div class="gb-name">${stage.name}</div>
                      <div class="shop-types">
                        ${sp.types
                          .map((t) => `<span class="mini-type" style="background:${TYPE_COLORS[t]}">${t}</span>`)
                          .join('')}
                      </div>
                      <div class="gb-skill">✨ ${sp.skill.name}</div>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        </div>
      `;

      this.modalLayerEl.querySelectorAll<HTMLButtonElement>('[data-gb-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.engine.confirmGreatBallPick(btn.dataset.gbPick!);
        });
      });
      return;
    }

    if (this.clipModalOpen) {
      const uploadedKeys = new Set(getRuntimeClipKeys());
      const rowsHtml = SHOP_POOL_SPECIES.map((sp) => {
        const evo2Key = `evo-${sp.id}-2`;
        const evo3Key = `evo-${sp.id}-3`;
        const ultKey = `ult-${sp.id}`;
        return `
          <div class="clip-row">
            <div class="clip-poke">
              <img class="pixel-sprite clip-thumb" src="${getGbaSpriteUrl(sp.stages[0].dexId)}" alt="${sp.stages[0].name}" />
              <div>
                <strong>${sp.stages[0].name}</strong> ➔ ${sp.stages[1].name} ➔ ${sp.stages[2].name}
                <div class="clip-skill-name">Ultimate: ${sp.skill.name}</div>
              </div>
            </div>
            <div class="clip-actions">
              <label class="clip-upload-btn ${uploadedKeys.has(evo2Key) ? 'has-clip' : ''}">
                ${uploadedKeys.has(evo2Key) ? '✅' : '📁'} Evo 2★
                <input type="file" accept="video/mp4,video/webm" data-clip-key="${evo2Key}" hidden />
              </label>
              <label class="clip-upload-btn ${uploadedKeys.has(evo3Key) ? 'has-clip' : ''}">
                ${uploadedKeys.has(evo3Key) ? '✅' : '📁'} Evo 3★
                <input type="file" accept="video/mp4,video/webm" data-clip-key="${evo3Key}" hidden />
              </label>
              <label class="clip-upload-btn ${uploadedKeys.has(ultKey) ? 'has-clip' : ''}">
                ${uploadedKeys.has(ultKey) ? '✅' : '📁'} Ult
                <input type="file" accept="video/mp4,video/webm" data-clip-key="${ultKey}" hidden />
              </label>
              <button class="btn btn-glass btn-xs" data-test-evo="${sp.id}">▶ Evo</button>
              <button class="btn btn-glass btn-xs" data-test-ult="${sp.id}">▶ Ult</button>
            </div>
          </div>
        `;
      }).join('');

      this.modalLayerEl.innerHTML = `
        <div class="modal-backdrop">
          <div class="gba-modal clips-modal">
            <div class="modal-header-row">
              <div class="modal-title">🎞️ CORTES DE ANIME — EVOLUÇÕES & ULTIMATES</div>
              <button class="btn btn-glass btn-sm" id="btn-close-clips">✕ Fechar</button>
            </div>
            <p class="modal-desc">
              Carregue clipes curtos do anime (<code>.mp4</code> / <code>.webm</code>) direto aqui para testar na hora,
              ou salve na pasta <code>public/cutins/</code>. Clique em <strong>▶ Evo</strong> ou <strong>▶ Ult</strong> para pré-visualizar!
            </p>
            <div class="clips-scroll">${rowsHtml}</div>
          </div>
        </div>
      `;

      this.modalLayerEl.querySelector('#btn-close-clips')?.addEventListener('click', () => {
        this.clipModalOpen = false;
        this.hudDirty = true;
      });

      this.modalLayerEl.querySelectorAll<HTMLInputElement>('[data-clip-key]').forEach((input) => {
        input.addEventListener('change', () => {
          const file = input.files?.[0];
          const key = input.dataset.clipKey!;
          if (file) {
            registerRuntimeClip(key, file);
            this.showToast({
              text: `🎬 Clipe "${key}" carregado! Pronto para tocar na partida.`,
              tone: 'success',
            });
            this.hudDirty = true;
          } else {
            removeRuntimeClip(key);
          }
        });
      });

      this.modalLayerEl.querySelectorAll<HTMLButtonElement>('[data-test-evo]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const sp = POKEMON_MAP[btn.dataset.testEvo!];
          retroAudio.play('evolve');
          this.cutInPlayer.trigger({
            id: `test_evo_${Date.now()}`,
            kind: 'evolution',
            speciesId: sp.id,
            pokemonName: sp.stages[1].name,
            fromName: sp.stages[0].name,
            dexId: sp.stages[1].dexId,
            fromDexId: sp.stages[0].dexId,
            shiny: sp.stages[1].shiny,
            stars: 2,
            title: 'EVOLUÇÃO 2★!',
            subtitle: `${sp.stages[0].name} ➔ ${sp.stages[1].name}`,
            accentColor: sp.skill.color,
            videoKey: `evo-${sp.id}-2`,
          });
        });
      });

      this.modalLayerEl.querySelectorAll<HTMLButtonElement>('[data-test-ult]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const sp = POKEMON_MAP[btn.dataset.testUlt!];
          retroAudio.play('skill');
          this.cutInPlayer.trigger({
            id: `test_ult_${Date.now()}`,
            kind: 'ultimate',
            speciesId: sp.id,
            pokemonName: sp.stages[2].name,
            dexId: sp.stages[2].dexId,
            shiny: sp.stages[2].shiny,
            stars: 3,
            title: sp.skill.name.toUpperCase(),
            subtitle: `${sp.stages[2].name} (3★) • ${sp.types.join(' / ')}`,
            accentColor: sp.skill.color,
            videoKey: `ult-${sp.id}`,
          });
        });
      });
      return;
    }

    this.modalLayerEl.innerHTML = '';
  }

  private triggerLevelUpPopup(prevLevel: number, newLevel: number): void {
    retroAudio.play('level_up');
    this.trainerCard3d?.triggerReaction('victory');
    this.trainerCardEl.classList.remove('level-up-flash');
    void this.trainerCardEl.offsetWidth;
    this.trainerCardEl.classList.add('level-up-flash');
    window.setTimeout(() => this.trainerCardEl.classList.remove('level-up-flash'), 1200);

    if (this.levelUpTimeoutId !== null) {
      window.clearTimeout(this.levelUpTimeoutId);
      this.levelUpTimeoutId = null;
    }

    const deployed = this.engine.boardUnits.length;
    const openSlots = Math.max(0, newLevel - deployed);
    const slotCallout =
      openSlots > 0
        ? `⚔️ ${deployed}/${newLevel} em campo — coloque +${openSlots} Pokémon no tabuleiro!`
        : `⚔️ Limite aumentado para ${newLevel} Pokémon em campo!`;

    this.levelUpLayerEl.innerHTML = `
      <div class="level-up-card">
        <div class="level-up-rays"></div>
        <span class="lu-spark ls-1">✦</span>
        <span class="lu-spark ls-2">★</span>
        <span class="lu-spark ls-3">✦</span>
        <div class="level-up-badge-col">
          <div class="level-up-arrow">⬆️</div>
          <div class="level-up-num">${newLevel}</div>
        </div>
        <div class="level-up-body">
          <div class="level-up-kicker">LEVEL UP! • NV. ${prevLevel} ➔ NV. ${newLevel}</div>
          <div class="level-up-title">VOCÊ ALCANÇOU O NÍVEL ${newLevel}!</div>
          <div class="level-up-sub">${slotCallout}</div>
        </div>
      </div>
    `;

    this.levelUpTimeoutId = window.setTimeout(() => {
      const card = this.levelUpLayerEl.querySelector('.level-up-card');
      card?.classList.add('leaving');
      this.levelUpTimeoutId = window.setTimeout(() => {
        this.levelUpLayerEl.innerHTML = '';
        this.levelUpTimeoutId = null;
      }, 360);
    }, 3400);
  }

  private enqueuePokeballPopup(ev: PokeballGainEvent): void {
    this.lootPopupQueue.push(ev);
    if (this.lootPopupDrainTimer === null) {
      this.drainPokeballPopupQueue();
    }
  }

  private drainPokeballPopupQueue(): void {
    const ev = this.lootPopupQueue.shift();
    if (!ev) {
      this.lootPopupDrainTimer = null;
      return;
    }

    this.spawnPokeballPopup(ev);

    // Stagger subsequent Pokéballs so each sound & banner lands clearly
    const delay = ev.kind === 'masterball' ? 950 : 460;
    this.lootPopupDrainTimer = window.setTimeout(() => {
      this.drainPokeballPopupQueue();
    }, delay);
  }

  private spawnPokeballPopup(ev: PokeballGainEvent): void {
      const sfxByKind: Record<
      PokeballKind,
      'loot_pokeball' | 'loot_greatball' | 'loot_ultraball' | 'loot_masterball' | 'loot_shiny_charm'
    > = {
      pokeball: 'loot_pokeball',
      greatball: 'loot_greatball',
      ultraball: 'loot_ultraball',
      masterball: 'loot_masterball',
      shiny_charm: 'loot_shiny_charm',
    };
    retroAudio.play(sfxByKind[ev.kind]);

    const rarityLabel =
      ev.kind === 'shiny_charm'
        ? '✦ ULTRARRARO • SHINY ✦'
        : ev.kind === 'masterball'
        ? '★ ITEM LENDÁRIO ★'
        : ev.kind === 'ultraball'
        ? 'ÉPICO • DUPLICADOR'
        : ev.kind === 'greatball'
        ? 'INCOMUM • ESCOLHA'
        : 'COMUM • CAPTURA';

    const banner = document.createElement('div');
    banner.className = `loot-banner kind-${ev.kind} rarity-${ev.rarity}`;
    banner.style.setProperty('--ball-color', ev.color);
    banner.style.setProperty('--ball-accent', ev.accent);

    banner.innerHTML = `
      ${
        ev.kind === 'masterball' || ev.kind === 'shiny_charm'
          ? `
            <div class="loot-master-rays"></div>
            <span class="loot-spark s1">✦</span>
            <span class="loot-spark s2">★</span>
            <span class="loot-spark s3">✦</span>
          `
          : ''
      }
      ${
        ev.kind === 'shiny_charm'
          ? `<div class="loot-shiny-emblem">✨</div>`
          : `
            <div class="loot-ball-emblem ball-${ev.kind}">
              <div class="loot-ball-top">${ev.kind === 'masterball' ? '<span class="master-m">M</span>' : ''}</div>
              <div class="loot-ball-band"><span class="loot-ball-btn"></span></div>
              <div class="loot-ball-bottom"></div>
            </div>
          `
      }
      <div class="loot-banner-body">
        <div class="loot-rarity-row">
          <span class="loot-rarity-tag">${rarityLabel}</span>
          ${ev.source ? `<span class="loot-source">${ev.source}</span>` : ''}
        </div>
        <div class="loot-title">+1 ${ev.name.toUpperCase()}</div>
        <div class="loot-sub">${ev.subtitle}</div>
      </div>
    `;

    this.lootPopupLayerEl.appendChild(banner);
    // Keep max 4 visible banners cleanly stacked
    while (this.lootPopupLayerEl.children.length > 4) {
      this.lootPopupLayerEl.firstElementChild?.remove();
    }

    const stayMs =
      ev.kind === 'shiny_charm' || ev.kind === 'masterball'
        ? 4500
        : ev.kind === 'ultraball'
        ? 3200
        : 2600;
    window.setTimeout(() => {
      banner.classList.add('leaving');
      window.setTimeout(() => banner.remove(), 340);
    }, stayMs);
  }

  private clearStarterRevealTimeouts(): void {
    for (const tid of this.starterRevealTimeouts) {
      window.clearTimeout(tid);
    }
    this.starterRevealTimeouts = [];
  }

  private triggerStarterPickAnimation(option: StarterBallOption): void {
    if (this.starterReveal) return;
    this.clearStarterRevealTimeouts();
    this.starterReveal = { option, phase: 'shaking' };
    retroAudio.play('pokeball');
    this.renderStarterDraft();

    const finishDraft = () => {
      this.clearStarterRevealTimeouts();
      const chosenId = option.speciesId;
      this.starterDraftLayerEl.classList.add('fading-out');
      const doneTid = window.setTimeout(() => {
        this.starterReveal = null;
        this.starterDraftRenderedKey = null;
        this.starterDraftLayerEl.classList.remove('active', 'fading-out');
        this.starterDraftLayerEl.innerHTML = '';
        this.engine.confirmStarterChoice(chosenId);
      }, 240);
      this.starterRevealTimeouts.push(doneTid);
    };

    const t1 = window.setTimeout(() => {
      if (!this.starterReveal) return;
      this.starterReveal = { option, phase: 'opened' };
      retroAudio.play('evolve');
      this.renderStarterDraft(finishDraft);

      const t2 = window.setTimeout(() => {
        finishDraft();
      }, 1350);
      this.starterRevealTimeouts.push(t2);
    }, 520);
    this.starterRevealTimeouts.push(t1);
  }

  private renderStarterDraft(onSkipReveal?: () => void): void {
    const choices = this.engine.pendingStarterChoices;
    if (!choices && !this.starterReveal) {
      if (this.starterDraftRenderedKey !== null) {
        this.starterDraftRenderedKey = null;
        this.starterDraftTimerEl = null;
        this.starterDraftLayerEl.classList.remove('active', 'fading-out');
        this.starterDraftLayerEl.innerHTML = '';
      }
      return;
    }

    if (this.starterReveal) {
      const { option, phase } = this.starterReveal;
      const key = `reveal_${option.id}_${phase}`;
      if (this.starterDraftRenderedKey === key) return;
      this.starterDraftRenderedKey = key;
      this.starterDraftTimerEl = null;
      this.starterDraftLayerEl.classList.add('active');

      const stage = getPokemonStage(option.speciesId, 1);
      const role = getPokemonRole(option.speciesId);
      const animUrl = getArenaAnimatedUrl(stage.dexId, false);
      const fallbackUrl = getGbaSpriteUrl(stage.dexId, false);

      if (phase === 'shaking') {
        this.starterDraftLayerEl.innerHTML = `
          <div class="starter-stage reveal-shaking" style="--ball-accent:#facc15">
            <div class="starter-kicker">ABRINDO POKÉBOLA...</div>
            <div class="starter-reveal-arena">
              <div class="starter-charge-ring"></div>
              <div class="starter-ball-3d large shaking">
                <div class="sb-top"></div>
                <div class="sb-band"><span class="sb-btn"></span></div>
                <div class="sb-bottom"></div>
              </div>
            </div>
            <div class="starter-card-mystery">QUEM SERÁ O SEU INICIAL?</div>
          </div>
        `;
      } else {
        this.starterDraftLayerEl.innerHTML = `
          <div class="starter-stage reveal-opened" style="--ball-accent:${option.color}" id="starter-reveal-skip">
            <div class="starter-burst-flash"></div>
            <div class="starter-kicker">★ SEU PRIMEIRO POKÉMON ★</div>
            <div class="starter-reveal-arena">
              <div class="starter-mon-halo"></div>
              <img
                class="starter-reveal-mon ${getVisualStyle() === 'gba' ? 'pixel-sprite' : ''}"
                src="${animUrl}"
                onerror="this.onerror=null;this.src='${fallbackUrl}';"
                alt="${stage.name}"
              />
            </div>
            <div class="starter-reveal-name">${stage.name.toUpperCase()}!</div>
            <div class="starter-type-row">
              <span class="starter-role-chip">${ROLE_ICON[role]} ${role}</span>
              ${option.types
                .map(
                  (t) =>
                    `<span class="starter-type-chip" style="background:${TYPE_COLORS[t]}">${SYNERGY_MAP[t]?.icon ?? '✦'} ${t}</span>`
                )
                .join('')}
            </div>
            <div class="starter-reveal-hint">Entrando na Arena de Kanto... (clique para ir agora)</div>
          </div>
        `;
        if (onSkipReveal) {
          this.starterDraftLayerEl
            .querySelector('#starter-reveal-skip')
            ?.addEventListener('click', () => onSkipReveal(), { once: true });
        }
      }
      return;
    }

    // Phase 1: 3 Ceremonial Pokéballs Selection (disjoint types & Pokémon!)
    const key = `pick_${choices!.map((c) => c.id).join('_')}`;
    if (this.starterDraftRenderedKey === key) return;
    this.starterDraftRenderedKey = key;
    this.starterDraftLayerEl.classList.add('active');

    const secs = Math.max(0, Math.ceil(this.engine.starterPickTimer));
    const ballLabels = ['POKÉBOLA I', 'POKÉBOLA II', 'POKÉBOLA III'];
    this.starterDraftLayerEl.innerHTML = `
      <div class="starter-stage">
        <div class="starter-header">
          <div class="starter-kicker">INÍCIO DA PARTIDA • LIGA DE KANTO</div>
          <h2 class="starter-heading">ESCOLHA SUA POKÉBOLA INICIAL</h2>
          <p class="starter-desc">
            Três Pokébolas misteriosas aguardam você. Escolha uma e descubra qual será o seu primeiro Pokémon da partida!
          </p>
          <div class="starter-timer-pill ${secs <= 3 ? 'urgent' : ''}">
            ⏱️ <b id="starter-timer-val">${secs}s</b>
          </div>
        </div>

        <div class="starter-balls-row">
          ${choices!
            .map(
              (opt, idx) => `
              <button
                class="starter-ball-card"
                data-starter-id="${opt.speciesId}"
                style="--ball-accent:#facc15; --enter-delay:${idx * 90}ms"
              >
                <div class="starter-pedestal-glow"></div>
                <div class="starter-ball-wrap">
                  <div class="starter-ball-3d">
                    <div class="sb-top"></div>
                    <div class="sb-band"><span class="sb-btn"></span></div>
                    <div class="sb-bottom"></div>
                  </div>
                </div>
                <div class="starter-card-mystery">${ballLabels[idx] ?? `POKÉBOLA ${idx + 1}`}</div>
                <div class="starter-mystery-sub">??? • MISTÉRIO</div>
                <div class="starter-pick-cta">ESCOLHER</div>
              </button>
            `
            )
            .join('')}
        </div>
      </div>
    `;

    this.starterDraftTimerEl = this.starterDraftLayerEl.querySelector('#starter-timer-val');
    this.starterDraftLayerEl.querySelectorAll<HTMLButtonElement>('[data-starter-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = choices!.find((c) => c.speciesId === btn.dataset.starterId);
        if (chosen) this.triggerStarterPickAnimation(chosen);
      });
    });
  }

  destroy(): void {
    cancelAnimationFrame(this.rafId);
    this.clearStarterRevealTimeouts();
    if (this.lootPopupDrainTimer !== null) {
      window.clearTimeout(this.lootPopupDrainTimer);
      this.lootPopupDrainTimer = null;
    }
    if (this.levelUpTimeoutId !== null) {
      window.clearTimeout(this.levelUpTimeoutId);
      this.levelUpTimeoutId = null;
    }
    window.removeEventListener('resize', this.resizeHandler);
    window.removeEventListener('keydown', this.keydownHandler);
    window.removeEventListener('pointermove', this.pointerMoveHandler);
    window.removeEventListener('contextmenu', this.contextMenuHandler);
    document.body.classList.remove('holding-unit');
    this.trainerCard3d?.dispose();
    this.trainerCard3d = null;
    this.boardCanvas.dispose();
  }
}
