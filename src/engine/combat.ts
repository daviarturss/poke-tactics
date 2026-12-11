import { GYM_BADGE_MAP } from '../data/events';
import { HELD_ITEM_MAP } from '../data/items';
import { getPokemonRole, getPokemonStage, getPokemonTypes, POKEMON_MAP } from '../data/pokemon';
import {
  ActiveSynergy,
  CombatState,
  CombatUnit,
  CutInEvent,
  UnitInstance,
  VfxStyle,
} from '../data/types';
import { applyWeatherToUnit, WeatherDef } from '../data/weather';
import { findNextStepToward, hexDistance, hexKey, PLAYER_START_ROW } from './hex';
import { applySynergiesToCombatUnit, computeActiveSynergies } from './synergies';

export type SfxKind =
  | 'buy'
  | 'sell'
  | 'reroll'
  | 'evolve'
  | 'pokeball'
  | 'loot_pokeball'
  | 'loot_greatball'
  | 'loot_ultraball'
  | 'loot_masterball'
  | 'loot_shiny_charm'
  | 'shiny_sparkle'
  | 'level_up'
  | 'hit'
  | 'skill'
  | 'victory'
  | 'defeat'
  | 'click';

export interface CombatCallbacks {
  onCutIn?: (ev: CutInEvent) => void;
  onSfx?: (sfx: SfxKind) => void;
}

let fxCounter = 1;
function nextFxId(prefix: string): string {
  return `${prefix}_${fxCounter++}`;
}

export function buildCombatUnit(
  inst: UnitInstance,
  team: 'player' | 'enemy',
  synergies: ActiveSynergy[]
): CombatUnit {
  const sp = POKEMON_MAP[inst.speciesId];
  const stage = getPokemonStage(inst.speciesId, inst.stars);

  const hpMult = inst.stars === 1 ? 1 : inst.stars === 2 ? 1.7 : 2.65;
  const atkMult = inst.stars === 1 ? 1 : inst.stars === 2 ? 1.5 : 2.2;

  let maxHp = Math.round(sp.baseStats.hp * hpMult);
  let atk = Math.round(sp.baseStats.atk * atkMult);
  let ap = sp.baseStats.ap + (inst.stars - 1) * 10;
  let armor = sp.baseStats.armor + (inst.stars - 1) * 4;
  let attackSpeed = sp.baseStats.attackSpeed;
  let startMana = sp.baseStats.startMana;
  let regenPerSec = 0;
  let lifesteal = 0;
  let focusSashReady = false;

  for (const itemId of inst.items) {
    const item = HELD_ITEM_MAP[itemId];
    if (!item) continue;
    if (item.bonuses.hp) maxHp += item.bonuses.hp;
    if (item.bonuses.atk) atk += item.bonuses.atk;
    if (item.bonuses.ap) ap += item.bonuses.ap;
    if (item.bonuses.armor) armor += item.bonuses.armor;
    if (item.bonuses.attackSpeed) attackSpeed *= 1 + item.bonuses.attackSpeed;
    if (item.bonuses.startMana) startMana += item.bonuses.startMana;
    if (item.bonuses.regenPerSec) regenPerSec += item.bonuses.regenPerSec;
    if (item.bonuses.lifesteal) lifesteal += item.bonuses.lifesteal;
    if (item.bonuses.surviveFatalOnce) focusSashReady = true;
  }

  const role = getPokemonRole(inst.speciesId);
  const isFrontline =
    (team === 'player' && (inst.row === PLAYER_START_ROW || inst.row === PLAYER_START_ROW + 1)) ||
    (team === 'enemy' && (inst.row === PLAYER_START_ROW - 1 || inst.row === PLAYER_START_ROW - 2));

  // No free automatic stat buff just for standing on a tile:
  // Frontline stat bonuses come strictly from positional Synergies (Lutador / Pedra)!
  // Natural tanking comes from proximity, higher base HP/Armor, and taking hits first.
  const aggroPriority = role === 'Tanque' ? 1.0 : role === 'Lutador' ? 0.5 : 0;

  const unit: CombatUnit = {
    uid: inst.uid,
    speciesId: inst.speciesId,
    team,
    stars: inst.stars,
    name: stage.name,
    dexId: stage.dexId,
    shiny: Boolean(inst.isShiny || stage.shiny),
    types: [...getPokemonTypes(inst.speciesId, inst.stars)],
    items: [...inst.items],
    row: inst.row,
    col: inst.col,
    x: inst.col,
    y: inst.row,
    hp: maxHp,
    maxHp,
    shield: 0,
    mana: Math.min(sp.baseStats.maxMana, startMana),
    maxMana: sp.baseStats.maxMana,
    atk,
    ap,
    armor,
    attackSpeed,
    range: sp.baseStats.range,
    isFrontline,
    aggroPriority,
    frontlineGuardTimer: 0,
    critChance: role === 'Tanque' ? 0.05 : role === 'Atirador' ? 0.24 : role === 'Lutador' ? 0.2 : 0.14,
    dodgeChance: 0,
    lifesteal,
    regenPerSec,
    manaPerSec: 0,
    burnOnHit: 0,
    poisonOnHit: 0,
    electricBounceCount: 0,
    electricBounceDecay: 0.55,
    focusSashReady,
    attackCooldown: 0.25 + Math.random() * 0.2,
    moveCooldown: 0,
    stunTimer: 0,
    rootTimer: 0,
    poisonStacks: 0,
    poisonTickTimer: 0.85,
    lastPoisonerUid: null,
    burnTimer: 0,
    burnDps: 0,
    regenTimer: 1,
    castFlash: 0,
    hitFlash: 0,
    lungeTimer: 0,
    lungeTargetX: inst.col,
    lungeTargetY: inst.row,
    animState: 'idle',
    animTimer: 0,
    animDuration: 0,
    attackKind: sp.baseStats.range > 1 ? 'ranged' : 'melee',
    walkCycle: 0,
    facing: team === 'player' ? -1 : 1,
    alive: true,
    damageDealt: 0,
  };

  applySynergiesToCombatUnit(unit, synergies);
  return unit;
}

