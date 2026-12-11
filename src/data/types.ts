export type PokeType =
  | 'Fogo'
  | 'Água'
  | 'Gelo'
  | 'Grama'
  | 'Elétrico'
  | 'Veneno'
  | 'Voador'
  | 'Psíquico'
  | 'Pedra'
  | 'Terra'
  | 'Lutador'
  | 'Inseto'
  | 'Fantasma'
  | 'Dragão'
  | 'Mítico'
  | 'Lendário'
  | 'Normal';

export type CostTier = 1 | 2 | 3 | 4 | 5;
export type StarLevel = 1 | 2 | 3;
export type UnitRole = 'Tanque' | 'Lutador' | 'Atirador' | 'Mago';

export type SkillTargetMode =
  | 'single'
  | 'aoe'
  | 'chain'
  | 'self_heal_aoe'
  | 'shield_aoe'
  | 'ally_heal_aoe'
  | 'global';

export interface EvolutionStage {
  name: string;
  dexId: number;
  shiny?: boolean;
  /** Optional stage-specific types (e.g. Charizard 3★ unlocking Fogo / Voador!) */
  types?: PokeType[];
}

export interface SkillDefinition {
  name: string;
  description: string;
  targetMode: SkillTargetMode;
  basePower: number; // Damage or heal value at 1★
  apScale: number; // Multiplier with Ability Power
  radius?: number; // Hex radius for AoE
  chainCount?: number; // Number of targets for chain/multi
  shieldAmount?: number;
  healAmount?: number;
  stunSeconds?: number;
  rootSeconds?: number; // Pins enemies in place (cannot walk toward backline!)
  attackSpeedBuff?: number;
  applyPoison?: number;
  applyBurn?: number;
  color: string;
}

export interface PokemonSpecies {
  id: string;
  cost: CostTier;
  rarityLabel: 'Comum' | 'Incomum' | 'Raro' | 'Mítico' | 'Lendário' | 'Selvagem';
  role?: UnitRole;
  basicAttackName?: string;
  basicVfxStyle?: VfxStyle;
  isWildOnly?: boolean;
  types: PokeType[];
  stages: [EvolutionStage, EvolutionStage, EvolutionStage];
  baseStats: {
    hp: number;
    atk: number;
    ap: number;
    armor: number;
    attackSpeed: number; // attacks per second
    range: number; // in hexes (1 = melee, 2-4 = ranged)
    maxMana: number;
    startMana: number;
  };
  skill: SkillDefinition;
}

export interface HeldItemDef {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  bonuses: {
    hp?: number;
    atk?: number;
    ap?: number;
    armor?: number;
    attackSpeed?: number; // additive decimal e.g. 0.25 = +25%
    startMana?: number;
    regenPerSec?: number;
    surviveFatalOnce?: boolean;
    lifesteal?: number;
  };
}

export type PokeballKind = 'pokeball' | 'greatball' | 'ultraball' | 'masterball' | 'shiny_charm';

export interface PokeballDef {
  kind: PokeballKind;
  name: string;
  color: string;
  accent: string;
  description: string;
}

export interface PokeballGainEvent {
  id: string;
  kind: PokeballKind;
  name: string;
  subtitle: string;
  rarity: 'common' | 'uncommon' | 'epic' | 'legendary';
  color: string;
  accent: string;
  source?: string;
}

export interface SynergyTier {
  count: number;
  summary: string;
}

export interface SynergyDef {
  type: PokeType;
  color: string;
  icon: string;
  description: string;
  tiers: SynergyTier[];
}

export interface HexCoord {
  row: number; // 0..3 enemy side, 4..7 player side
  col: number; // 0..6
}

export interface UnitInstance {
  uid: string;
  speciesId: string;
  stars: StarLevel;
  isShiny?: boolean; // Set by Amuleto Shiny (persists through evolutions; aesthetic for now, ready for Shiny mechanics!)
  items: string[]; // up to 3 HeldItemDef ids
  location: 'board' | 'bench';
  row: number; // valid if location === 'board' (4..7 for player)
  col: number; // valid if location === 'board' (0..6)
  benchIndex: number; // valid if location === 'bench' (0..8)
}

export interface ShopSlot {
  speciesId: string;
  purchased: boolean;
}

export interface PokeballInventoryItem {
  id: string;
  kind: PokeballKind;
}

export interface ItemInventoryEntry {
  id: string;
  itemId: string;
}

export interface ActiveSynergy {
  type: PokeType;
  count: number;
  activeTierIndex: number; // -1 if none active
  nextThreshold: number | null;
  def: SynergyDef;
}

export interface TrainerProfile {
  id: string;
  name: string;
  title: string;
  avatarDexId: number;
  isPlayer: boolean;
  hp: number;
  maxHp: number;
  level: number;
  gold: number;
  streak: number; // positive = win streak, negative = loss streak
  eliminated: boolean;
  preferredTypes: PokeType[];
}

