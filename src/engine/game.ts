import {
  GYM_BADGE_MAP,
  GymBadgeEventDef,
  rollStageBadgeChoices,
} from '../data/events';
import {
  getPokemonRole,
  getPokemonStage,
  getPokemonTypes,
  POKEMON_MAP,
  SHOP_POOL_SPECIES,
} from '../data/pokemon';
import { rollRandomWeather, WeatherDef } from '../data/weather';
import { POKEBALL_DEFS } from '../data/items';
import { TYPE_COLORS } from '../data/synergies';
import {
  ActiveSynergy,
  CombatState,
  CostTier,
  CutInEvent,
  ItemInventoryEntry,
  MatchPhase,
  PokeballGainEvent,
  PokeballInventoryItem,
  PokeballKind,
  PokeType,
  ShopSlot,
  StarLevel,
  TrainerProfile,
  UnitInstance,
} from '../data/types';
import {
  advanceBotsAfterRound,
  createInitialTrainers,
  generateBotBoard,
  getPveEncounter,
  isPveRound,
  PveEncounter,
  rollPvePokeballDrops,
} from './bots';
import { createCombatState, SfxKind, stepCombat } from './combat';
import { BOARD_COLS, BOARD_ROWS, PLAYER_START_ROW } from './hex';
import { computeActiveSynergies } from './synergies';

export const BENCH_SIZE = 9;
export const MAX_LEVEL = 10;

// Shared TFT-style champion bag copies per species across ALL 8 players.
// Every rarity — including Cost 5 Legendaries (10 copies) — can naturally reach 3★ (9 copies)!
export const POOL_COPIES_BY_COST: Record<CostTier, number> = {
  1: 26,
  2: 22,
  3: 18,
  4: 12,
  5: 10,
};

// XP needed to go from level L to L+1 (calibrated for Slow Roll Lv 5-7 vs High-Eco Fast 8/9/10!)
export const XP_TO_NEXT: Record<number, number> = {
  1: 2,
  2: 2,
  3: 6,
  4: 10,
  5: 20,
  6: 32,
  7: 48,
  8: 68,
  9: 84,
  10: 0,
};

// Shop odds [cost1, cost2, cost3, cost4, cost5] by player level (1..10)
export const SHOP_ODDS: Record<number, [number, number, number, number, number]> = {
  1: [100, 0, 0, 0, 0],
  2: [100, 0, 0, 0, 0],
  3: [75, 25, 0, 0, 0],
  4: [55, 30, 15, 0, 0],
  5: [45, 33, 20, 2, 0], // Janela Slow Roll Custo 1
  6: [30, 40, 25, 5, 0], // Janela Slow Roll Custo 2
  7: [19, 30, 35, 14, 2], // Janela Slow Roll Custo 3
  8: [15, 22, 28, 28, 7], // Fast-8 padrão (7-8 Pokémon)
  9: [10, 16, 24, 34, 16], // Eco avançado (9 Pokémon)
  10: [5, 10, 20, 37, 28], // Eco máximo (10 Pokémon + 28% Lendários!)
};

export interface PendingGreatBallChoice {
  ballId: string;
  options: string[]; // 3 speciesIds
}

export interface StarterBallOption {
  id: string;
  speciesId: string;
  primaryType: PokeType;
  types: PokeType[];
  color: string;
}

export interface ToastMessage {
  text: string;
  tone: 'info' | 'success' | 'warning' | 'legendary';
}

export interface RoundSummary {
  won: boolean;
  isPve: boolean;
  opponentName: string;
  damageTaken: number;
  goldEarned: number;
  lootText: string[];
}

export class GameEngine {
  readonly isMultiplayer = false; // Botão "Lutar" antecipado existe apenas no Singleplayer
  stage = 1;
  subRound = 1; // Stage 1: 1..3 (PvE); Stage 2+: 1..5 (5 is PvE)
  phase: MatchPhase = 'prep';
  prepTimer = 30; // Mandatory timer: 30s PvE, 15s PvP
  prepMaxDuration = 30;

  trainers: TrainerProfile[] = [];
  botBoards = new Map<string, UnitInstance[]>();
  xp = 0;
  units: UnitInstance[] = [];
  shop: ShopSlot[] = [];
  shopLocked = false;
  unitPool = new Map<string, number>(); // TFT shared bag of available copies

  pokeballs: PokeballInventoryItem[] = [];
  readonly maxShinyCharmsPerMatch = 2;
  shinyCharmsGranted = 0;
  itemBag: ItemInventoryEntry[] = [];
  pendingGreatBall: PendingGreatBallChoice | null = null;
  pendingStarterChoices: StarterBallOption[] | null = null;
  starterPickTimer = 10;

  // Match Weather & Timeline Stage Events (Insígnias de Kanto)
  weather: WeatherDef = rollRandomWeather();
  ownedBadges: string[] = [];
  pendingBadgeChoices: GymBadgeEventDef[] | null = null;

  combat: CombatState | null = null;
  currentPve: PveEncounter | null = null;
  currentOpponentBotId: string | null = null;
  lastRoundSummary: RoundSummary | null = null;
  roundEndTimer = 0;

  private uidSeq = 1;
  private listeners = new Set<() => void>();
  private cutInListener?: (ev: CutInEvent) => void;
  private sfxListener?: (sfx: SfxKind) => void;
  private toastListener?: (toast: ToastMessage) => void;
  private pokeballGainListener?: (ev: PokeballGainEvent) => void;
  private pendingPokeballEvents: PokeballGainEvent[] = [];
  private pokemonSeenListener?: (speciesId: string, isShiny: boolean) => void;
  private matchEndListener?: (won: boolean, roundLabel: string) => void;
  private playerDisplayName = 'Você (Red)';

