import { getPokemonTypes } from '../data/pokemon';
import { SYNERGY_LIST } from '../data/synergies';
import { ActiveSynergy, CombatUnit, PokeType, StarLevel } from '../data/types';

export function computeActiveSynergies(
  units: Array<{ speciesId: string; stars: StarLevel }>
): ActiveSynergy[] {
  // Unique species on board; if duplicates exist, take the highest star stage
  const highestBySpecies = new Map<string, StarLevel>();
  for (const u of units) {
    const prev = highestBySpecies.get(u.speciesId);
    if (!prev || u.stars > prev) {
      highestBySpecies.set(u.speciesId, u.stars);
    }
  }

  const counts = new Map<PokeType, number>();
  for (const [spId, stars] of highestBySpecies) {
    const types = getPokemonTypes(spId, stars);
    for (const t of types) {
      counts.set(t, (counts.get(t) ?? 0) + 1);
    }
  }

  const results: ActiveSynergy[] = [];

  for (const def of SYNERGY_LIST) {
    const count = counts.get(def.type) ?? 0;
    if (count === 0) continue;

    let activeTierIndex = -1;
    let nextThreshold: number | null = null;

    for (let i = 0; i < def.tiers.length; i++) {
      if (count >= def.tiers[i].count) {
        activeTierIndex = i;
      } else if (nextThreshold === null) {
        nextThreshold = def.tiers[i].count;
      }
    }

    results.push({
      type: def.type,
      count,
      activeTierIndex,
      nextThreshold,
      def,
    });
  }

  // Sort: active synergies first (highest tier), then inactive by count descending
  results.sort((a, b) => {
    const aActive = a.activeTierIndex >= 0 ? 1 : 0;
    const bActive = b.activeTierIndex >= 0 ? 1 : 0;
    if (aActive !== bActive) return bActive - aActive;
    if (a.activeTierIndex !== b.activeTierIndex) {
      return b.activeTierIndex - a.activeTierIndex;
    }
    return b.count - a.count;
  });

  return results;
}

