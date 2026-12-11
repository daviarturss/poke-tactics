import { SHOP_POOL_SPECIES } from '../data/pokemon';
import { PokeballKind, StarLevel, TrainerProfile, UnitInstance } from '../data/types';

export interface PveEncounter {
  title: string;
  subtitle: string;
  units: UnitInstance[];
  rewardGold: number;
  rewardItems: string[];
  rewardPokeballs: PokeballKind[];
}

export function createInitialTrainers(): TrainerProfile[] {
  return [
    {
      id: 'player',
      name: 'Você (Red)',
      title: 'Treinador de Pallet',
      avatarDexId: 25,
      isPlayer: true,
      hp: 100,
      maxHp: 100,
      level: 2,
      gold: 6,
      streak: 0,
      eliminated: false,
      preferredTypes: [],
    },
    {
      id: 'bot_brock',
      name: 'Brock',
      title: 'Líder de Pewter',
      avatarDexId: 76,
      isPlayer: false,
      hp: 100,
      maxHp: 100,
      level: 2,
      gold: 6,
      streak: 0,
      eliminated: false,
      preferredTypes: ['Pedra', 'Terra', 'Lutador'],
    },
    {
      id: 'bot_misty',
      name: 'Misty',
      title: 'Líder de Cerulean',
      avatarDexId: 9,
      isPlayer: false,
      hp: 100,
      maxHp: 100,
      level: 2,
      gold: 6,
      streak: 0,
      eliminated: false,
      preferredTypes: ['Água', 'Gelo'],
    },
    {
      id: 'bot_surge',
      name: 'Lt. Surge',
      title: 'Líder de Vermilion',
      avatarDexId: 26,
      isPlayer: false,
      hp: 100,
      maxHp: 100,
      level: 2,
      gold: 6,
      streak: 0,
      eliminated: false,
      preferredTypes: ['Elétrico', 'Voador'],
    },
    {
      id: 'bot_erika',
      name: 'Erika',
      title: 'Líder de Celadon',
      avatarDexId: 3,
      isPlayer: false,
      hp: 100,
      maxHp: 100,
      level: 2,
      gold: 6,
      streak: 0,
      eliminated: false,
      preferredTypes: ['Grama', 'Inseto', 'Veneno'],
    },
    {
      id: 'bot_sabrina',
      name: 'Sabrina',
      title: 'Líder de Saffron',
      avatarDexId: 65,
      isPlayer: false,
      hp: 100,
      maxHp: 100,
      level: 2,
      gold: 6,
      streak: 0,
      eliminated: false,
      preferredTypes: ['Psíquico', 'Fantasma'],
    },
    {
      id: 'bot_blaine',
      name: 'Blaine',
      title: 'Líder de Cinnabar',
      avatarDexId: 6,
      isPlayer: false,
      hp: 100,
      maxHp: 100,
      level: 2,
      gold: 6,
      streak: 0,
      eliminated: false,
      preferredTypes: ['Fogo', 'Voador'],
    },
    {
      id: 'bot_gary',
      name: 'Gary (Blue)',
      title: 'Rival Campeão',
      avatarDexId: 149,
      isPlayer: false,
      hp: 100,
      maxHp: 100,
      level: 2,
      gold: 6,
      streak: 0,
      eliminated: false,
      preferredTypes: ['Dragão', 'Lendário', 'Fogo'],
    },
  ];
}

function makeEnemyUnit(
  uid: string,
  speciesId: string,
  stars: StarLevel,
  row: number,
  col: number
): UnitInstance {
  return {
    uid,
    speciesId,
    stars,
    items: [],
    location: 'board',
    row,
    col,
    benchIndex: -1,
  };
}

export function isPveRound(stage: number, subRound: number): boolean {
  if (stage === 1) return true; // 1-1 Caterpie, 1-2 Rattata, 1-3 Pidgey
  return subRound === 5; // Every x-5 is a PvE encounter
}

