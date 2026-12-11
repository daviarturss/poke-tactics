import { POKEMON_MAP, SHOP_POOL_SPECIES } from './pokemon';

export interface PokedexEntry {
  seenNormal: boolean;
  seenShiny: boolean;
  timesSeen: number;
  firstSeenAt: number;
}

export interface TrainerStats {
  matchesPlayed: number;
  wins: number;
  bestRound: string;
}

export type TrainerGender = 'male' | 'female';
export type TrainerHatStyle = 'cap' | 'bandana' | 'visor' | 'none';
export type TrainerHairStyle = 'spiky' | 'swept' | 'long' | 'ponytail';

export interface TrainerAppearance {
  gender: TrainerGender;
  skinColor: string;
  hairColor: string;
  outfitColor: string;
  hatStyle: TrainerHatStyle;
  hairStyle: TrainerHairStyle;
}

export const DEFAULT_TRAINER_APPEARANCE: TrainerAppearance = {
  gender: 'male',
  skinColor: '#f5c7a3',
  hairColor: '#1f2937',
  outfitColor: '#2563eb',
  hatStyle: 'cap',
  hairStyle: 'spiky',
};

export const SKIN_TONE_PRESETS: { name: string; hex: string }[] = [
  { name: 'Porcelana', hex: '#fde2cf' },
  { name: 'Clara', hex: '#f5c7a3' },
  { name: 'Dourada', hex: '#e2a679' },
  { name: 'Morena', hex: '#c68655' },
  { name: 'Bronze', hex: '#945b36' },
  { name: 'Ébano', hex: '#5c3621' },
];

export const HAIR_COLOR_PRESETS: { name: string; hex: string }[] = [
  { name: 'Preto', hex: '#1e2430' },
  { name: 'Castanho', hex: '#5b3720' },
  { name: 'Loiro', hex: '#eab308' },
  { name: 'Ruivo', hex: '#c2410c' },
  { name: 'Azul', hex: '#2563eb' },
  { name: 'Roxo', hex: '#7c3aed' },
  { name: 'Prata', hex: '#cbd5e1' },
  { name: 'Verde', hex: '#15803d' },
];

export const OUTFIT_COLOR_PRESETS: { name: string; hex: string }[] = [
  { name: 'Vermelho Red', hex: '#dc2626' },
  { name: 'Azul Cerulean', hex: '#2563eb' },
  { name: 'Verde Viridian', hex: '#16a34a' },
  { name: 'Amarelo Raio', hex: '#eab308' },
  { name: 'Roxo Gengar', hex: '#7c3aed' },
  { name: 'Laranja Chama', hex: '#ea580c' },
  { name: 'Rosa Mew', hex: '#db2777' },
  { name: 'Preto Elite', hex: '#1e293b' },
];

export interface TrainerAccount {
  id: string;
  username: string;
  password?: string; // Stored locally for MVP; ready to swap to real backend auth later
  isGuest: boolean;
  createdAt: number;
  stats: TrainerStats;
  pokedex: Record<string, PokedexEntry>;
  trainerAppearance?: TrainerAppearance;
  // Extensible bag for future user progression / settings data
  extraData: Record<string, unknown>;
}

const ACCOUNTS_KEY = 'poketactics_kanto_accounts_v1';
const SESSION_KEY = 'poketactics_kanto_session_v1';

/**
 * Initial Pokédex state: ONLY Cost-1 common starter Pokémon are registered initially
 * (normal form only). Their Shiny forms and all Cost 2–5 Pokémon stay locked as
 * black silhouettes until seen on the battlefield during matches!
 */
export function createInitialPokedex(): Record<string, PokedexEntry> {
  const now = Date.now();
  const dex: Record<string, PokedexEntry> = {};
  for (const sp of SHOP_POOL_SPECIES) {
    if (sp.cost === 1) {
      dex[sp.id] = {
        seenNormal: true,
        seenShiny: false,
        timesSeen: 1,
        firstSeenAt: now,
      };
    }
  }
  return dex;
}

export class ProfileStore {
  private accounts: Record<string, TrainerAccount> = {};
  private current: TrainerAccount | null = null;
  private listeners = new Set<() => void>();

  constructor() {
    this.loadFromStorage();
  }

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private emit(): void {
    for (const fn of this.listeners) fn();
  }

  private loadFromStorage(): void {
    try {
      const raw = localStorage.getItem(ACCOUNTS_KEY);
      if (raw) {
        this.accounts = JSON.parse(raw) as Record<string, TrainerAccount>;
      }
      const sessionId = localStorage.getItem(SESSION_KEY);
      if (sessionId && this.accounts[sessionId]) {
        this.current = this.accounts[sessionId];
        // Ensure any newly added Cost-1 common species are also unlocked in existing saved accounts
        for (const sp of SHOP_POOL_SPECIES) {
          if (sp.cost === 1 && !this.current.pokedex[sp.id]) {
            this.current.pokedex[sp.id] = {
              seenNormal: true,
              seenShiny: false,
              timesSeen: 1,
              firstSeenAt: Date.now(),
            };
          }
        }
      }
    } catch {
      this.accounts = {};
      this.current = null;
    }
  }

  private persist(): void {
    try {
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(this.accounts));
      if (this.current && !this.current.isGuest) {
        localStorage.setItem(SESSION_KEY, this.current.id);
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Ignore storage quota issues gracefully
    }
  }

  get currentAccount(): TrainerAccount | null {
    return this.current;
  }