export function applySynergiesToCombatUnit(
  unit: CombatUnit,
  synergies: ActiveSynergy[]
): void {
  const hasType = (t: PokeType) => unit.types.includes(t);
  const inFrontTwoRows =
    unit.team === 'player' ? unit.row === 4 || unit.row === 5 : unit.row === 2 || unit.row === 3;
  const inBackTwoRows =
    unit.team === 'player' ? unit.row === 6 || unit.row === 7 : unit.row === 0 || unit.row === 1;

  for (const syn of synergies) {
    if (syn.activeTierIndex < 0) continue;
    const tier = syn.activeTierIndex; // 0, 1, 2

    switch (syn.type) {
      case 'Fogo':
        if (hasType('Fogo')) {
          unit.ap += tier === 0 ? 24 : 58;
          unit.burnOnHit = Math.max(unit.burnOnHit, tier === 0 ? 22 : 48);
          if (tier >= 1) {
            const hpBonus = Math.round(unit.maxHp * 0.14);
            unit.maxHp += hpBonus;
            unit.hp += hpBonus;
          }
        }
        break;
      case 'Água':
        if (tier === 0 && hasType('Água')) {
          unit.manaPerSec += 3.5;
        } else if (tier === 1) {
          unit.manaPerSec += hasType('Água') ? 7 : 1.5;
          if (hasType('Água')) unit.ap += 12;
        } else if (tier >= 2) {
          unit.manaPerSec += hasType('Água') ? 11 : 3;
          if (hasType('Água')) {
            unit.ap += 26;
            unit.shield += 110;
          }
        }
        break;
      case 'Gelo':
        if (hasType('Gelo')) {
          unit.shield += tier === 0 ? 75 : tier === 1 ? 135 : 205;
          unit.armor += tier === 0 ? 8 : tier === 1 ? 15 : 22;
          unit.ap += tier === 0 ? 8 : tier === 1 ? 16 : 26;
        }
        break;
      case 'Grama':
        if (hasType('Grama')) {
          const hpBonus = Math.round(unit.maxHp * (tier === 0 ? 0.1 : 0.22));
          unit.maxHp += hpBonus;
          unit.hp += hpBonus;
          if (tier >= 1) unit.armor += 12;
          const pct = tier === 0 ? 0.0125 : 0.025;
          unit.regenPerSec += unit.maxHp * pct;
        }
        break;
      case 'Elétrico':
        if (hasType('Elétrico')) {
          if (tier === 0) {
            unit.attackSpeed *= 1.16;
            unit.electricBounceCount = 1;
            unit.electricBounceDecay = 0.65;
            unit.shield += 80;
          } else {
            unit.attackSpeed *= 1.3;
            unit.electricBounceCount = 3;
            unit.electricBounceDecay = 0.9;
            unit.shield += 165;
          }
        }
        break;
      case 'Veneno':
        if (hasType('Veneno')) {
          unit.poisonOnHit += tier === 0 ? 1 : tier === 1 ? 2 : 3;
          const hpBonus = Math.round(unit.maxHp * (tier === 0 ? 0.06 : tier === 1 ? 0.12 : 0.18));
          unit.maxHp += hpBonus;
          unit.hp += hpBonus;
          if (tier === 1) {
            unit.ap += 12;
          } else if (tier >= 2) {
            unit.ap += 22;
            unit.armor += 10;
          }
        }
        break;
      case 'Voador':
        if (hasType('Voador')) {
          unit.dodgeChance = Math.min(0.6, unit.dodgeChance + (tier === 0 ? 0.15 : tier === 1 ? 0.3 : 0.45));
          unit.attackSpeed *= tier === 0 ? 1.14 : tier === 1 ? 1.28 : 1.46;
          unit.shield += tier === 0 ? 60 : tier === 1 ? 135 : 230;
        }
        break;
      case 'Psíquico':
        // Positional Synergy: strengthens the back 2 rows!
        if (inBackTwoRows) {
          unit.shield += tier === 0 ? 65 : tier === 1 ? 125 : 225;
          unit.ap += tier === 0 ? 20 : tier === 1 ? 42 : 85;
          if (tier >= 2) {
            unit.manaPerSec += 4;
          }
        }
        break;
      case 'Pedra':
        // Positional Synergy: strengthens the front 2 rows with Armor + Rock Shield!
        if (inFrontTwoRows) {
          unit.armor += tier === 0 ? 18 : 36;
          unit.shield += tier === 0 ? 120 : 240;
          unit.frontlineGuardTimer = Math.max(unit.frontlineGuardTimer, 7);
          unit.aggroPriority += 1.5;
        }
        if (tier >= 1 && hasType('Pedra')) {
          unit.atk = Math.round(unit.atk * 1.22);
        }
        break;
      case 'Terra':
        if (hasType('Terra')) {
          const hpBonus = Math.round(unit.maxHp * (tier === 0 ? 0.14 : 0.26));
          unit.maxHp += hpBonus;
          unit.hp += hpBonus;
          unit.armor += tier === 0 ? 14 : 28;
          unit.atk += tier === 0 ? 14 : 28;
        }
        break;
      case 'Lutador':
        // Positional Synergy: strengthens the front 2 rows with Armor, HP, and ATK!
        if (inFrontTwoRows) {
          unit.armor += tier === 0 ? 16 : 30;
          unit.atk += tier === 0 ? 15 : 28;
          const hpBonus = tier === 0 ? 105 : 210;
          unit.maxHp += hpBonus;
          unit.hp += hpBonus;
          unit.frontlineGuardTimer = Math.max(unit.frontlineGuardTimer, 7);
          unit.aggroPriority += 1.2;
        }
        break;
      case 'Inseto':
        if (hasType('Inseto')) {
          unit.attackSpeed *= tier === 0 ? 1.18 : 1.32;
          unit.lifesteal += tier === 0 ? 0.08 : 0.15;
          unit.critChance = Math.min(0.75, unit.critChance + (tier === 0 ? 0.12 : 0.24));
          const hpBonus = Math.round(unit.maxHp * (tier === 0 ? 0.1 : 0.2));
          unit.maxHp += hpBonus;
          unit.hp += hpBonus;
          if (tier >= 1) unit.armor += 12;
        }
        break;
      case 'Dragão':
        if (hasType('Dragão')) {
          const hpBonus = Math.round(unit.maxHp * 0.16);
          unit.maxHp += hpBonus;
          unit.hp += hpBonus;
          unit.armor += 26;
          unit.ap = Math.round(unit.ap * 1.28);
        }
        break;
      case 'Normal':
        if (hasType('Normal')) {
          const hpBonus = Math.round(unit.maxHp * 0.15);
          unit.maxHp += hpBonus;
          unit.hp += hpBonus;
          unit.armor += 10;
        }
        break;
      case 'Lendário':
        if (hasType('Lendário')) {
          const mult = tier === 0 ? 1.1 : tier === 1 ? 1.2 : 1.35;
          unit.maxHp = Math.round(unit.maxHp * mult);
          unit.hp = unit.maxHp;
          unit.atk = Math.round(unit.atk * mult);
          unit.ap = Math.round(unit.ap * mult);
        }
        break;
    }
  }
}