function rollWeightedBall(weights: Array<[PokeballKind, number]>): PokeballKind {
  const total = weights.reduce((s, [, w]) => s + w, 0);
  let r = Math.random() * total;
  for (const [kind, w] of weights) {
    r -= w;
    if (r <= 0) return kind;
  }
  return weights[0][0];
}

/**
 * Rolls 1–2 PvE Pokéball drops with stage-scaled rarity odds:
 * - Stage 1 (Early): mostly Poké Bola with rising chance of Great Ball
 * - Stage 2+ (Mid/Late): ZERO basic Poké Bolas — minimum Great Ball,
 *   scaling up into Ultra Ball & rare Master Ball in late game!
 */
export function rollPvePokeballDrops(stage: number, subRound: number): PokeballKind[] {
  if (stage === 1 && subRound === 1) {
    // 1-1: always 1 ball (85% Poké Bola, 15% Great Ball)
    return [
      rollWeightedBall([
        ['pokeball', 85],
        ['greatball', 15],
      ]),
    ];
  }

  if (stage === 1 && subRound === 2) {
    // 1-2: 1 ball (65%) or 2 balls (35%)
    const count = Math.random() < 0.35 ? 2 : 1;
    const weights: Array<[PokeballKind, number]> = [
      ['pokeball', 72],
      ['greatball', 26],
      ['ultraball', 2],
    ];
    return Array.from({ length: count }, () => rollWeightedBall(weights));
  }

  if (stage === 1) {
    // 1-3: 1 ball (50%) or 2 balls (50%)
    const count = Math.random() < 0.5 ? 2 : 1;
    const weights: Array<[PokeballKind, number]> = [
      ['pokeball', 52],
      ['greatball', 40],
      ['ultraball', 8],
    ];
    return Array.from({ length: count }, () => rollWeightedBall(weights));
  }

  if (stage === 2) {
    // 2-5 (Mid Game): 1–2 balls, minimum Great Ball!
    const count = Math.random() < 0.55 ? 2 : 1;
    const weights: Array<[PokeballKind, number]> = [
      ['greatball', 68],
      ['ultraball', 28],
      ['masterball', 4],
    ];
    return Array.from({ length: count }, () => rollWeightedBall(weights));
  }

  if (stage === 3) {
    // 3-5 (Mid-Late Game): 1–2 balls, minimum Great Ball, strong Ultra & Master chance!
    const count = Math.random() < 0.6 ? 2 : 1;
    const weights: Array<[PokeballKind, number]> = [
      ['greatball', 42],
      ['ultraball', 48],
      ['masterball', 10],
    ];
    return Array.from({ length: count }, () => rollWeightedBall(weights));
  }

  // Stage 4+ (Late Game): 1–2 balls, minimum Great Ball, high Ultra & exciting Master Ball!
  const count = Math.random() < 0.65 ? 2 : 1;
  const weights: Array<[PokeballKind, number]> = [
    ['greatball', 22],
    ['ultraball', 54],
    ['masterball', 24],
  ];
  return Array.from({ length: count }, () => rollWeightedBall(weights));
}