  constructor(playerDisplayName?: string) {
    if (playerDisplayName) {
      this.playerDisplayName = playerDisplayName;
    }
    this.startNewMatch();
  }

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  setCallbacks(cbs: {
    onCutIn?: (ev: CutInEvent) => void;
    onSfx?: (sfx: SfxKind) => void;
    onToast?: (toast: ToastMessage) => void;
    onPokeballGained?: (ev: PokeballGainEvent) => void;
    onPokemonSeen?: (speciesId: string, isShiny: boolean) => void;
    onMatchEnd?: (won: boolean, roundLabel: string) => void;
  }): void {
    this.cutInListener = cbs.onCutIn;
    this.sfxListener = cbs.onSfx;
    this.toastListener = cbs.onToast;
    this.pokeballGainListener = cbs.onPokeballGained;
    this.pokemonSeenListener = cbs.onPokemonSeen;
    this.matchEndListener = cbs.onMatchEnd;

    // Flush any initial Pokéball grants queued during startNewMatch()
    if (this.pokeballGainListener && this.pendingPokeballEvents.length > 0) {
      const queued = [...this.pendingPokeballEvents];
      this.pendingPokeballEvents = [];
      for (const ev of queued) {
        this.pokeballGainListener(ev);
      }
    }

    // Immediately report any Pokémon already on the board (e.g. starter)
    for (const u of this.boardUnits) {
      const stage = getPokemonStage(u.speciesId, u.stars);
      this.pokemonSeenListener?.(u.speciesId, Boolean(stage.shiny));
    }
  }

  private emit(): void {
    for (const fn of this.listeners) fn();
  }

  private toast(text: string, tone: ToastMessage['tone'] = 'info'): void {
    this.toastListener?.({ text, tone });
  }

  private sfx(kind: SfxKind): void {
    this.sfxListener?.(kind);
  }

  private nextUid(prefix: string): string {
    return `${prefix}_${this.uidSeq++}`;
  }

  get player(): TrainerProfile {
    return this.trainers[0];
  }

  get roundLabel(): string {
    return `${this.stage}-${this.subRound}`;
  }

  get boardUnits(): UnitInstance[] {
    return this.units.filter((u) => u.location === 'board');
  }

  get benchUnits(): UnitInstance[] {
    return this.units.filter((u) => u.location === 'bench');
  }

  get activeSynergies(): ActiveSynergy[] {
    return computeActiveSynergies(this.boardUnits);
  }

  get nextRoundIsPve(): boolean {
    return isPveRound(this.stage, this.subRound);
  }

  get nextOpponentPreview(): { title: string; subtitle: string; isPve: boolean } {
    if (this.nextRoundIsPve) {
      const pve = getPveEncounter(this.stage, this.subRound);
      return { title: pve.title, subtitle: pve.subtitle, isPve: true };
    }
    const bot = this.pickNextBotOpponent();
    return {
      title: `Duelo vs ${bot ? bot.name : 'Treinador'}`,
      subtitle: bot ? `${bot.title} • Nível ${bot.level}` : 'Batalha da Liga',
      isPve: false,
    };
  }

  private grantPokeball(kind: PokeballKind, source?: string): boolean {
    // Hard per-match cap: max 2 Shiny Charms per player per match!
    if (kind === 'shiny_charm') {
      if (this.shinyCharmsGranted >= this.maxShinyCharmsPerMatch) {
        return false;
      }
      this.shinyCharmsGranted += 1;
    }

    const id = this.nextUid('pb');
    this.pokeballs.push({ id, kind });

    const def = POKEBALL_DEFS[kind];
    const rarity: PokeballGainEvent['rarity'] =
      kind === 'masterball' || kind === 'shiny_charm'
        ? 'legendary'
        : kind === 'ultraball'
        ? 'epic'
        : kind === 'greatball'
        ? 'uncommon'
        : 'common';
    const subtitle =
      kind === 'shiny_charm'
        ? `Torna qualquer Pokémon SHINY! (${this.shinyCharmsGranted}/${this.maxShinyCharmsPerMatch} na partida)`
        : kind === 'masterball'
        ? 'Clona qualquer Pokémon mantendo as estrelas (até Lendários!)'
        : kind === 'ultraball'
        ? 'Cria 1 cópia 1★ de um Pokémon aliado (Custo 1–4)'
        : kind === 'greatball'
        ? 'Escolha 1 entre 3 Pokémon (Custo 2–3)'
        : 'Captura 1 Pokémon aleatório (Custo 1–2)';

    const ev: PokeballGainEvent = {
      id,
      kind,
      name: def.name,
      subtitle,
      rarity,
      color: def.color,
      accent: def.accent,
      source,
    };

    if (this.pokeballGainListener) {
      this.pokeballGainListener(ev);
    } else {
      this.pendingPokeballEvents.push(ev);
    }
    return true;
  }

  private rollStarterChoices(): StarterBallOption[] {
    const commons = SHOP_POOL_SPECIES.filter((s) => s.cost === 1);
    const shuffled = [...commons].sort(() => Math.random() - 0.5);
    const picked: StarterBallOption[] = [];
    const usedTypes = new Set<PokeType>();
    const usedSpecies = new Set<string>();

    for (const sp of shuffled) {
      if (picked.length >= 3) break;
      if (usedSpecies.has(sp.id)) continue;
      const stageTypes = getPokemonTypes(sp.id, 1);
      // Guarantee NO duplicate Pokémon AND NO shared types between the 3 Pokéballs!
      if (stageTypes.some((t) => usedTypes.has(t))) continue;

      usedSpecies.add(sp.id);
      for (const t of stageTypes) usedTypes.add(t);
      const primaryType = stageTypes[0];
      picked.push({
        id: this.nextUid('sb'),
        speciesId: sp.id,
        primaryType,
        types: [...stageTypes],
        color: TYPE_COLORS[primaryType] ?? '#ef4444',
      });
    }

    return picked;
  }

  confirmStarterChoice(speciesId: string): boolean {
    if (!this.pendingStarterChoices) return false;
    const chosen = this.pendingStarterChoices.find((o) => o.speciesId === speciesId);
    if (!chosen) return false;

    this.pendingStarterChoices = null;
    this.starterPickTimer = 0;

    this.takeFromPool(chosen.speciesId, 1);
    const starterRole = getPokemonRole(chosen.speciesId);
    const startRow =
      starterRole === 'Tanque' || starterRole === 'Lutador'
        ? PLAYER_START_ROW
        : PLAYER_START_ROW + 2;

    this.units.push({
      uid: this.nextUid('u'),
      speciesId: chosen.speciesId,
      stars: 1,
      items: [],
      location: 'board',
      row: startRow,
      col: 3,
      benchIndex: -1,
    });
    this.takeFromPool(chosen.speciesId, 1);

    const stage = getPokemonStage(chosen.speciesId, 1);
    this.pokemonSeenListener?.(chosen.speciesId, Boolean(stage.shiny));

    // Clean Initial Kit (just 1 Poké Bola — main drops come from PvE rounds!)
    this.grantPokeball('pokeball', 'Kit Inicial');
    const openerBonusGold = Math.random() < 0.4 ? 2 : 0;
    if (openerBonusGold > 0) this.player.gold += openerBonusGold;
    const openerMsg =
      openerBonusGold > 0 ? '1 Poké Bola + 2g bônus' : '1 Poké Bola inicial';

    this.toast(
      `Clima da Arena: ${this.weather.icon} ${this.weather.name} (${this.weather.favoredTypes.join('/')} ${this.weather.bonusSummary})!`,
      'info'
    );
    this.toast(`Inicial escolhido: ${stage.name} + ${openerMsg}!`, 'success');
    this.emit();
    return true;
  }

