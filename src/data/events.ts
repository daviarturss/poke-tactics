import { CombatUnit, PokeballKind } from './types';

export interface GymBadgeEventDef {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  instantGold?: number;
  instantPokeball?: PokeballKind;
  shiftWeather?: boolean;
  applyToPlayerUnit?: (u: CombatUnit) => void;
}

export const GYM_BADGE_EVENTS: GymBadgeEventDef[] = [
  {
    id: 'boulder_badge',
    name: 'Insígnia da Rocha',
    icon: '⛰️',
    color: '#d97706',
    description: 'Todo o seu time recebe +5 Armadura e +28 HP permanentemente.',
    applyToPlayerUnit: (u) => {
      u.armor += 5;
      u.maxHp += 28;
      u.hp += 28;
    },
  },
  {
    id: 'cascade_badge',
    name: 'Insígnia da Cascata',
    icon: '💧',
    color: '#38bdf8',
    description: 'Seus Pokémon iniciam cada combate com +7 PP inicial.',
    applyToPlayerUnit: (u) => {
      u.mana = Math.min(u.maxMana, u.mana + 7);
    },
  },
  {
    id: 'thunder_badge',
    name: 'Insígnia do Trovão',
    icon: '⚡',
    color: '#facc15',
    description: 'Todo o seu time ganha +15% Velocidade de Ataque e +8% Chance de Crítico.',
    applyToPlayerUnit: (u) => {
      u.attackSpeed *= 1.15;
      u.critChance = Math.min(0.65, u.critChance + 0.08);
    },
  },
  {
    id: 'rainbow_badge',
    name: 'Insígnia do Arco-Íris',
    icon: '🌿',
    color: '#4ade80',
    description: 'Todo o seu time regenera +5 HP/s durante as batalhas.',
    applyToPlayerUnit: (u) => {
      u.regenPerSec += 5;
    },
  },
  {
    id: 'soul_badge',
    name: 'Insígnia da Alma',
    icon: '🔵',
    color: '#60a5fa',
    description: 'Receba imediatamente 1× Great Ball e +4 Ouro!',
    instantGold: 4,
    instantPokeball: 'greatball',
  },
  {
    id: 'marsh_badge',
    name: 'Insígnia do Pântano',
    icon: '🔮',
    color: '#ec4899',
    description: 'Todo o seu time recebe +8 Poder de Habilidade (AP).',
    applyToPlayerUnit: (u) => {
      u.ap += 8;
    },
  },
  {
    id: 'volcano_badge',
    name: 'Insígnia do Vulcão',
    icon: '🔥',
    color: '#f97316',
    description: 'Todo o seu time ganha +4 ATK e +5 AP permanentemente.',
    applyToPlayerUnit: (u) => {
      u.atk += 4;
      u.ap += 5;
    },
  },
  {
    id: 'earth_badge',
    name: 'Insígnia da Terra',
    icon: '⚫',
    color: '#a855f7',
    description: 'Receba imediatamente 1× Ultra Ball (Duplicador de Pokémon)!',
    instantPokeball: 'ultraball',
  },
  {
    id: 'weather_shift',
    name: 'Mudança Climática',
    icon: '🌦️',
    color: '#67e8f9',
    description: 'Altera o Clima da Arena para um novo clima sorteado e concede +5 Ouro!',
    instantGold: 5,
    shiftWeather: true,
  },
  {
    id: 'shiny_relic',
    name: 'Relíquia Brilhante',
    icon: '✨',
    color: '#facc15',
    description: 'Ultrarraro! Receba 1× Amuleto Shiny (torna qualquer Pokémon aliado Shiny!) + 3 Ouro.',
    instantPokeball: 'shiny_charm',
    instantGold: 3,
  },
];

export const GYM_BADGE_MAP: Record<string, GymBadgeEventDef> = Object.fromEntries(
  GYM_BADGE_EVENTS.map((b) => [b.id, b])
);

export function rollStageBadgeChoices(
  ownedIds: string[],
  allowShinyRelic = false,
  stage = 2
): GymBadgeEventDef[] {
  const includeShinyRelic =
    allowShinyRelic && stage >= 3 && Math.random() < (stage >= 4 ? 0.2 : 0.12);
  const pool = GYM_BADGE_EVENTS.filter((b) => {
    if (b.id === 'shiny_relic') return false;
    return !ownedIds.includes(b.id);
  });
  const copy = [...pool];
  const picks: GymBadgeEventDef[] = [];

  if (includeShinyRelic) {
    const relic = GYM_BADGE_MAP['shiny_relic'];
    if (relic) picks.push(relic);
  }

  while (picks.length < 3 && copy.length > 0) {
    const idx = Math.floor(Math.random() * copy.length);
    picks.push(copy.splice(idx, 1)[0]);
  }
  return picks.sort(() => Math.random() - 0.5);
}