  getSavedUsernames(): string[] {
    return Object.values(this.accounts)
      .filter((a) => !a.isGuest)
      .map((a) => a.username);
  }

  login(usernameRaw: string, password: string): { ok: boolean; error?: string } {
    const username = usernameRaw.trim();
    if (username.length < 2) {
      return { ok: false, error: 'Digite um nome de Treinador com pelo menos 2 caracteres.' };
    }
    const id = username.toLowerCase();
    const existing = this.accounts[id];
    if (!existing) {
      return {
        ok: false,
        error: 'Treinador não encontrado. Clique em "Criar Conta" para cadastrar!',
      };
    }
    if ((existing.password ?? '') !== password) {
      return { ok: false, error: 'Senha incorreta para este Treinador.' };
    }
    this.current = existing;
    this.persist();
    this.emit();
    return { ok: true };
  }

  register(usernameRaw: string, password: string): { ok: boolean; error?: string } {
    const username = usernameRaw.trim();
    if (username.length < 2 || username.length > 20) {
      return { ok: false, error: 'O nome de Treinador deve ter entre 2 e 20 caracteres.' };
    }
    const id = username.toLowerCase();
    if (this.accounts[id]) {
      return { ok: false, error: 'Já existe um Treinador com esse nome. Faça login!' };
    }
    const account: TrainerAccount = {
      id,
      username,
      password,
      isGuest: false,
      createdAt: Date.now(),
      stats: {
        matchesPlayed: 0,
        wins: 0,
        bestRound: '1-1',
      },
      pokedex: createInitialPokedex(),
      trainerAppearance: { ...DEFAULT_TRAINER_APPEARANCE },
      extraData: {},
    };
    this.accounts[id] = account;
    this.current = account;
    this.persist();
    this.emit();
    return { ok: true };
  }

  loginAsGuest(): void {
    this.current = {
      id: `guest_${Date.now()}`,
      username: 'Convidado',
      isGuest: true,
      createdAt: Date.now(),
      stats: {
        matchesPlayed: 0,
        wins: 0,
        bestRound: '1-1',
      },
      pokedex: createInitialPokedex(),
      trainerAppearance: { ...DEFAULT_TRAINER_APPEARANCE },
      extraData: {},
    };
    this.persist();
    this.emit();
  }

  getTrainerAppearance(): TrainerAppearance {
    const merged = {
      ...DEFAULT_TRAINER_APPEARANCE,
      ...(this.current?.trainerAppearance ?? {}),
    };
    // Migrate legacy 'short' hair value smoothly to 'spiky'
    if ((merged.hairStyle as string) === 'short') {
      merged.hairStyle = 'spiky';
    }
    return merged;
  }

  updateTrainerAppearance(partial: Partial<TrainerAppearance>): TrainerAppearance {
    const next: TrainerAppearance = {
      ...this.getTrainerAppearance(),
      ...partial,
    };
    if (this.current) {
      this.current.trainerAppearance = next;
      if (!this.current.isGuest) {
        this.accounts[this.current.id] = this.current;
        this.persist();
      }
      this.emit();
    }
    return next;
  }

  logout(): void {
    this.current = null;
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
    this.emit();
  }

  /**
   * Automatically registers a Pokémon seen on the battlefield (ally or enemy).
   * If `isShiny` is true, unlocks the Shiny silhouette in the Pokédex!
   */
  registerSighting(
    speciesId: string,
    isShiny: boolean
  ): { isNewNormal: boolean; isNewShiny: boolean } {
    if (!this.current) return { isNewNormal: false, isNewShiny: false };
    const sp = POKEMON_MAP[speciesId];
    if (!sp || sp.isWildOnly) return { isNewNormal: false, isNewShiny: false };

    let entry = this.current.pokedex[speciesId];
    let isNewNormal = false;
    let isNewShiny = false;

    if (!entry) {
      entry = {
        seenNormal: true,
        seenShiny: isShiny,
        timesSeen: 1,
        firstSeenAt: Date.now(),
      };
      this.current.pokedex[speciesId] = entry;
      isNewNormal = true;
      if (isShiny) isNewShiny = true;
    } else {
      entry.timesSeen += 1;
      if (!entry.seenNormal) {
        entry.seenNormal = true;
        isNewNormal = true;
      }
      if (isShiny && !entry.seenShiny) {
        entry.seenShiny = true;
        isNewShiny = true;
      }
    }

    if (isNewNormal || isNewShiny) {
      if (!this.current.isGuest) {
        this.accounts[this.current.id] = this.current;
        this.persist();
      }
      this.emit();
    }

    return { isNewNormal, isNewShiny };
  }

  recordMatchEnd(won: boolean, roundLabel: string): void {
    if (!this.current) return;
    this.current.stats.matchesPlayed += 1;
    if (won) this.current.stats.wins += 1;
    this.current.stats.bestRound = roundLabel;
    if (!this.current.isGuest) {
      this.accounts[this.current.id] = this.current;
      this.persist();
    }
    this.emit();
  }

  getPokedexCounts(): { seenNormal: number; seenShiny: number; total: number } {
    const total = SHOP_POOL_SPECIES.length;
    if (!this.current) return { seenNormal: 0, seenShiny: 0, total };
    let seenNormal = 0;
    let seenShiny = 0;
    for (const sp of SHOP_POOL_SPECIES) {
      const e = this.current.pokedex[sp.id];
      if (e?.seenNormal) seenNormal += 1;
      if (e?.seenShiny) seenShiny += 1;
    }
    return { seenNormal, seenShiny, total };
  }
}

export const profileStore = new ProfileStore();