  private copiesForStars(stars: StarLevel): number {
    return stars === 1 ? 1 : stars === 2 ? 3 : 9;
  }

  private releaseBotBoardToPool(trainerId: string): void {
    const prev = this.botBoards.get(trainerId);
    if (!prev) return;
    for (const u of prev) {
      this.returnToPool(u.speciesId, this.copiesForStars(u.stars));
    }
    this.botBoards.delete(trainerId);
  }

  private refreshBotBoards(): void {
    // 1. Return all existing bot copies back to the shared match pool first
    //    (eliminated bots stay removed, freeing their Pokémon back into the shop!)
    for (const tid of [...this.botBoards.keys()]) {
      this.releaseBotBoardToPool(tid);
    }

    // 2. Each alive bot draws strictly from remaining shared pool copies!
    for (const t of this.trainers) {
      if (t.isPlayer || t.eliminated) continue;
      const board = generateBotBoard(t, this.stage, this.subRound, this.unitPool);
      for (const u of board) {
        this.takeFromPool(u.speciesId, this.copiesForStars(u.stars));
      }
      this.botBoards.set(t.id, board);
    }
  }

  getRemainingPoolCount(speciesId: string): number {
    return this.unitPool.get(speciesId) ?? 0;
  }

  getMaxPoolCount(speciesId: string): number {
    const sp = POKEMON_MAP[speciesId];
    return sp ? POOL_COPIES_BY_COST[sp.cost] : 0;
  }

  getBotBoard(trainerId: string): UnitInstance[] {
    return this.botBoards.get(trainerId) ?? [];
  }

  /**
   * Returns a rival's board mirrored onto rows 4..7 (frontline 4..5, backline 6..7)
   * so visiting their arena feels just like scouting another player's board in TFT!
   */
  getBotBoardForScouting(trainerId: string): UnitInstance[] {
    const raw = this.botBoards.get(trainerId) ?? [];
    return raw.map((u) => ({
      ...u,
      row: Math.max(PLAYER_START_ROW, Math.min(BOARD_ROWS - 1, BOARD_ROWS - 1 - u.row)),
    }));
  }

  getBotSynergies(trainerId: string): ActiveSynergy[] {
    return computeActiveSynergies(this.getBotBoard(trainerId));
  }

  startNewMatch(): void {
    this.stage = 1;
    this.subRound = 1;
    this.phase = 'prep';
    this.prepMaxDuration = 30;
    this.prepTimer = 30; // 1-1 is PvE -> 30 seconds mandatory prep!
    this.trainers = createInitialTrainers();
    this.trainers[0].name = this.playerDisplayName;
    this.xp = 0;
    this.units = [];
    this.pokeballs = [];
    this.shinyCharmsGranted = 0;
    this.pendingPokeballEvents = [];
    this.itemBag = [];
    this.pendingGreatBall = null;
    this.weather = rollRandomWeather();
    this.ownedBadges = [];
    this.pendingBadgeChoices = null;
    this.combat = null;
    this.currentPve = null;
    this.currentOpponentBotId = null;
    this.lastRoundSummary = null;
    this.shopLocked = false;

    // Initialize shared TFT bag pool (clear old botBoards first so startNewMatch starts clean!)
    this.botBoards.clear();
    this.unitPool.clear();
    for (const sp of SHOP_POOL_SPECIES) {
      this.unitPool.set(sp.id, POOL_COPIES_BY_COST[sp.cost]);
    }

    // Ceremonial 3-Pokéball Starter Selection (disjoint Pokémon & disjoint Types!)
    this.pendingStarterChoices = this.rollStarterChoices();
    this.starterPickTimer = 10;
    this.refreshBotBoards();

    this.rollShop(true);
    this.emit();
  }

  confirmStageBadgePick(badgeId: string): boolean {
    if (!this.pendingBadgeChoices) return false;
    const chosen = this.pendingBadgeChoices.find((b) => b.id === badgeId);
    if (!chosen) return false;

    this.pendingBadgeChoices = null;
    if (!chosen.shiftWeather) {
      this.ownedBadges.push(chosen.id);
    }

    if (chosen.instantGold) {
      this.player.gold += chosen.instantGold;
    }
    if (chosen.instantPokeball) {
      this.grantPokeball(chosen.instantPokeball, chosen.name);
    }
    if (chosen.shiftWeather) {
      this.weather = rollRandomWeather(this.weather.id);
      this.toast(
        `${this.weather.icon} Novo Clima: ${this.weather.name} (${this.weather.favoredTypes.join('/')} ${this.weather.bonusSummary}) +5g!`,
        'legendary'
      );
    } else {
      this.toast(`🏅 ${chosen.name} ativada: ${chosen.description}`, 'legendary');
    }

    this.sfx('victory');
    this.emit();
    return true;
  }

  private takeFromPool(speciesId: string, count = 1): void {
    const cur = this.unitPool.get(speciesId) ?? 0;
    this.unitPool.set(speciesId, Math.max(0, cur - count));
  }

  private returnToPool(speciesId: string, count = 1): void {
    const sp = POKEMON_MAP[speciesId];
    if (!sp || sp.isWildOnly) return;
    const max = POOL_COPIES_BY_COST[sp.cost];
    const cur = this.unitPool.get(speciesId) ?? 0;
    this.unitPool.set(speciesId, Math.min(max, cur + count));
  }

  // =========================================================
  // SHOP & ECONOMY
  // =========================================================