export function getPveEncounter(stage: number, subRound: number): PveEncounter {
  if (stage === 1 && subRound === 1) {
    return {
      title: 'Rota 1 — Caterpies Selvagens',
      subtitle: 'PvE 1-1 • Dropa Ouro + 1 Pokébola (Poké / chance de Great)',
      units: [
        makeEnemyUnit('pve_1_1_a', 'caterpie', 1, 2, 2),
        makeEnemyUnit('pve_1_1_b', 'caterpie', 1, 2, 4),
      ],
      rewardGold: 2,
      rewardItems: [],
      rewardPokeballs: ['pokeball'],
    };
  }

  if (stage === 1 && subRound === 2) {
    return {
      title: 'Rota 1 — Emboscada de Rattata',
      subtitle: 'PvE 1-2 • Dropa Ouro + 1–2 Pokébolas (Poké / Great)',
      units: [
        makeEnemyUnit('pve_1_2_a', 'rattata', 1, 2, 1),
        makeEnemyUnit('pve_1_2_b', 'rattata', 1, 2, 5),
        makeEnemyUnit('pve_1_2_c', 'caterpie', 1, 1, 3),
      ],
      rewardGold: 2,
      rewardItems: [],
      rewardPokeballs: ['pokeball'],
    };
  }

  if (stage === 1 && subRound === 3) {
    return {
      title: 'Rota 1 — Bando de Pidgey',
      subtitle: 'PvE 1-3 • Dropa Ouro + 1–2 Pokébolas (Poké / Great / rara Ultra)',
      units: [
        makeEnemyUnit('pve_1_3_a', 'rattata', 1, 2, 2),
        makeEnemyUnit('pve_1_3_b', 'rattata', 1, 2, 4),
        makeEnemyUnit('pve_1_3_c', 'pidgey', 1, 0, 1),
        makeEnemyUnit('pve_1_3_d', 'pidgey', 1, 0, 5),
      ],
      rewardGold: 3,
      rewardItems: [],
      rewardPokeballs: ['greatball'],
    };
  }

  if (stage === 2) {
    return {
      title: 'Invasão da Equipe Rocket!',
      subtitle: 'PvE 2-5 • Dropa 1–2 Pokébolas (mín. Great Ball!)',
      units: [
        makeEnemyUnit('pve_2_a', 'ekans', 1, 2, 2),
        makeEnemyUnit('pve_2_b', 'ekans', 1, 2, 4),
        makeEnemyUnit('pve_2_c', 'koffing', 1, 1, 3),
        makeEnemyUnit('pve_2_d', 'rattata', 2, 2, 0),
      ],
      rewardGold: 4,
      rewardItems: [],
      rewardPokeballs: ['greatball'],
    };
  }

  if (stage === 3) {
    return {
      title: 'Lago da Fúria — Gyarados Furioso!',
      subtitle: 'Chefe PvE 3-5 • Dropa 1–2 Pokébolas (Great / Ultra / chance Master!)',
      units: [
        makeEnemyUnit('pve_3_boss', 'boss_gyarados', 2, 1, 3),
        makeEnemyUnit('pve_3_a', 'poliwag', 2, 2, 1),
        makeEnemyUnit('pve_3_b', 'poliwag', 2, 2, 5),
      ],
      rewardGold: 5,
      rewardItems: [],
      rewardPokeballs: ['ultraball'],
    };
  }

  return {
    title: 'Guardiões de Cerulean Cave',
    subtitle: `Chefe PvE ${stage}-5 • Dropa 1–2 Pokébolas (mín. Great · alta chance Ultra/Master!)`,
    units: [
      makeEnemyUnit('pve_boss_1', 'boss_gyarados', 2, 1, 2),
      makeEnemyUnit('pve_boss_2', 'snorlax', 2, 2, 4),
      makeEnemyUnit('pve_boss_3', 'gastly', 2, 0, 3),
    ],
    rewardGold: 6,
    rewardItems: [],
    rewardPokeballs: ['ultraball'],
  };
}

