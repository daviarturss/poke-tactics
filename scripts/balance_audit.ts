import { POKEMON_MAP, getPokemonRole } from '../src/data/pokemon';
import { StarLevel, UnitInstance } from '../src/data/types';
import { WEATHER_LIST } from '../src/data/weather';
import { buildCombatUnit, createCombatState, stepCombat } from '../src/engine/combat';
import { computeActiveSynergies } from '../src/engine/synergies';

interface CompSpec {
  id: string;
  name: string;
  archetype: string;
  units: Array<{ speciesId: string; stars: StarLevel; row: number; col: number }>;
}

function makeBoard(specs: CompSpec['units'], side: 'player' | 'enemy'): UnitInstance[] {
  return specs.map((u, i) => ({
    uid: `${side}_${i}_${u.speciesId}`,
    speciesId: u.speciesId,
    stars: u.stars,
    items: [],
    location: 'board',
    row: side === 'player' ? u.row : 7 - u.row,
    col: side === 'player' ? u.col : 6 - u.col,
    benchIndex: -1,
  }));
}

function boardGoldCost(specs: CompSpec['units']): number {
  return specs.reduce((s, u) => {
    const c = POKEMON_MAP[u.speciesId].cost;
    const mult = u.stars === 1 ? 1 : u.stars === 2 ? 3 : 9;
    return s + c * mult;
  }, 0);
}