  private pickSpeciesByOdds(): string {
    const odds = SHOP_ODDS[this.player.level] ?? SHOP_ODDS[MAX_LEVEL];
    const roll = Math.random() * 100;
    let acc = 0;
    let chosenCost: CostTier = 1;
    for (let i = 0; i < 5; i++) {
      acc += odds[i];
      if (roll <= acc) {
        chosenCost = (i + 1) as CostTier;
        break;
      }
    }

    // Strict weighted draw from remaining copies in the shared 8-player bag pool!
    // If all species of chosenCost are depleted, fall back to the nearest non-empty cost tier.
    let candidates = SHOP_POOL_SPECIES.filter(
      (s) => s.cost === chosenCost && (this.unitPool.get(s.id) ?? 0) > 0
    );
    if (candidates.length === 0) {
      const tiersByDistance: CostTier[] = ([1, 2, 3, 4, 5] as CostTier[]).sort(
        (a, b) => Math.abs(a - chosenCost) - Math.abs(b - chosenCost)
      );
      for (const tier of tiersByDistance) {
        const alt = SHOP_POOL_SPECIES.filter(
          (s) => s.cost === tier && (this.unitPool.get(s.id) ?? 0) > 0
        );
        if (alt.length > 0) {
          candidates = alt;
          break;
        }
      }
    }
    const pool =
      candidates.length > 0
        ? candidates
        : SHOP_POOL_SPECIES.filter((s) => s.cost === chosenCost);

    const totalWeight = pool.reduce((sum, s) => sum + Math.max(1, this.unitPool.get(s.id) ?? 0), 0);
    let pickRoll = Math.random() * totalWeight;
    for (const s of pool) {
      pickRoll -= Math.max(1, this.unitPool.get(s.id) ?? 0);
      if (pickRoll <= 0) {
        return s.id;
      }
    }
    return pool[0].id;
  }

  rollShop(free = false): boolean {
    if (this.phase === 'victory' || this.phase === 'defeat') return false;
    if (!free) {
      if (this.player.gold < 2) {
        this.toast('Ouro insuficiente para atualizar a loja (custa 2g).', 'warning');
        return false;
      }
      this.player.gold -= 2;
      this.sfx('reroll');
    }
    this.shop = Array.from({ length: 5 }, () => ({
      speciesId: this.pickSpeciesByOdds(),
      purchased: false,
    }));
    this.shopLocked = false;
    this.emit();
    return true;
  }

  toggleShopLock(): void {
    this.shopLocked = !this.shopLocked;
    this.sfx('click');
    this.emit();
  }

  buyXp(): boolean {
    if (this.player.level >= MAX_LEVEL) {
      this.toast(`Você já atingiu o Nível Máximo (${MAX_LEVEL})!`, 'info');
      return false;
    }
    if (this.player.gold < 4) {
      this.toast('Você precisa de 4 de ouro para comprar XP.', 'warning');
      return false;
    }
    this.player.gold -= 4;
    this.gainXp(4);
    this.sfx('buy');
    this.emit();
    return true;
  }

  private gainXp(amount: number): void {
    if (this.player.level >= MAX_LEVEL) return;
    this.xp += amount;
    while (this.player.level < MAX_LEVEL && this.xp >= XP_TO_NEXT[this.player.level]) {
      this.xp -= XP_TO_NEXT[this.player.level];
      this.player.level += 1;
      this.toast(
        `Subiu para Nível ${this.player.level}! Agora você pode colocar ${this.player.level} Pokémon em campo.`,
        'success'
      );
    }
    if (this.player.level >= MAX_LEVEL) this.xp = 0;
  }

  private findFreeBenchSlot(): number {
    const used = new Set(this.benchUnits.map((u) => u.benchIndex));
    for (let i = 0; i < BENCH_SIZE; i++) {
      if (!used.has(i)) return i;
    }
    return -1;
  }

  private wouldCompleteEvolution(speciesId: string, stars: StarLevel = 1): boolean {
    if (stars >= 3) return false;
    const eligible = this.units.filter(
      (u) =>
        u.speciesId === speciesId &&
        u.stars === stars &&
        !(this.phase === 'combat' && u.location === 'board')
    );
    return eligible.length >= 2;
  }

  buyShopSlot(slotIndex: number): boolean {
    const slot = this.shop[slotIndex];
    if (!slot || slot.purchased) return false;

    const sp = POKEMON_MAP[slot.speciesId];
    if (this.player.gold < sp.cost) {
      this.toast(`Ouro insuficiente! ${sp.stages[0].name} custa ${sp.cost}g.`, 'warning');
      return false;
    }

    const freeBench = this.findFreeBenchSlot();
    const canAutoEvolve = this.wouldCompleteEvolution(sp.id);

    if (freeBench === -1 && !canAutoEvolve) {
      this.toast('Banco cheio! Venda um Pokémon ou coloque alguém no tabuleiro.', 'warning');
      return false;
    }

    this.player.gold -= sp.cost;
    slot.purchased = true;
    this.takeFromPool(sp.id, 1);
    this.addUnitToBench(sp.id, freeBench);
    this.sfx('buy');
    this.checkEvolutions();
    this.emit();
    return true;
  }

  private addUnitToBench(
    speciesId: string,
    benchSlot: number,
    stars: StarLevel = 1,
    isShiny = false
  ): UnitInstance {
    const unit: UnitInstance = {
      uid: this.nextUid('u'),
      speciesId,
      stars,
      isShiny: isShiny || undefined,
      items: [],
      location: 'bench',
      row: -1,
      col: -1,
      benchIndex: benchSlot,
    };
    this.units.push(unit);
    return unit;
  }

  getSellValue(unit: UnitInstance): number {
    const sp = POKEMON_MAP[unit.speciesId];
    if (unit.stars === 1) return sp.cost;
    if (unit.stars === 2) return Math.max(2, sp.cost * 3 - (sp.cost > 1 ? 1 : 0));
    return sp.cost * 9 - 2;
  }