export function generateBotBoard(
  trainer: TrainerProfile,
  stage: number,
  subRound: number,
  availablePool?: Map<string, number>
): UnitInstance[] {
  const roundIndex = stage === 1 ? subRound : 3 + (stage - 2) * 5 + subRound;
  const targetCount = Math.min(10, Math.max(2, trainer.level));
  const maxCostAllowed =
    roundIndex <= 5 ? 2 : roundIndex <= 8 ? 3 : roundIndex <= 12 ? 4 : 5;

  // Working snapshot of remaining shared pool so this bot never over-draws copies!
  const remaining = availablePool ? new Map(availablePool) : null;
  const hasCopies = (speciesId: string, needed = 1) =>
    !remaining || (remaining.get(speciesId) ?? 0) >= needed;

  const chosen: UnitInstance[] = [];
  const usedCoords = new Set<string>();

  for (let i = 0; i < targetCount; i++) {
    const preferredPool = SHOP_POOL_SPECIES.filter(
      (s) =>
        s.cost <= maxCostAllowed &&
        s.types.some((t) => trainer.preferredTypes.includes(t)) &&
        hasCopies(s.id, 1)
    );
    const fallbackPool = SHOP_POOL_SPECIES.filter(
      (s) => s.cost <= maxCostAllowed && hasCopies(s.id, 1)
    );
    const anyAvailable =
      fallbackPool.length > 0
        ? fallbackPool
        : SHOP_POOL_SPECIES.filter((s) => hasCopies(s.id, 1));
    const usePref = preferredPool.length > 0 && Math.random() < 0.72;
    const pool = usePref ? preferredPool : anyAvailable;
    if (pool.length === 0) break;

    const sp = pool[Math.floor(Math.random() * pool.length)];

    // Determine star level based on round progression & actual remaining pool copies!
    let stars: StarLevel = 1;
    const twoStarChance = Math.min(0.8, Math.max(0, (roundIndex - 4) * 0.1));
    const threeStarChance = Math.min(0.24, Math.max(0, (roundIndex - 11) * 0.055));
    const roll = Math.random();
    if (roll < threeStarChance && sp.cost <= 3 && hasCopies(sp.id, 9)) {
      stars = 3;
    } else if (roll < threeStarChance + twoStarChance && hasCopies(sp.id, 3)) {
      stars = 2;
    }

    if (remaining) {
      const usedCopies = stars === 3 ? 9 : stars === 2 ? 3 : 1;
      remaining.set(sp.id, Math.max(0, (remaining.get(sp.id) ?? 0) - usedCopies));
    }

    // Place tanks & melee in rows 2..3 (frontline), ranged carries in rows 0..1 (backline)
    const isFrontlineUnit = sp.role === 'Tanque' || sp.baseStats.range <= 1;
    let row = isFrontlineUnit ? 3 : 0;
    let col = 3;

    let placed = false;
    const preferredRows = isFrontlineUnit ? [3, 2, 1, 0] : [0, 1, 2, 3];
    const colOrder = [3, 2, 4, 1, 5, 0, 6];
    for (const r of preferredRows) {
      for (const c of colOrder) {
        const key = `${r},${c}`;
        if (!usedCoords.has(key)) {
          row = r;
          col = c;
          usedCoords.add(key);
          placed = true;
          break;
        }
      }
      if (placed) break;
    }

    chosen.push(
      makeEnemyUnit(`bot_${trainer.id}_${roundIndex}_${i}`, sp.id, stars, row, col)
    );
  }

  return chosen;
}

export function advanceBotsAfterRound(
  trainers: TrainerProfile[],
  foughtBotId: string | null,
  stage: number
): void {
  const aliveBots = trainers.filter((t) => !t.isPlayer && !t.eliminated);

  // Level up bots smoothly up to Lv 7–10 (some stay lower like Slow Rollers, eco leaders push 9–10!)
  for (const bot of aliveBots) {
    const desiredLevel = Math.min(10, Math.max(2, stage + 2 + (Math.random() < 0.28 ? 1 : 0)));
    if (bot.level < desiredLevel) {
      bot.level = Math.min(10, bot.level + 1);
    }
  }

  // Simulate background matches among bots that didn't fight the player
  const others = aliveBots.filter((b) => b.id !== foughtBotId);
  for (let i = 0; i + 1 < others.length; i += 2) {
    const a = others[i];
    const b = others[i + 1];
    const aWins = Math.random() < 0.5;
    const loser = aWins ? b : a;
    const winner = aWins ? a : b;
    const dmg = Math.max(4, Math.round(stage * 3 + 2 + Math.random() * 5));
    loser.hp = Math.max(0, loser.hp - dmg);
    loser.streak = loser.streak < 0 ? loser.streak - 1 : -1;
    winner.streak = winner.streak > 0 ? winner.streak + 1 : 1;
    if (loser.hp <= 0) {
      loser.eliminated = true;
    }
  }
}