export function createCombatState(
  playerUnits: UnitInstance[],
  enemyUnits: UnitInstance[],
  isPve: boolean,
  opponentName: string,
  opponentSubtitle: string,
  weather: WeatherDef | null = null,
  playerBadgeIds: string[] = []
): CombatState {
  const playerSynergies = computeActiveSynergies(playerUnits);
  const enemySynergies = isPve ? [] : computeActiveSynergies(enemyUnits);

  const builtPlayers = playerUnits.map((u) => {
    const cu = buildCombatUnit(u, 'player', playerSynergies);
    applyWeatherToUnit(cu, weather);
    for (const badgeId of playerBadgeIds) {
      GYM_BADGE_MAP[badgeId]?.applyToPlayerUnit?.(cu);
    }
    return cu;
  });

  const builtEnemies = enemyUnits.map((u) => {
    const cu = buildCombatUnit(u, 'enemy', enemySynergies);
    applyWeatherToUnit(cu, weather);
    return cu;
  });

  const units: CombatUnit[] = [...builtPlayers, ...builtEnemies];
  const state: CombatState = {
    isPve,
    opponentName,
    opponentSubtitle,
    units,
    projectiles: [],
    floatingTexts: [],
    rings: [],
    vfxQueue: [],
    elapsed: 0,
    maxDuration: 50,
    finished: false,
    winner: null,
    playerSynergies,
    enemySynergies,
  };

  // Emit signature 3D activation animations for active synergies at battle start!
  const emitTeamSynergyVfx = (teamUnits: CombatUnit[], syns: ActiveSynergy[]) => {
    const activeTypes = new Set(syns.filter((s) => s.activeTierIndex >= 0).map((s) => s.type));
    for (const u of teamUnits) {
      const inFrontTwo = u.team === 'player' ? u.row === 4 || u.row === 5 : u.row === 2 || u.row === 3;
      const inBackTwo = u.team === 'player' ? u.row === 6 || u.row === 7 : u.row === 0 || u.row === 1;

      if (activeTypes.has('Gelo') && u.types.includes('Gelo')) {
        emitVfx(state, 'frost_barrier', u.x, u.y, u.x, u.y, '#67e8f9', 1.0, 1.1);
      } else if (activeTypes.has('Terra') && u.types.includes('Terra')) {
        emitVfx(state, 'earth_spike', u.x, u.y, u.x, u.y, '#ca8a04', 0.9, 0.9);
      } else if (activeTypes.has('Inseto') && u.types.includes('Inseto')) {
        emitVfx(state, 'bug_swarm', u.x, u.y, u.x, u.y, '#84cc16', 0.9, 0.9);
      } else if ((activeTypes.has('Pedra') || activeTypes.has('Lutador')) && inFrontTwo) {
        emitVfx(state, 'shield_dome', u.x, u.y, u.x, u.y, '#f59e0b', 0.85, 0.85);
      } else if (activeTypes.has('Psíquico') && inBackTwo) {
        emitVfx(state, 'shield_dome', u.x, u.y, u.x, u.y, '#ec4899', 0.85, 0.85);
      }
    }
  };
  emitTeamSynergyVfx(builtPlayers, playerSynergies);
  emitTeamSynergyVfx(builtEnemies, enemySynergies);

  return state;
}