  sellUnit(uid: string): boolean {
    const idx = this.units.findIndex((u) => u.uid === uid);
    if (idx === -1) return false;
    const unit = this.units[idx];

    if (this.phase === 'combat' && unit.location === 'board') {
      this.toast('Não é possível vender Pokémon que estão lutando em campo!', 'warning');
      return false;
    }

    const value = this.getSellValue(unit);
    this.player.gold += value;

    // Return copies back into shared TFT pool
    const copies = unit.stars === 1 ? 1 : unit.stars === 2 ? 3 : 9;
    this.returnToPool(unit.speciesId, copies);

    // Return equipped items to bag
    for (const itemId of unit.items) {
      this.itemBag.push({ id: this.nextUid('it'), itemId });
    }

    this.units.splice(idx, 1);
    this.sfx('sell');
    this.toast(`Vendeu ${getPokemonStage(unit.speciesId, unit.stars).name} por +${value}g.`, 'info');
    this.emit();
    return true;
  }

  // =========================================================
  // EVOLUTION (3x 1★ -> 2★, 3x 2★ -> 3★)
  // =========================================================

  checkEvolutions(): void {
    // Only merge board units freely during prep; during combat, only merge bench units
    let merged = true;
    while (merged) {
      merged = false;
      const groups = new Map<string, UnitInstance[]>();
      for (const u of this.units) {
        if (u.stars >= 3) continue;
        if (this.phase === 'combat' && u.location === 'board') continue;
        const key = `${u.speciesId}::${u.stars}`;
        const list = groups.get(key) ?? [];
        list.push(u);
        groups.set(key, list);
      }

      for (const [, list] of groups) {
        if (list.length < 3) continue;

        // Prioritize keeping a unit that is already on the board
        list.sort((a, b) => (a.location === 'board' ? 0 : 1) - (b.location === 'board' ? 0 : 1));
        const [keeper, sac1, sac2] = list;

        const oldStage = getPokemonStage(keeper.speciesId, keeper.stars);
        const newStars = (keeper.stars + 1) as StarLevel;
        const newStage = getPokemonStage(keeper.speciesId, newStars);

        // Combine items up to 3; overflow goes back to bag
        const allItems = [...keeper.items, ...sac1.items, ...sac2.items];
        keeper.items = allItems.slice(0, 3);
        for (const extra of allItems.slice(3)) {
          this.itemBag.push({ id: this.nextUid('it'), itemId: extra });
        }

        keeper.stars = newStars;
        // Preserve Shiny status across evolutions if ANY merged copy was Shiny!
        if (keeper.isShiny || sac1.isShiny || sac2.isShiny) {
          keeper.isShiny = true;
        }
        this.units = this.units.filter((u) => u.uid !== sac1.uid && u.uid !== sac2.uid);

        // If keeper had a temporary benchIndex -1 (overflow auto-evolve), assign a valid slot
        if (keeper.location === 'bench' && keeper.benchIndex < 0) {
          keeper.benchIndex = Math.max(0, this.findFreeBenchSlot());
        }

        const sp = POKEMON_MAP[keeper.speciesId];
        const prevTypes = getPokemonTypes(keeper.speciesId, (newStars - 1) as StarLevel);
        const currTypes = getPokemonTypes(keeper.speciesId, newStars);
        const gainedTypes = currTypes.filter((t) => !prevTypes.includes(t));
        const typeUnlockMsg =
          gainedTypes.length > 0 ? ` (+tipo ${gainedTypes.join('/')}!)` : '';
        const isShinyNow = Boolean(keeper.isShiny || newStage.shiny);

        this.sfx('evolve');
        if (keeper.location === 'board') {
          this.pokemonSeenListener?.(keeper.speciesId, isShinyNow);
        }
        this.toast(
          `✨ EVOLUÇÃO! ${oldStage.name} evoluiu para ${newStage.name}${isShinyNow && !newStage.shiny ? ' ★' : ''} (${newStars}★)${typeUnlockMsg}`,
          newStars === 3 || isShinyNow ? 'legendary' : 'success'
        );

        this.cutInListener?.({
          id: this.nextUid('evo'),
          kind: 'evolution',
          speciesId: keeper.speciesId,
          pokemonName: newStage.name,
          fromName: oldStage.name,
          dexId: newStage.dexId,
          fromDexId: oldStage.dexId,
          shiny: isShinyNow,
          stars: newStars,
          title: `EVOLUÇÃO ${newStars}★!`,
          subtitle: `${oldStage.name} ➔ ${newStage.name}`,
          accentColor: sp.skill.color,
          videoKey: `evo-${keeper.speciesId}-${newStars}`,
        });

        merged = true;
        break;
      }
    }
  }

  // =========================================================
  // BOARD & BENCH POSITIONING
  // =========================================================

  moveUnitToBoard(uid: string, row: number, col: number): boolean {
    if (this.phase !== 'prep') {
      this.toast('Aguarde o fim do combate para reposicionar o tabuleiro.', 'warning');
      return false;
    }
    if (row < PLAYER_START_ROW || row >= BOARD_ROWS || col < 0 || col >= BOARD_COLS) {
      return false;
    }
    const unit = this.units.find((u) => u.uid === uid);
    if (!unit) return false;

    const occupant = this.units.find(
      (u) => u.location === 'board' && u.row === row && u.col === col && u.uid !== uid
    );

    if (occupant) {
      // Swap positions
      if (unit.location === 'board') {
        const oldRow = unit.row;
        const oldCol = unit.col;
        unit.row = row;
        unit.col = col;
        occupant.row = oldRow;
        occupant.col = oldCol;
      } else {
        const oldBench = unit.benchIndex;
        unit.location = 'board';
        unit.row = row;
        unit.col = col;
        unit.benchIndex = -1;

        occupant.location = 'bench';
        occupant.row = -1;
        occupant.col = -1;
        occupant.benchIndex = oldBench;
        const stage = getPokemonStage(unit.speciesId, unit.stars);
        this.pokemonSeenListener?.(unit.speciesId, Boolean(unit.isShiny || stage.shiny));
      }
      this.sfx('click');
      this.emit();
      return true;
    }

    // Moving from bench to empty board tile -> check level cap
    if (unit.location === 'bench' && this.boardUnits.length >= this.player.level) {
      this.toast(
        `Limite de ${this.player.level} Pokémon em campo atingido! Compre XP ou troque com um aliado no tabuleiro.`,
        'warning'
      );
      return false;
    }

    unit.location = 'board';
    unit.row = row;
    unit.col = col;
    unit.benchIndex = -1;
    const stage = getPokemonStage(unit.speciesId, unit.stars);
    this.pokemonSeenListener?.(unit.speciesId, Boolean(unit.isShiny || stage.shiny));
    this.sfx('click');
    this.emit();
    return true;
  }