// Realistic Endgame Level-8 Comps (~75-100g realistic boards: Cost-1/2 reroll carries at 3★, Cost-4/5 carries at 2★)
const REALISTIC_COMPS: CompSpec[] = [
  {
    id: 'exodia_legendary',
    name: 'Exodia Lendários + Voador (Teto 5g)',
    archetype: 'Lendário / Voador / Dragão',
    units: [
      { speciesId: 'lapras', stars: 2, row: 4, col: 2 },
      { speciesId: 'snorlax', stars: 2, row: 4, col: 4 },
      { speciesId: 'gyarados', stars: 2, row: 4, col: 3 },
      { speciesId: 'moltres', stars: 2, row: 5, col: 2 },
      { speciesId: 'dratini', stars: 2, row: 6, col: 4 },
      { speciesId: 'articuno', stars: 2, row: 7, col: 1 },
      { speciesId: 'zapdos', stars: 2, row: 7, col: 5 },
      { speciesId: 'mewtwo', stars: 2, row: 7, col: 3 },
    ],
  },
  {
    id: 'ice_4_psychic_4',
    name: '4 Gelo + 4 Psíquico + 4 Água',
    archetype: '4 Gelo / 4 Psíquico / 4 Água / 2 Lendário',
    units: [
      { speciesId: 'lapras', stars: 2, row: 4, col: 3 },
      { speciesId: 'slowpoke', stars: 2, row: 4, col: 2 },
      { speciesId: 'squirtle', stars: 2, row: 4, col: 4 },
      { speciesId: 'jynx', stars: 2, row: 6, col: 2 },
      { speciesId: 'shellder', stars: 2, row: 7, col: 1 },
      { speciesId: 'abra', stars: 2, row: 7, col: 4 },
      { speciesId: 'articuno', stars: 2, row: 7, col: 5 },
      { speciesId: 'mewtwo', stars: 2, row: 7, col: 3 },
    ],
  },
  {
    id: 'psychic_6',
    name: '6 Psíquico + Muralha Glacial',
    archetype: '6 Psíquico / 2 Gelo / 2 Água / 1 Normal',
    units: [
      { speciesId: 'slowpoke', stars: 3, row: 4, col: 2 },
      { speciesId: 'lapras', stars: 2, row: 4, col: 3 },
      { speciesId: 'snorlax', stars: 2, row: 4, col: 4 },
      { speciesId: 'jynx', stars: 2, row: 6, col: 2 },
      { speciesId: 'mew', stars: 2, row: 6, col: 4 },
      { speciesId: 'abra', stars: 2, row: 7, col: 1 },
      { speciesId: 'exeggcute', stars: 2, row: 7, col: 5 },
      { speciesId: 'mewtwo', stars: 2, row: 7, col: 3 },
    ],
  },
  {
    id: 'water_6_ice',
    name: '6 Água + 3 Gelo (Spam de PP)',
    archetype: '6 Água / 3 Gelo / 2 Voador',
    units: [
      { speciesId: 'squirtle', stars: 3, row: 4, col: 2 },
      { speciesId: 'lapras', stars: 2, row: 4, col: 3 },
      { speciesId: 'slowpoke', stars: 2, row: 4, col: 4 },
      { speciesId: 'gyarados', stars: 2, row: 4, col: 5 },
      { speciesId: 'poliwag', stars: 3, row: 5, col: 1 },
      { speciesId: 'tentacool', stars: 2, row: 6, col: 2 },
      { speciesId: 'shellder', stars: 2, row: 7, col: 4 },
      { speciesId: 'articuno', stars: 2, row: 7, col: 1 },
    ],
  },
  {
    id: 'poison_6_bug',
    name: '6 Veneno + 3 Inseto (Reroll DoT)',
    archetype: '6 Veneno / 3 Inseto / 2 Grama / 2 Voador',
    units: [
      { speciesId: 'bulbasaur', stars: 3, row: 4, col: 3 },
      { speciesId: 'nidoran', stars: 3, row: 4, col: 2 },
      { speciesId: 'scyther', stars: 2, row: 4, col: 4 },
      { speciesId: 'paras', stars: 2, row: 6, col: 2 },
      { speciesId: 'tentacool', stars: 2, row: 6, col: 4 },
      { speciesId: 'gastly', stars: 2, row: 7, col: 3 },
      { speciesId: 'zubat', stars: 3, row: 7, col: 1 },
      { speciesId: 'venonat', stars: 2, row: 7, col: 5 },
    ],
  },
  {
    id: 'electric_4_fly',
    name: '4 Elétrico + 4 Voador (Ricochete)',
    archetype: '4 Elétrico / 4 Voador / 2 Lendário',
    units: [
      { speciesId: 'voltorb', stars: 3, row: 4, col: 3 },
      { speciesId: 'electabuzz', stars: 2, row: 4, col: 2 },
      { speciesId: 'gyarados', stars: 2, row: 4, col: 4 },
      { speciesId: 'moltres', stars: 2, row: 5, col: 3 },
      { speciesId: 'magnemite', stars: 2, row: 7, col: 2 },
      { speciesId: 'pikachu', stars: 3, row: 7, col: 1 },
      { speciesId: 'aerodactyl', stars: 2, row: 7, col: 4 },
      { speciesId: 'zapdos', stars: 2, row: 7, col: 5 },
    ],
  },
  {
    id: 'fire_4_fly',
    name: '4 Fogo + 4 Voador (Charizard 3★ + Moltres)',
    archetype: '4 Fogo / 4 Voador / 2 Lendário / 1 Normal',
    units: [
      { speciesId: 'snorlax', stars: 2, row: 4, col: 3 },
      { speciesId: 'growlithe', stars: 2, row: 4, col: 2 },
      { speciesId: 'moltres', stars: 2, row: 4, col: 4 },
      { speciesId: 'gyarados', stars: 2, row: 4, col: 5 },
      { speciesId: 'charmander', stars: 3, row: 6, col: 3 },
      { speciesId: 'vulpix', stars: 3, row: 7, col: 1 },
      { speciesId: 'aerodactyl', stars: 2, row: 7, col: 4 },
      { speciesId: 'zapdos', stars: 2, row: 7, col: 5 },
    ],
  },
  {
    id: 'rock_4_ground_fight',
    name: '4 Pedra + 3 Terra + 3 Lutador (Muralha)',
    archetype: '4 Pedra / 3 Terra / 3 Lutador / 2 Água',
    units: [
      { speciesId: 'geodude', stars: 3, row: 4, col: 3 },
      { speciesId: 'rhyhorn', stars: 3, row: 4, col: 2 },
      { speciesId: 'nidoran', stars: 3, row: 4, col: 4 },
      { speciesId: 'machop', stars: 2, row: 4, col: 5 },
      { speciesId: 'poliwag', stars: 3, row: 4, col: 1 },
      { speciesId: 'mankey', stars: 2, row: 5, col: 3 },
      { speciesId: 'omanyte', stars: 2, row: 7, col: 2 },
      { speciesId: 'aerodactyl', stars: 2, row: 7, col: 4 },
    ],
  },
  {
    id: 'grass_3_bug_3_poison',
    name: '3 Grama + 3 Inseto + 4 Veneno (Sustentação)',
    archetype: '3 Grama / 3 Inseto / 4 Veneno / 2 Psíquico',
    units: [
      { speciesId: 'bulbasaur', stars: 3, row: 4, col: 3 },
      { speciesId: 'scyther', stars: 2, row: 4, col: 2 },
      { speciesId: 'snorlax', stars: 2, row: 4, col: 4 },
      { speciesId: 'paras', stars: 3, row: 6, col: 2 },
      { speciesId: 'mew', stars: 2, row: 6, col: 4 },
      { speciesId: 'gastly', stars: 2, row: 7, col: 3 },
      { speciesId: 'exeggcute', stars: 3, row: 7, col: 1 },
      { speciesId: 'venonat', stars: 3, row: 7, col: 5 },
    ],
  },
  {
    id: 'dragon_fly_flex',
    name: 'Dragão + 4 Voador + 2 Elétrico (Flex)',
    archetype: '1 Dragão / 4 Voador / 2 Elétrico / 1 Normal',
    units: [
      { speciesId: 'snorlax', stars: 2, row: 4, col: 3 },
      { speciesId: 'voltorb', stars: 3, row: 4, col: 2 },
      { speciesId: 'gyarados', stars: 2, row: 4, col: 4 },
      { speciesId: 'scyther', stars: 2, row: 4, col: 5 },
      { speciesId: 'dratini', stars: 2, row: 6, col: 3 },
      { speciesId: 'aerodactyl', stars: 2, row: 7, col: 1 },
      { speciesId: 'zapdos', stars: 2, row: 7, col: 5 },
      { speciesId: 'mew', stars: 2, row: 7, col: 3 },
    ],
  },
];