function emitVfx(
  combat: CombatState,
  style: VfxStyle,
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  color: string,
  radius = 1,
  intensity = 1
): void {
  combat.vfxQueue.push({
    id: nextFxId('vfx'),
    style,
    fromX,
    fromY,
    toX,
    toY,
    color,
    radius,
    intensity,
  });
}

function resolveSkillVfxStyle(speciesId: string): VfxStyle {
  switch (speciesId) {
    case 'pikachu':
      return 'lightning';
    case 'voltorb':
    case 'electabuzz':
      return 'static_pulse';
    case 'magnemite':
      return 'electric_laser';
    case 'zapdos':
      return 'sky_thunder';
    case 'charmander':
    case 'vulpix':
      return 'flamethrower';
    case 'growlithe':
      return 'fire_burst';
    case 'moltres':
      return 'phoenix_blessing';
    case 'poliwag':
    case 'tentacool':
      return 'bubble_stream';
    case 'squirtle':
    case 'omanyte':
    case 'gyarados':
    case 'boss_gyarados':
      return 'water_splash';
    case 'shellder':
      return 'icicle_barrage';
    case 'articuno':
    case 'lapras':
    case 'jynx':
      return 'ice_storm';
    case 'bulbasaur':
      return 'vine_snare';
    case 'paras':
      return 'pollen_bloom';
    case 'venonat':
      return 'bug_swarm';
    case 'exeggcute':
      return 'solar_beam';
    case 'abra':
    case 'slowpoke':
    case 'mew':
    case 'mewtwo':
      return 'psychic_wave';
    case 'gastly':
      return 'shadow_blast';
    case 'rhyhorn':
      return 'earth_spike';
    case 'geodude':
    case 'snorlax':
      return 'rock_quake';
    case 'machop':
    case 'mankey':
    case 'scyther':
    case 'aerodactyl':
    case 'pidgey':
    case 'rattata':
      return 'cross_slash';
    case 'dratini':
      return 'meteor';
    case 'zubat':
      return 'poison_dart';
    case 'nidoran':
    case 'ekans':
    case 'koffing':
    case 'caterpie':
      return 'poison_burst';
    default:
      return 'psychic_wave';
  }
}

function triggerElectricRicochet(
  combat: CombatState,
  attacker: CombatUnit,
  initialTarget: CombatUnit,
  baseDamage: number,
  isMagic: boolean
): void {
  if (attacker.electricBounceCount <= 0 || baseDamage <= 0) return;

  const hitIds = new Set<string>([initialTarget.uid]);
  let origin = initialTarget;
  // At tier 1 (count=1): 55%. At tier 2 (count=3): 80% -> 65% -> 50%
  const decaySteps =
    attacker.electricBounceCount >= 3
      ? [0.8, 0.65, 0.5]
      : [attacker.electricBounceDecay];

  for (let hop = 0; hop < decaySteps.length; hop++) {
    const next = combat.units
      .filter(
        (o) =>
          o.alive &&
          o.team !== attacker.team &&
          !hitIds.has(o.uid) &&
          hexDistance({ row: origin.row, col: origin.col }, { row: o.row, col: o.col }) <= 2
      )
      .sort(
        (a, b) =>
          hexDistance({ row: origin.row, col: origin.col }, { row: a.row, col: a.col }) -
          hexDistance({ row: origin.row, col: origin.col }, { row: b.row, col: b.col })
      )[0];

    if (!next) break;
    hitIds.add(next.uid);

    const hopDmg = Math.max(8, Math.round(baseDamage * decaySteps[hop]));
    emitVfx(
      combat,
      'lightning',
      origin.x,
      origin.y,
      next.x,
      next.y,
      '#fde047',
      0.7,
      0.85
    );
    dealDamage(combat, attacker, next, hopDmg, isMagic, '#fde047', false);
    origin = next;
  }
}

function addFloatingText(
  combat: CombatState,
  col: number,
  row: number,
  text: string,
  color: string,
  big = false
): void {
  combat.floatingTexts.push({
    id: nextFxId('ft'),
    x: col + (Math.random() - 0.5) * 0.25,
    y: row - 0.2,
    text,
    color,
    life: 1,
    big,
  });
}