  moveUnitToBench(uid: string, targetBenchIndex?: number): boolean {
    const unit = this.units.find((u) => u.uid === uid);
    if (!unit) return false;
    if (this.phase === 'combat' && unit.location === 'board') {
      this.toast('Não é possível retirar Pokémon em combate.', 'warning');
      return false;
    }

    const slot = targetBenchIndex !== undefined ? targetBenchIndex : this.findFreeBenchSlot();
    if (slot < 0 || slot >= BENCH_SIZE) {
      this.toast('Banco cheio!', 'warning');
      return false;
    }

    const occupant = this.units.find(
      (u) => u.location === 'bench' && u.benchIndex === slot && u.uid !== uid
    );

    if (occupant) {
      if (unit.location === 'bench') {
        const oldIdx = unit.benchIndex;
        unit.benchIndex = slot;
        occupant.benchIndex = oldIdx;
      } else {
        const oldRow = unit.row;
        const oldCol = unit.col;
        unit.location = 'bench';
        unit.row = -1;
        unit.col = -1;
        unit.benchIndex = slot;

        occupant.location = 'board';
        occupant.row = oldRow;
        occupant.col = oldCol;
        occupant.benchIndex = -1;
        const stage = getPokemonStage(occupant.speciesId, occupant.stars);
        this.pokemonSeenListener?.(occupant.speciesId, Boolean(occupant.isShiny || stage.shiny));
      }
    } else {
      unit.location = 'bench';
      unit.row = -1;
      unit.col = -1;
      unit.benchIndex = slot;
    }

    this.sfx('click');
    this.emit();
    return true;
  }

  // =========================================================
  // POKÉBOLAS & HELD ITEMS
  // =========================================================

  openPokeball(ballId: string): boolean {
    const idx = this.pokeballs.findIndex((b) => b.id === ballId);
    if (idx === -1) return false;
    const ball = this.pokeballs[idx];

    if (ball.kind === 'pokeball') {
      const available = SHOP_POOL_SPECIES.filter(
        (s) => (s.cost === 1 || s.cost === 2) && (this.unitPool.get(s.id) ?? 0) > 0
      );
      const pool =
        available.length > 0
          ? available
          : SHOP_POOL_SPECIES.filter((s) => s.cost === 1 || s.cost === 2);
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      const freeBench = this.findFreeBenchSlot();
      const canEvolve = this.wouldCompleteEvolution(chosen.id);

      this.pokeballs.splice(idx, 1);
      this.sfx('pokeball');

      if (freeBench === -1 && !canEvolve) {
        this.player.gold += chosen.cost + 1;
        this.toast(
          `Poké Bola capturou ${chosen.stages[0].name}, mas o banco estava cheio (+${chosen.cost + 1}g)!`,
          'info'
        );
      } else {
        this.takeFromPool(chosen.id, 1);
        this.addUnitToBench(chosen.id, freeBench);
        this.toast(`🔴 Poké Bola capturou ${chosen.stages[0].name}!`, 'success');
        this.checkEvolutions();
      }
      this.emit();
      return true;
    }

    if (ball.kind === 'greatball') {
      const available = SHOP_POOL_SPECIES.filter(
        (s) => (s.cost === 2 || s.cost === 3) && (this.unitPool.get(s.id) ?? 0) > 0
      );
      const pool = [
        ...(available.length >= 3
          ? available
          : SHOP_POOL_SPECIES.filter((s) => s.cost === 2 || s.cost === 3)),
      ];
      const options: string[] = [];
      while (options.length < 3 && pool.length > 0) {
        const pickIdx = Math.floor(Math.random() * pool.length);
        options.push(pool.splice(pickIdx, 1)[0].id);
      }
      this.pendingGreatBall = { ballId, options };
      this.sfx('pokeball');
      this.emit();
      return true;
    }

    return false;
  }

  confirmGreatBallPick(speciesId: string): boolean {
    if (!this.pendingGreatBall) return false;
    const { ballId, options } = this.pendingGreatBall;
    if (!options.includes(speciesId)) return false;

    const freeBench = this.findFreeBenchSlot();
    const canEvolve = this.wouldCompleteEvolution(speciesId);
    if (freeBench === -1 && !canEvolve) {
      this.toast('Libere 1 espaço no banco antes de capturar com a Great Ball!', 'warning');
      return false;
    }

    this.pokeballs = this.pokeballs.filter((b) => b.id !== ballId);
    this.pendingGreatBall = null;
    this.takeFromPool(speciesId, 1);
    this.addUnitToBench(speciesId, freeBench);
    this.sfx('pokeball');
    this.toast(`🔵 Great Ball capturou ${POKEMON_MAP[speciesId].stages[0].name}!`, 'success');
    this.checkEvolutions();
    this.emit();
    return true;
  }