function analyzeCompMath(comp: CompSpec, starOverride?: StarLevel) {
  const unitsSpec = starOverride
    ? comp.units.map((u) => ({ ...u, stars: starOverride }))
    : comp.units;
  const insts = makeBoard(unitsSpec, 'player');
  const syns = computeActiveSynergies(insts);
  const built = insts.map((u) => buildCombatUnit(u, 'player', syns));

  let totalHp = 0;
  let totalShield = 0;
  let totalEffectiveHp = 0;
  let totalBasicDps = 0;
  let totalSkillBurst = 0;
  let totalEstSkillDps = 0;

  for (const u of built) {
    const sp = POKEMON_MAP[u.speciesId];
    const sk = sp.skill;
    totalHp += u.maxHp;
    totalShield += u.shield;
    totalEffectiveHp += (u.maxHp + u.shield) * (1 + u.armor / 100);

    const critMult = 1 + u.critChance * 0.45;
    const electricBounceMult =
      u.electricBounceCount === 1 ? 1.6 : u.electricBounceCount >= 3 ? 3.1 : 1.0;
    const basicDps = u.atk * u.attackSpeed * critMult * electricBounceMult;
    totalBasicDps += basicDps;

    const starScale = u.stars === 1 ? 1 : u.stars === 2 ? 1.45 : 2.15;
    const skillRaw = sk.basePower * starScale * (u.ap / 100) * sk.apScale;
    const avgTargets =
      sk.targetMode === 'global'
        ? 6
        : sk.targetMode === 'aoe' || sk.targetMode === 'shield_aoe' || sk.targetMode === 'self_heal_aoe'
        ? (sk.radius ?? 1) >= 2
          ? 3.8
          : 2.3
        : sk.targetMode === 'chain'
        ? sk.chainCount ?? 2
        : 1 * electricBounceMult;
    const burst = skillRaw * avgTargets;
    totalSkillBurst += burst;

    const manaPerSec = u.attackSpeed * 12 + u.manaPerSec + (getPokemonRole(u.speciesId) === 'Tanque' ? 6 : 2);
    const castCycle = Math.max(2.0, u.maxMana / Math.max(1, manaPerSec));
    totalEstSkillDps += burst / castCycle;
  }

  const activeSynStr = syns
    .filter((s) => s.activeTierIndex >= 0)
    .map((s) => `${s.count} ${s.type}`)
    .join(', ');

  return {
    goldCost: boardGoldCost(unitsSpec),
    totalHp: Math.round(totalHp),
    totalShield: Math.round(totalShield),
    totalEffectiveHp: Math.round(totalEffectiveHp),
    totalBasicDps: Math.round(totalBasicDps),
    totalEstSkillDps: Math.round(totalEstSkillDps),
    totalTheoreticalDps: Math.round(totalBasicDps + totalEstSkillDps),
    totalSkillBurst: Math.round(totalSkillBurst),
    activeSynStr,
  };
}