function dealDamage(
  combat: CombatState,
  attacker: CombatUnit | null,
  target: CombatUnit,
  rawDamage: number,
  isMagic: boolean,
  color?: string,
  canCrit = false,
  textPrefix?: string
): number {
  if (!target.alive) return 0;

  let isCrit = false;
  let adjustedRaw = rawDamage;
  if (canCrit && attacker && Math.random() < attacker.critChance) {
    isCrit = true;
    adjustedRaw = Math.round(rawDamage * 1.45);
  }

  const overtime = combat.elapsed >= 25;
  const overtimeDmgMult = overtime ? 1.45 : 1;
  const mitigation = isMagic
    ? 100 / (100 + target.armor * 0.45)
    : 100 / (100 + target.armor);
  let dmg = Math.max(5, Math.round(adjustedRaw * mitigation * overtimeDmgMult));

  if (target.shield > 0) {
    const absorbed = Math.min(target.shield, dmg);
    target.shield -= absorbed;
    dmg -= absorbed;
  }

  target.hp -= dmg;
  if (!textPrefix) {
    target.hitFlash = 0.16;
  }
  // Taking hits generates PP/Mana naturally so frontline units cast shields/skills
  const manaFromHit = textPrefix ? 1 : target.aggroPriority >= 1 ? 6 : 4;
  target.mana = Math.min(target.maxMana, target.mana + manaFromHit);

  if (attacker) {
    attacker.damageDealt += dmg;
    if (attacker.lifesteal > 0 && dmg > 0 && !textPrefix) {
      const overtimeHealMult = combat.elapsed >= 25 ? 0.45 : 1;
      const healed = Math.min(
        Math.round(attacker.maxHp * 0.14),
        Math.round(dmg * attacker.lifesteal * overtimeHealMult)
      );
      if (healed > 0) {
        attacker.hp = Math.min(attacker.maxHp, attacker.hp + healed);
        if (attacker.types.includes('Inseto') && healed >= 4) {
          emitVfx(combat, 'heal_sparkle', attacker.x, attacker.y, attacker.x, attacker.y, '#84cc16', 0.6, 0.7);
        }
      }
    }
  }

  addFloatingText(
    combat,
    target.x,
    target.y,
    isCrit ? `💥${dmg}!` : textPrefix ? `${textPrefix}-${dmg}` : `-${dmg}`,
    isCrit ? '#facc15' : color ?? (isMagic ? '#f472b6' : '#f8fafc'),
    isCrit || dmg >= 220
  );

  if (isCrit) {
    emitVfx(combat, 'crit_spark', target.x, target.y, target.x, target.y, '#facc15', 1, 1.5);
  }

  if (target.hp <= 0) {
    if (target.focusSashReady) {
      target.focusSashReady = false;
      target.hp = Math.max(1, Math.round(target.maxHp * 0.25));
      addFloatingText(combat, target.x, target.y - 0.35, 'FOCUS SASH!', '#f472b6', true);
    } else {
      target.hp = 0;
      target.alive = false;
    }
  }

  return dmg;
}

function healUnit(combat: CombatState, unit: CombatUnit, amount: number): void {
  if (!unit.alive || amount <= 0) return;
  const overtimeHealMult = combat.elapsed >= 25 ? 0.45 : 1;
  // Cap single heal ticks to at most 30% maxHP so stacked healers never become unkillable
  const capped = Math.min(amount * overtimeHealMult, unit.maxHp * 0.3);
  const actual = Math.min(unit.maxHp - unit.hp, Math.round(capped));
  if (actual <= 0) return;
  unit.hp += actual;
  addFloatingText(combat, unit.x, unit.y, `+${actual}`, '#4ade80');
  emitVfx(combat, 'heal_sparkle', unit.x, unit.y, unit.x, unit.y, '#4ade80', 0.85, 0.9);
}