export type MatchPhase = 'prep' | 'combat' | 'round_end' | 'victory' | 'defeat';

export interface CutInEvent {
  id: string;
  kind: 'evolution' | 'ultimate';
  speciesId: string;
  pokemonName: string;
  fromName?: string;
  dexId: number;
  fromDexId?: number;
  shiny?: boolean;
  stars: StarLevel;
  title: string;
  subtitle: string;
  accentColor: string;
  videoKey: string; // e.g. 'evo-charmander-2' or 'ult-pikachu'
}

export type CutInMode = 'all' | 'highlights' | 'first_only' | 'off';

export interface CombatUnit {
  uid: string;
  speciesId: string;
  team: 'player' | 'enemy';
  stars: StarLevel;
  name: string;
  dexId: number;
  shiny: boolean;
  types: PokeType[];
  items: string[];
  row: number;
  col: number;
  // Visual interpolation position in hex coordinates
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  shield: number;
  mana: number;
  maxMana: number;
  atk: number;
  ap: number;
  armor: number;
  attackSpeed: number;
  range: number;
  isFrontline: boolean;
  aggroPriority: number; // Higher = enemies prefer hitting this unit first
  frontlineGuardTimer: number; // Damage reduction for frontline units early in fight
  critChance: number;
  dodgeChance: number;
  lifesteal: number;
  regenPerSec: number;
  manaPerSec: number;
  burnOnHit: number;
  poisonOnHit: number;
  electricBounceCount: number; // 0 = no bounce, 1 (2 Elétrico), 3 (4 Elétrico)
  electricBounceDecay: number; // multiplier per hop (e.g. 0.55 at 2, 0.80 -> 0.65 -> 0.50 at 4)
  focusSashReady: boolean;
  // Runtime timers
  attackCooldown: number;
  moveCooldown: number;
  stunTimer: number;
  rootTimer: number; // Enraizado (preso no chão por vinhas)
  poisonStacks: number;
  poisonTickTimer: number;
  lastPoisonerUid: string | null;
  burnTimer: number;
  burnDps: number;
  regenTimer: number;
  castFlash: number;
  hitFlash: number;
  lungeTimer: number;
  lungeTargetX: number;
  lungeTargetY: number;
  animState: 'idle' | 'walk' | 'attack' | 'cast';
  animTimer: number;
  animDuration: number;
  attackKind: 'melee' | 'ranged';
  walkCycle: number;
  facing: 1 | -1;
  alive: boolean;
  damageDealt: number;
}

export type VfxStyle =
  | 'melee_slash'
  | 'impact_punch'
  | 'ranged_orb'
  | 'poison_dart'
  | 'electric_orb'
  | 'electric_laser'
  | 'sky_thunder'
  | 'static_pulse'
  | 'lightning'
  | 'fire_orb'
  | 'flamethrower'
  | 'fire_burst'
  | 'bubble_stream'
  | 'water_splash'
  | 'ice_shard'
  | 'icicle_barrage'
  | 'ice_storm'
  | 'frost_barrier'
  | 'bug_swarm'
  | 'earth_spike'
  | 'phoenix_blessing'
  | 'leaf_blade'
  | 'pollen_bloom'
  | 'solar_beam'
  | 'vine_snare'
  | 'psychic_orb'
  | 'psychic_wave'
  | 'shadow_orb'
  | 'shadow_blast'
  | 'rock_quake'
  | 'cross_slash'
  | 'meteor'
  | 'poison_burst'
  | 'poison_tick'
  | 'walk_dust'
  | 'heal_sparkle'
  | 'shield_dome'
  | 'crit_spark';

export interface CombatVfxEvent {
  id: string;
  style: VfxStyle;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  color: string;
  radius?: number;
  intensity?: number; // 1 = normal, 2 = big ult / crit
}

export interface CombatProjectile {
  id: string;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  progress: number; // 0..1
  color: string;
  radius: number;
  isSkill: boolean;
}

export interface FloatingText {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
  life: number; // 0..1
  big?: boolean;
}

export interface CombatEffectRing {
  id: string;
  x: number;
  y: number;
  maxRadius: number;
  progress: number; // 0..1
  color: string;
}

export interface CombatState {
  isPve: boolean;
  opponentName: string;
  opponentSubtitle: string;
  units: CombatUnit[];
  projectiles: CombatProjectile[];
  floatingTexts: FloatingText[];
  rings: CombatEffectRing[];
  vfxQueue: CombatVfxEvent[];
  elapsed: number;
  maxDuration: number;
  finished: boolean;
  winner: 'player' | 'enemy' | null;
  playerSynergies: ActiveSynergy[];
  enemySynergies: ActiveSynergy[];
}