function runTournament(comps: CompSpec[], roundsPerSide = 10, useRandomWeather = false) {
  const stats = new Map<
    string,
    { wins: number; games: number; totalDmg: number; totalDur: number; overtimeGames: number; realDpsSum: number; maxDmg: number }
  >();
  for (const c of comps) {
    stats.set(c.id, { wins: 0, games: 0, totalDmg: 0, totalDur: 0, overtimeGames: 0, realDpsSum: 0, maxDmg: 0 });
  }

  const sim = (A: CompSpec, B: CompSpec, weatherIdx: number) => {
    const w = useRandomWeather ? WEATHER_LIST[weatherIdx % WEATHER_LIST.length] : null;
    const state = createCombatState(makeBoard(A.units, 'player'), makeBoard(B.units, 'enemy'), false, B.name, '', w);
    while (!state.finished && state.elapsed < 50) stepCombat(state, 0.05);
    const dmgA = state.units.filter((u) => u.team === 'player').reduce((s, u) => s + u.damageDealt, 0);
    const dmgB = state.units.filter((u) => u.team === 'enemy').reduce((s, u) => s + u.damageDealt, 0);
    return { winner: state.winner === 'player' ? 'A' : 'B', dur: state.elapsed, dmgA, dmgB, ot: state.elapsed >= 25 };
  };

  for (let i = 0; i < comps.length; i++) {
    for (let j = i + 1; j < comps.length; j++) {
      const A = comps[i];
      const B = comps[j];
      const sA = stats.get(A.id)!;
      const sB = stats.get(B.id)!;
      for (let r = 0; r < roundsPerSide; r++) {
        for (const [first, second, s1, s2] of [
          [A, B, sA, sB],
          [B, A, sB, sA],
        ] as const) {
          const res = sim(first, second, r);
          s1.games++;
          s2.games++;
          if (res.winner === 'A') s1.wins++;
          else s2.wins++;
          s1.totalDmg += res.dmgA;
          s2.totalDmg += res.dmgB;
          s1.totalDur += res.dur;
          s2.totalDur += res.dur;
          s1.realDpsSum += res.dmgA / Math.max(0.5, res.dur);
          s2.realDpsSum += res.dmgB / Math.max(0.5, res.dur);
          s1.maxDmg = Math.max(s1.maxDmg, res.dmgA);
          s2.maxDmg = Math.max(s2.maxDmg, res.dmgB);
          if (res.ot) {
            s1.overtimeGames++;
            s2.overtimeGames++;
          }
        }
      }
    }
  }

  return comps
    .map((c) => {
      const m = analyzeCompMath(c);
      const st = stats.get(c.id)!;
      return {
        name: c.name,
        goldCost: m.goldCost,
        synergies: m.activeSynStr,
        winRate: Number(((st.wins / st.games) * 100).toFixed(1)),
        avgRealDps: Math.round(st.realDpsSum / st.games),
        maxFightDmg: Math.round(st.maxDmg),
        avgDur: Number((st.totalDur / st.games).toFixed(1)),
        overtimePct: Math.round((st.overtimeGames / st.games) * 100),
        eHp: m.totalEffectiveHp,
        theoDps: m.totalTheoreticalDps,
        burst: m.totalSkillBurst,
      };
    })
    .sort((a, b) => b.winRate - a.winRate);
}

const equal2Comps = REALISTIC_COMPS.map((c) => ({
  ...c,
  units: c.units.map((u) => ({ ...u, stars: 2 as StarLevel })),
}));

console.log('=== 1. REALISTIC ENDGAME WITH ALL 6 EQUALIZED WEATHERS (1,080 BATTLES) ===');
console.log(JSON.stringify(runTournament(REALISTIC_COMPS, 12, true), null, 2));

console.log('=== 2. EQUAL 2★ SYNERGY BENCHMARK WITH ALL 6 WEATHERS (1,080 BATTLES) ===');
console.log(JSON.stringify(runTournament(equal2Comps, 12, true), null, 2));

console.log('=== 3. ABSOLUTE THEORETICAL CEILING (FULL 3★ EXODIA) ===');
console.log(JSON.stringify(analyzeCompMath(REALISTIC_COMPS[0], 3), null, 2));
