import { HeldItemDef, PokeballDef, PokeballKind } from './types';

export const HELD_ITEMS: HeldItemDef[] = [
  {
    id: 'leftovers',
    name: 'Leftovers',
    icon: '🍎',
    color: '#4ade80',
    description: '+95 HP e regenera 14 HP/s em combate.',
    bonuses: { hp: 95, regenPerSec: 14 },
  },
  {
    id: 'choice_specs',
    name: 'Choice Specs',
    icon: '🕶️',
    color: '#c084fc',
    description: '+35 Poder de Habilidade (AP) e +15 PP inicial.',
    bonuses: { ap: 35, startMana: 15 },
  },
  {
    id: 'quick_claw',
    name: 'Quick Claw',
    icon: '⚡',
    color: '#facc15',
    description: '+30% Velocidade de Ataque e +10 ATK.',
    bonuses: { attackSpeed: 0.3, atk: 10 },
  },
  {
    id: 'rocky_helmet',
    name: 'Rocky Helmet',
    icon: '🛡️',
    color: '#d97706',
    description: '+22 Armadura e +85 HP.',
    bonuses: { armor: 22, hp: 85 },
  },
  {
    id: 'muscle_band',
    name: 'Muscle Band',
    icon: '🥊',
    color: '#ef4444',
    description: '+18 ATK e +15% Roubo de Vida.',
    bonuses: { atk: 18, lifesteal: 0.15 },
  },
  {
    id: 'focus_sash',
    name: 'Focus Sash',
    icon: '🎗️',
    color: '#f472b6',
    description: '+70 HP e sobrevive 1× a um golpe fatal com 25% HP.',
    bonuses: { hp: 70, surviveFatalOnce: true },
  },
  {
    id: 'charcoal',
    name: 'Charcoal',
    icon: '🔥',
    color: '#fb923c',
    description: '+24 AP, +12 ATK e +12% Vel. Ataque.',
    bonuses: { ap: 24, atk: 12, attackSpeed: 0.12 },
  },
  {
    id: 'mystic_water',
    name: 'Mystic Water',
    icon: '💧',
    color: '#38bdf8',
    description: '+30 PP inicial e +22 AP (solta a skill bem mais rápido!).',
    bonuses: { startMana: 30, ap: 22 },
  },
];

export const HELD_ITEM_MAP: Record<string, HeldItemDef> = Object.fromEntries(
  HELD_ITEMS.map((it) => [it.id, it])
);

export const POKEBALL_DEFS: Record<PokeballKind, PokeballDef> = {
  pokeball: {
    kind: 'pokeball',
    name: 'Poké Bola',
    color: '#ef4444',
    accent: '#ffffff',
    description: 'Clique para capturar 1 Pokémon aleatório de custo 1 ou 2 direto no seu banco!',
  },
  greatball: {
    kind: 'greatball',
    name: 'Great Ball',
    color: '#2563eb',
    accent: '#ef4444',
    description: 'Encontro na grama alta! Escolha 1 entre 3 Pokémon de custo 2 ou 3 para capturar.',
  },
  ultraball: {
    kind: 'ultraball',
    name: 'Ultra Ball',
    color: '#1e293b',
    accent: '#facc15',
    description: 'Duplicador (1★)! Cria uma cópia 1★ de um Pokémon aliado (custo 1–4) para acelerar evoluções.',
  },
  masterball: {
    kind: 'masterball',
    name: 'Master Ball',
    color: '#7c3aed',
    accent: '#e879f9',
    description: 'Duplicador Supremo (Roxa)! Clona qualquer Pokémon aliado EXATAMENTE como ele está (mantendo 1★/2★/3★ e Shiny) — inclusive Lendários!',
  },
  shiny_charm: {
    kind: 'shiny_charm',
    name: 'Amuleto Shiny',
    color: '#facc15',
    accent: '#67e8f9',
    description: 'Item Ultrarraro (máx. 2/partida)! Transforma qualquer Pokémon aliado em sua versão SHINY (estético por enquanto — registra o Shiny na Pokédex!).',
  },
};