  useClonerBallOnUnit(ballId: string, targetUnitUid: string): boolean {
    const ballIdx = this.pokeballs.findIndex((b) => b.id === ballId);
    if (ballIdx === -1) return false;
    const ball = this.pokeballs[ballIdx];
    if (ball.kind !== 'ultraball' && ball.kind !== 'masterball' && ball.kind !== 'shiny_charm') {
      return false;
    }

    const target = this.units.find((u) => u.uid === targetUnitUid);
    if (!target) return false;
    const sp = POKEMON_MAP[target.speciesId];
    const stage = getPokemonStage(target.speciesId, target.stars);

    // Amuleto Shiny: transforms ANY allied Pokémon into its Shiny form (aesthetic for now)!
    if (ball.kind === 'shiny_charm') {
      if (target.isShiny || stage.shiny) {
        this.toast(
          `${stage.name} já é Shiny! Guarde o Amuleto Shiny para outro Pokémon aliado.`,
          'warning'
        );
        return false;
      }
      this.pokeballs.splice(ballIdx, 1);
      target.isShiny = true;
      this.pokemonSeenListener?.(target.speciesId, true);
      this.sfx('shiny_sparkle');
      this.toast(`✨ BRILHANTE! ${stage.name} tornou-se SHINY!`, 'legendary');
      this.emit();
      return true;
    }

    if (ball.kind === 'ultraball' && sp.cost >= 5) {
      this.toast('Ultra Ball só clona Pokémon de custo 1 a 4! Use uma Master Ball em Lendários.', 'warning');
      return false;
    }

    const isMaster = ball.kind === 'masterball';
    const cloneStars: StarLevel = isMaster ? target.stars : 1;
    const cloneShiny = isMaster ? Boolean(target.isShiny) : false;

    const freeBench = this.findFreeBenchSlot();
    const canEvolve = this.wouldCompleteEvolution(sp.id, cloneStars);
    if (freeBench === -1 && !canEvolve) {
      this.toast('Banco cheio! Libere 1 espaço para clonar este Pokémon.', 'warning');
      return false;
    }

    this.pokeballs.splice(ballIdx, 1);
    // Deduct from shared bag if copies remain; Master/Ultra still work even if bag hits 0 (TFT Duplicator rule!)
    const neededCopies = this.copiesForStars(cloneStars);
    const availableInBag = this.unitPool.get(sp.id) ?? 0;
    if (availableInBag > 0) {
      this.takeFromPool(sp.id, Math.min(availableInBag, neededCopies));
    }
    this.addUnitToBench(sp.id, freeBench, cloneStars, cloneShiny);
    this.sfx(isMaster ? 'loot_masterball' : 'pokeball');
    const cloneStage = getPokemonStage(sp.id, cloneStars);
    this.toast(
      isMaster
        ? `🟣 Master Ball clonou ${cloneStage.name} (${'★'.repeat(cloneStars)}${cloneShiny ? ' ✨' : ''}) exatamente como está!`
        : `⚫ Ultra Ball clonou ${sp.stages[0].name} (1★)!`,
      isMaster ? 'legendary' : 'success'
    );
    this.checkEvolutions();
    this.emit();
    return true;
  }

  equipItemToUnit(_bagEntryId: string, _unitUid: string): boolean {
    return false;
  }

  // =========================================================
  // COMBAT & ROUND PROGRESSION
  // =========================================================

  private autoDeployIfNeeded(): void {
    while (this.boardUnits.length < this.player.level && this.benchUnits.length > 0) {
      const candidate = this.benchUnits[0];
      let placed = false;
      for (let r = PLAYER_START_ROW; r < BOARD_ROWS && !placed; r++) {
        for (let c = 0; c < BOARD_COLS && !placed; c++) {
          const taken = this.boardUnits.some((u) => u.row === r && u.col === c);
          if (!taken) {
            candidate.location = 'board';
            candidate.row = r;
            candidate.col = c;
            candidate.benchIndex = -1;
            placed = true;
          }
        }
      }
      if (!placed) break;
    }
  }

  private pickNextBotOpponent(): TrainerProfile | null {
    const alive = this.trainers.filter((t) => !t.isPlayer && !t.eliminated);
    if (alive.length === 0) return null;
    const idx = (this.stage * 5 + this.subRound) % alive.length;
    return alive[idx];
  }

  startCombatNow(fromTimer = false): void {
    if (this.phase !== 'prep') return;
    if (this.pendingStarterChoices) return;
    if (!fromTimer && this.isMultiplayer) return;

    this.autoDeployIfNeeded();
    this.pendingGreatBall = null;
    if (this.pendingBadgeChoices && this.pendingBadgeChoices.length > 0) {
      // Auto-select first badge if mandatory prep timer ran out
      this.confirmStageBadgePick(this.pendingBadgeChoices[0].id);
    }

    if (this.nextRoundIsPve) {
      const pve = getPveEncounter(this.stage, this.subRound);
      this.currentPve = pve;
      this.currentOpponentBotId = null;
      this.combat = createCombatState(
        this.boardUnits,
        pve.units,
        true,
        pve.title,
        pve.subtitle,
        this.weather,
        this.ownedBadges
      );
    } else {
      const bot = this.pickNextBotOpponent();
      this.currentPve = null;
      if (!bot) {
        this.phase = 'victory';
        this.emit();
        return;
      }
      this.currentOpponentBotId = bot.id;
      const existingBoard = this.botBoards.get(bot.id);
      const botUnits =
        existingBoard && existingBoard.length > 0
          ? existingBoard.map((u) => ({ ...u }))
          : generateBotBoard(bot, this.stage, this.subRound);
      this.combat = createCombatState(
        this.boardUnits,
        botUnits,
        false,
        `${bot.name} (${bot.title})`,
        `Nível ${bot.level} • ${bot.hp} HP`,
        this.weather,
        this.ownedBadges
      );
    }

    this.phase = 'combat';
    // Register every Pokémon appearing on the 3D battlefield (ally + enemy, normal + shiny!)
    if (this.combat) {
      for (const u of this.combat.units) {
        this.pokemonSeenListener?.(u.speciesId, u.shiny);
      }
    }
    this.sfx('click');
    this.emit();
  }

  tick(dt: number): void {
    if (this.pendingStarterChoices) {
      // Hold prep timer until the player picks one of the 3 Starter Pokéballs!
      this.starterPickTimer = Math.max(0, this.starterPickTimer - dt);
      return;
    }

    if (this.phase === 'prep') {
      // Mandatory prep countdown — cannot be paused!
      this.prepTimer -= dt;
      if (this.prepTimer <= 0) {
        this.startCombatNow(true);
      }
      return;
    }

    if (this.phase === 'combat' && this.combat) {
      const scaledDt = Math.min(0.08, dt);
      stepCombat(this.combat, scaledDt, {
        onCutIn: this.cutInListener,
        onSfx: this.sfxListener,
      });

      if (this.combat.finished) {
        this.resolveCombat();
      }
      return;
    }

    if (this.phase === 'round_end') {
      this.roundEndTimer -= dt;
      if (this.roundEndTimer <= 0) {
        this.beginNextPrepPhase();
      }
    }
  }