function findNearestEnemy(unit: CombatUnit, units: CombatUnit[]): CombatUnit | null {
  const livingEnemies = units.filter((o) => o.alive && o.team !== unit.team);
  if (livingEnemies.length === 0) return null;

  // CRITICAL FOR RANGED UNITS (Atiradores & Magos):
  // If ANY enemy is already inside our attack range, stay planted and shoot them
  // instead of walking around chasing someone outside range!
  const inRange = livingEnemies.filter(
    (o) =>
      hexDistance({ row: unit.row, col: unit.col }, { row: o.row, col: o.col }) <= unit.range
  );
  const candidates = inRange.length > 0 ? inRange : livingEnemies;

  let best: CombatUnit | null = null;
  let bestScore = Infinity;

  for (const other of candidates) {
    const d = hexDistance({ row: unit.row, col: unit.col }, { row: other.row, col: other.col });
    // Natural proximity targeting, with a slight tie-breaker toward Tank/Synergy frontline units
    const score = d - other.aggroPriority * 0.25;
    if (score < bestScore) {
      bestScore = score;
      best = other;
    }
  }
  return best;
}

function castSkill(
  combat: CombatState,
  caster: CombatUnit,
  primaryTarget: CombatUnit,
  callbacks: CombatCallbacks
): void {
  const sp = POKEMON_MAP[caster.speciesId];
  const skill = sp.skill;
  caster.mana = 0;
  caster.castFlash = 0.6;
  caster.animState = 'cast';
  caster.animDuration = 0.6;
  caster.animTimer = 0.6;

  const starScale = caster.stars === 1 ? 1 : caster.stars === 2 ? 1.45 : 2.15;
  // Heals scale more gently with stars & AP so late-game healing never stalls fights forever
  const healStarScale = caster.stars === 1 ? 1 : caster.stars === 2 ? 1.32 : 1.72;
  const healApMult = 1 + Math.max(0, (caster.ap - 100) / 100) * 0.55;
  const power = Math.round(skill.basePower * starScale * (caster.ap / 100) * skill.apScale);

  callbacks.onSfx?.('skill');
  addFloatingText(combat, caster.x, caster.y - 0.45, `${skill.name}!`, skill.color, true);

  // Trigger anime cut-in event for player team (and legendary/boss enemies)
  if (caster.team === 'player' || sp.cost >= 4) {
    callbacks.onCutIn?.({
      id: nextFxId('cutin'),
      kind: 'ultimate',
      speciesId: caster.speciesId,
      pokemonName: caster.name,
      dexId: caster.dexId,
      shiny: caster.shiny,
      stars: caster.stars,
      title: skill.name.toUpperCase(),
      subtitle: `${caster.name} (${caster.stars}★) • ${sp.types.join(' / ')}`,
      accentColor: skill.color,
      videoKey: `ult-${caster.speciesId}`,
    });
  }

  const enemies = combat.units.filter((u) => u.alive && u.team !== caster.team);
  const allies = combat.units.filter((u) => u.alive && u.team === caster.team);

  const skillStyle = resolveSkillVfxStyle(caster.speciesId);
  const vfxIntensity = sp.cost >= 4 || caster.stars >= 3 ? 2 : 1.35;

  if (skill.shieldAmount) {
    caster.shield += Math.round(skill.shieldAmount * starScale * (caster.ap / 100));
    emitVfx(combat, 'shield_dome', caster.x, caster.y, caster.x, caster.y, skill.color, 1.1, 1.2);
  }
  if (skill.attackSpeedBuff) {
    caster.attackSpeed = Math.min(3.5, caster.attackSpeed * (1 + skill.attackSpeedBuff));
  }

  const applyHitExtras = (t: CombatUnit) => {
    if (skill.stunSeconds) {
      t.stunTimer = Math.max(t.stunTimer, skill.stunSeconds);
    }
    if (skill.rootSeconds) {
      // Scale root duration up on evolutions (e.g. Venusaur 3★ pins enemies even longer!)
      const rootDur =
        caster.stars === 3
          ? skill.rootSeconds * 1.45
          : caster.stars === 2
          ? skill.rootSeconds * 1.15
          : skill.rootSeconds;
      t.rootTimer = Math.max(t.rootTimer, rootDur);
      addFloatingText(combat, t.x, t.y - 0.3, '🌿 PRESO!', '#4ade80');
    }
    // Poison ONLY applies if Poison synergy is active (caster.poisonOnHit > 0) or explicit wild poison
    if (caster.poisonOnHit > 0) {
      t.poisonStacks = Math.min(12, t.poisonStacks + caster.poisonOnHit);
      t.lastPoisonerUid = caster.uid;
    } else if (skill.applyPoison && POKEMON_MAP[caster.speciesId]?.isWildOnly) {
      t.poisonStacks = Math.min(12, t.poisonStacks + skill.applyPoison);
      t.lastPoisonerUid = caster.uid;
    }
    if (skill.applyBurn) {
      t.burnTimer = Math.max(t.burnTimer, 4);
      t.burnDps = Math.max(t.burnDps, skill.applyBurn);
    }
  };

  caster.lungeTimer = 0.28;
  caster.lungeTargetX = primaryTarget.x;
  caster.lungeTargetY = primaryTarget.y;

  switch (skill.targetMode) {
    case 'single': {
      emitVfx(
        combat,
        skillStyle,
        caster.x,
        caster.y,
        primaryTarget.x,
        primaryTarget.y,
        skill.color,
        1.1,
        vfxIntensity
      );
      const dealt = dealDamage(combat, caster, primaryTarget, power, true, skill.color);
      applyHitExtras(primaryTarget);
      if (caster.electricBounceCount > 0 && dealt > 0) {
        triggerElectricRicochet(combat, caster, primaryTarget, power, true);
      }
      if (skill.healAmount) {
        healUnit(combat, caster, skill.healAmount * starScale);
      }
      break;
    }

    case 'aoe':
    case 'self_heal_aoe':
    case 'shield_aoe': {
      // Venusaur (Bulbasaur 3★) expands thorny vine snare onto enemy cluster with wider radius!
      const isVenusaurSnare = caster.speciesId === 'bulbasaur' && caster.stars >= 3;
      const center =
        skill.targetMode === 'shield_aoe' || (skill.targetMode === 'self_heal_aoe' && !skill.rootSeconds)
          ? { row: caster.row, col: caster.col }
          : { row: primaryTarget.row, col: primaryTarget.col };
      const radius = (skill.radius ?? 1) + (isVenusaurSnare ? 1 : 0);

      emitVfx(
        combat,
        skillStyle,
        caster.x,
        caster.y,
        center.col,
        center.row,
        skill.color,
        radius + 0.7,
        isVenusaurSnare ? 2.1 : vfxIntensity
      );

      if (skill.targetMode === 'self_heal_aoe' && skill.healAmount) {
        healUnit(combat, caster, skill.healAmount * healStarScale * healApMult);
      }

      for (const e of enemies) {
        if (hexDistance(center, { row: e.row, col: e.col }) <= radius) {
          dealDamage(combat, caster, e, power, true, skill.color);
          applyHitExtras(e);
        }
      }
      break;
    }

    case 'ally_heal_aoe': {
      const radius = skill.radius ?? 2;
      emitVfx(
        combat,
        skillStyle,
        caster.x,
        caster.y,
        primaryTarget.x,
        primaryTarget.y,
        skill.color,
        radius + 0.5,
        vfxIntensity
      );
      for (const a of allies) {
        if (hexDistance({ row: caster.row, col: caster.col }, { row: a.row, col: a.col }) <= radius) {
          healUnit(combat, a, (skill.healAmount ?? 80) * healStarScale * healApMult);
        }
      }
      dealDamage(combat, caster, primaryTarget, power, true, skill.color);
      applyHitExtras(primaryTarget);
      break;
    }

    case 'chain': {
      const count = skill.chainCount ?? 3;
      const sorted = [...enemies].sort(
        (a, b) =>
          hexDistance({ row: primaryTarget.row, col: primaryTarget.col }, { row: a.row, col: a.col }) -
          hexDistance({ row: primaryTarget.row, col: primaryTarget.col }, { row: b.row, col: b.col })
      );
      let prevX = caster.x;
      let prevY = caster.y;
      for (const target of sorted.slice(0, count)) {
        emitVfx(
          combat,
          skillStyle,
          prevX,
          prevY,
          target.x,
          target.y,
          skill.color,
          1.0,
          vfxIntensity
        );
        dealDamage(combat, caster, target, power, true, skill.color);
        applyHitExtras(target);
        prevX = target.x;
        prevY = target.y;
      }
      break;
    }

    case 'global': {
      emitVfx(combat, skillStyle, caster.x, caster.y, 3, 3.5, skill.color, 3.6, 2.2);
      for (const e of enemies) {
        emitVfx(combat, skillStyle, caster.x, caster.y, e.x, e.y, skill.color, 1.2, 1.6);
        dealDamage(combat, caster, e, power, true, skill.color);
        applyHitExtras(e);
      }
      break;
    }
  }
}