  private resolveCombat(): void {
    if (!this.combat) return;

    const won = this.combat.winner === 'player';
    const isPve = this.combat.isPve;
    const enemySurvivors = this.combat.units.filter((u) => u.team === 'enemy' && u.alive).length;
    const playerSurvivors = this.combat.units.filter((u) => u.team === 'player' && u.alive).length;

    let damageTaken = 0;
    const lootText: string[] = [];

    if (isPve) {
      if (won && this.currentPve) {
        this.player.gold += this.currentPve.rewardGold;
        if (this.currentPve.rewardGold > 0) {
          lootText.push(`+${this.currentPve.rewardGold} Ouro`);
        }
        // Stage-scaled RNG Pokéball drops: strictly 1–2 balls per PvE round,
        // escalating in quality by stage (Stage 2+ never drops basic Poké Bola!)
        const droppedBalls = rollPvePokeballDrops(this.stage, this.subRound);
        for (const pb of droppedBalls) {
          this.grantPokeball(pb, this.currentPve.title);
          const pbLabel =
            pb === 'pokeball'
              ? '🔴 Poké Bola'
              : pb === 'greatball'
              ? '🔵 Great Ball'
              : pb === 'ultraball'
              ? '⚫ Ultra Ball'
              : '🟣 Master Ball';
          lootText.push(pbLabel);
        }
        // Ultra-Rare Shiny Charm Drop Roll (Stage 2+, strictly capped at 2 per match!)
        const shinyRoll = Math.random();
        const shinyChance = this.stage >= 4 ? 0.055 : this.stage >= 2 ? 0.032 : 0;
        if (
          this.shinyCharmsGranted < this.maxShinyCharmsPerMatch &&
          shinyChance > 0 &&
          shinyRoll < shinyChance
        ) {
          if (this.grantPokeball('shiny_charm', 'Orbe Prismático PvE')) {
            lootText.push('✨ ULTRARRARO: Amuleto Shiny!');
          }
        }
        // Small occasional bonus Gold orb (doesn't inflate Pokéball count!)
        if (Math.random() < 0.2) {
          this.player.gold += 3;
          lootText.push('ORBE DOURADO: +3 Ouro');
        }
        this.sfx('victory');
      } else {
        damageTaken = Math.max(2, enemySurvivors * 2);
        this.player.hp = Math.max(0, this.player.hp - damageTaken);
        // Still grant a consolation Poké Bola on early wilds so the player doesn't get stuck
        if (this.stage === 1) {
          this.grantPokeball('pokeball', 'Consolação Rota 1');
          lootText.push('🔴 Poké Bola (consolação)');
        }
        this.sfx('defeat');
      }
    } else {
      const bot = this.trainers.find((t) => t.id === this.currentOpponentBotId);
      if (won) {
        this.player.streak = this.player.streak > 0 ? this.player.streak + 1 : 1;
        this.player.gold += 1; // +1g win bonus
        lootText.push('+1g Vitória');
        if (bot) {
          const dmgToBot = Math.max(5, this.stage * 3 + playerSurvivors * 3);
          bot.hp = Math.max(0, bot.hp - dmgToBot);
          bot.streak = bot.streak < 0 ? bot.streak - 1 : -1;
          if (bot.hp <= 0) {
            bot.eliminated = true;
            this.releaseBotBoardToPool(bot.id);
            this.toast(`🏆 Você eliminou ${bot.name}! Os Pokémon dele voltaram para o pool da partida.`, 'legendary');
          }
        }
        this.sfx('victory');
      } else {
        this.player.streak = this.player.streak < 0 ? this.player.streak - 1 : -1;
        damageTaken = Math.max(4, this.stage * 2 + enemySurvivors * 3);
        this.player.hp = Math.max(0, this.player.hp - damageTaken);
        if (bot) {
          bot.streak = bot.streak > 0 ? bot.streak + 1 : 1;
        }
        this.sfx('defeat');
      }
    }

    // Advance background bot matches on PvP rounds
    if (!isPve) {
      advanceBotsAfterRound(this.trainers, this.currentOpponentBotId, this.stage);
    }

    // Passive round income: Base + Interest + Streak
    const baseIncome = this.stage === 1 ? 4 : 5;
    const interest = Math.min(5, Math.floor(this.player.gold / 10));
    const absStreak = Math.abs(this.player.streak);
    const streakBonus = absStreak >= 5 ? 3 : absStreak >= 4 ? 2 : absStreak >= 2 ? 1 : 0;
    const totalIncome = baseIncome + interest + streakBonus;
    this.player.gold += totalIncome;

    this.lastRoundSummary = {
      won,
      isPve,
      opponentName: this.combat.opponentName,
      damageTaken,
      goldEarned: totalIncome,
      lootText,
    };

    // Check game over / victory
    if (this.player.hp <= 0) {
      this.player.eliminated = true;
      this.phase = 'defeat';
      this.matchEndListener?.(false, this.roundLabel);
      this.emit();
      return;
    }

    const remainingBots = this.trainers.filter((t) => !t.isPlayer && !t.eliminated);
    if (remainingBots.length === 0) {
      this.phase = 'victory';
      this.matchEndListener?.(true, this.roundLabel);
      this.emit();
      return;
    }

    this.phase = 'round_end';
    this.roundEndTimer = 2.6;
    this.emit();
  }

  private beginNextPrepPhase(): void {
    const prevStage = this.stage;
    // Advance round counter
    if (this.stage === 1) {
      if (this.subRound < 3) {
        this.subRound += 1;
      } else {
        this.stage = 2;
        this.subRound = 1;
      }
    } else {
      if (this.subRound < 5) {
        this.subRound += 1;
      } else {
        this.stage += 1;
        this.subRound = 1;
      }
    }

    // Passive +2 XP per round
    this.gainXp(2);

    this.combat = null;
    this.phase = 'prep';
    // Mandatory timers: 30s before PvE wild battles, 15s between Trainer PvP battles!
    this.prepMaxDuration = this.nextRoundIsPve ? 30 : 15;
    this.prepTimer = this.prepMaxDuration;

    // Trigger Timeline Milestone Event (Gym Badge / Weather Shift / Ultra-rare Shiny Relic) at start of Stage 2, 3, 4!
    if (this.stage > prevStage && this.stage <= 4) {
      const choices = rollStageBadgeChoices(
        this.ownedBadges,
        this.shinyCharmsGranted < this.maxShinyCharmsPerMatch,
        this.stage
      );
      if (choices.length > 0) {
        this.pendingBadgeChoices = choices;
      }
    }

    if (!this.shopLocked) {
      this.rollShop(true);
    }
    this.refreshBotBoards();
    this.checkEvolutions();
    this.emit();
  }
}