export function stepCombat(
  combat: CombatState,
  dt: number,
  callbacks: CombatCallbacks = {}
): void {
  if (combat.finished) return;

  const prevOvertime = combat.elapsed >= 25;
  combat.elapsed += dt;
  if (!prevOvertime && combat.elapsed >= 25) {
    addFloatingText(combat, 3, 3.5, '⚡ FRENESI! +VELOCIDADE & DANO!', '#facc15', true);
  }

  // Update visual FX
  for (const p of combat.projectiles) {
    p.progress += dt * (p.isSkill ? 3.2 : 4.5);
  }
  combat.projectiles = combat.projectiles.filter((p) => p.progress < 1);

  for (const r of combat.rings) {
    r.progress += dt * 2.2;
  }
  combat.rings = combat.rings.filter((r) => r.progress < 1);

  for (const ft of combat.floatingTexts) {
    ft.life -= dt * 1.15;
    ft.y -= dt * 0.55;
  }
  combat.floatingTexts = combat.floatingTexts.filter((ft) => ft.life > 0);

  const overtimeSpeedMult = combat.elapsed >= 25 ? 1.65 : 1;
  // Build occupied set
  const occupied = new Set<string>();
  for (const u of combat.units) {
    if (u.alive) occupied.add(hexKey(u.row, u.col));
  }

  for (const unit of combat.units) {
    if (!unit.alive) continue;

    // Smooth visual interpolation toward logical hex (visible walking stride!)
    unit.x += (unit.col - unit.x) * Math.min(1, dt * 7.4);
    unit.y += (unit.row - unit.y) * Math.min(1, dt * 7.4);

    if (unit.hitFlash > 0) unit.hitFlash = Math.max(0, unit.hitFlash - dt);
    if (unit.castFlash > 0) unit.castFlash = Math.max(0, unit.castFlash - dt);
    if (unit.lungeTimer > 0) unit.lungeTimer = Math.max(0, unit.lungeTimer - dt);
    if (unit.animTimer > 0) unit.animTimer = Math.max(0, unit.animTimer - dt);
    if (unit.frontlineGuardTimer > 0) {
      unit.frontlineGuardTimer = Math.max(0, unit.frontlineGuardTimer - dt);
    }

    // Update Walk vs Idle animation state when not locked in an Attack or Cast choreography
    const moveDist = Math.hypot(unit.col - unit.x, unit.row - unit.y);
    if (unit.animTimer <= 0) {
      if (moveDist > 0.045) {
        unit.animState = 'walk';
        unit.walkCycle += dt;
      } else {
        unit.animState = 'idle';
      }
    }

    // Passive mana regen (Água synergy)
    if (unit.manaPerSec > 0) {
      unit.mana = Math.min(unit.maxMana, unit.mana + unit.manaPerSec * dt);
    }

    // HP Regen (Grama / Leftovers)
    if (unit.regenPerSec > 0) {
      unit.regenTimer -= dt;
      if (unit.regenTimer <= 0) {
        unit.regenTimer = 1.0;
        healUnit(combat, unit, unit.regenPerSec);
      }
    }

    // Poison ticks (clearly visible & impactful DoT over medium-length battles!)
    if (unit.poisonStacks > 0) {
      unit.poisonTickTimer -= dt;
      if (unit.poisonTickTimer <= 0) {
        unit.poisonTickTimer = 0.85;
        const poisoner = unit.lastPoisonerUid
          ? combat.units.find((o) => o.uid === unit.lastPoisonerUid) ?? null
          : null;
        const pctDmg = Math.round(unit.maxHp * 0.012 * Math.min(unit.poisonStacks, 6));
        const poisonDmg = unit.poisonStacks * 11 + pctDmg;
        emitVfx(combat, 'poison_tick', unit.x, unit.y, unit.x, unit.y, '#c084fc', 0.6, 0.8);
        dealDamage(combat, poisoner, unit, poisonDmg, true, '#c084fc', false, '☠️');
        if (!unit.alive) continue;
      }
    }

    // Burn ticks
    if (unit.burnTimer > 0) {
      unit.burnTimer -= dt;
      if (Math.floor(unit.burnTimer + dt) !== Math.floor(unit.burnTimer)) {
        dealDamage(combat, null, unit, unit.burnDps, true, '#fb923c', false, '🔥');
        if (!unit.alive) continue;
      }
    }

    // Root timer ticks down
    if (unit.rootTimer > 0) {
      unit.rootTimer = Math.max(0, unit.rootTimer - dt);
    }

    // Stun check
    if (unit.stunTimer > 0) {
      unit.stunTimer = Math.max(0, unit.stunTimer - dt);
      continue;
    }

    const target = findNearestEnemy(unit, combat.units);
    if (!target) continue;

    unit.facing = target.col >= unit.col ? 1 : -1;
    const dist = hexDistance({ row: unit.row, col: unit.col }, { row: target.row, col: target.col });

    // Cast skill if mana full and target within attack range
    if (unit.mana >= unit.maxMana && dist <= unit.range) {
      castSkill(combat, unit, target, callbacks);
      continue;
    }

    // Attack if in range
    if (dist <= unit.range) {
      unit.attackCooldown -= dt * overtimeSpeedMult;
      if (unit.attackCooldown <= 0) {
        unit.attackCooldown = 1 / Math.max(0.25, unit.attackSpeed);
        unit.mana = Math.min(unit.maxMana, unit.mana + 10);

        const atkAnimDur = Math.min(0.38, 0.72 / Math.max(0.5, unit.attackSpeed));
        unit.animState = 'attack';
        unit.animDuration = atkAnimDur;
        unit.animTimer = atkAnimDur;
        unit.lungeTimer = atkAnimDur;
        unit.lungeTargetX = target.x;
        unit.lungeTargetY = target.y;
        const atkColor = POKEMON_MAP[unit.speciesId]?.skill.color ?? '#f8fafc';

        // Dodge check (Voador synergy)
        if (target.dodgeChance > 0 && Math.random() < target.dodgeChance) {
          addFloatingText(combat, target.x, target.y, 'ESQUIVA!', '#93c5fd');
        } else {
          const customBasicVfx = POKEMON_MAP[unit.speciesId]?.basicVfxStyle;
          if (customBasicVfx) {
            emitVfx(combat, customBasicVfx, unit.x, unit.y, target.x, target.y, atkColor, 0.75, 0.95);
          } else if (unit.range > 1) {
            emitVfx(combat, 'ranged_orb', unit.x, unit.y, target.x, target.y, atkColor, 0.7, 0.9);
          } else {
            emitVfx(combat, 'melee_slash', unit.x, unit.y, target.x, target.y, atkColor, 0.75, 0.9);
          }
          callbacks.onSfx?.('hit');
          dealDamage(combat, unit, target, unit.atk, false, undefined, true);

          if (unit.poisonOnHit > 0 && target.alive) {
            target.poisonStacks = Math.min(12, target.poisonStacks + unit.poisonOnHit);
            target.lastPoisonerUid = unit.uid;
          }
          if (unit.burnOnHit > 0 && target.alive) {
            target.burnTimer = Math.max(target.burnTimer, 3);
            target.burnDps = Math.max(target.burnDps, unit.burnOnHit);
          }
          if (unit.electricBounceCount > 0) {
            triggerElectricRicochet(combat, unit, target, unit.atk, false);
          }
        }
      }
    } else {
      // Cannot walk while Rooted (enraizado por vinhas espinhosas!)
      if (unit.rootTimer > 0) {
        continue;
      }
      // Move toward target
      unit.moveCooldown -= dt;
      if (unit.moveCooldown <= 0) {
        const next = findNextStepToward(
          { row: unit.row, col: unit.col },
          { row: target.row, col: target.col },
          occupied
        );
        if (next) {
          emitVfx(combat, 'walk_dust', unit.x, unit.y, unit.x, unit.y, '#cbd5e1', 0.4, 0.5);
          occupied.delete(hexKey(unit.row, unit.col));
          unit.row = next.row;
          unit.col = next.col;
          occupied.add(hexKey(unit.row, unit.col));
          unit.moveCooldown = 0.5;
          if (unit.animTimer <= 0) {
            unit.animState = 'walk';
          }
        } else {
          unit.moveCooldown = 0.25;
        }
      }
    }
  }

  // Check win condition
  const playerAlive = combat.units.filter((u) => u.team === 'player' && u.alive).length;
  const enemyAlive = combat.units.filter((u) => u.team === 'enemy' && u.alive).length;

  if (playerAlive === 0 || enemyAlive === 0 || combat.elapsed >= combat.maxDuration) {
    combat.finished = true;
    if (enemyAlive === 0 && playerAlive > 0) {
      combat.winner = 'player';
    } else if (playerAlive === 0) {
      combat.winner = 'enemy';
    } else {
      // Timeout tiebreaker: more survivors, then total HP
      const pHp = combat.units
        .filter((u) => u.team === 'player' && u.alive)
        .reduce((s, u) => s + u.hp, 0);
      const eHp = combat.units
        .filter((u) => u.team === 'enemy' && u.alive)
        .reduce((s, u) => s + u.hp, 0);
      combat.winner = pHp >= eHp ? 'player' : 'enemy';
    }
  }
}
