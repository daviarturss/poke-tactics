import { PokeType, SynergyDef } from './types';

export const SYNERGY_LIST: SynergyDef[] = [
  {
    type: 'Fogo',
    color: '#f97316',
    icon: '🔥',
    description: 'Pokémon de Fogo ganham Poder de Habilidade, Queimadura contínua e vigor flamejante em composições verticais.',
    tiers: [
      { count: 2, summary: '+24 AP e Queimadura (22/s)' },
      { count: 4, summary: '+58 AP, Queimadura (48/s) e +14% HP (Fogo)' },
    ],
  },
  {
    type: 'Água',
    color: '#38bdf8',
    icon: '💧',
    description: 'Pokémon de Água regeneram PP (Mana) continuamente; em composições verticais, compartilham parte da energia com o time.',
    tiers: [
      { count: 2, summary: '+3.5 PP/s para aliados de Água' },
      { count: 4, summary: '+7 PP/s e +12 AP (Água) · +1.5 PP/s p/ o time' },
      { count: 6, summary: '+11 PP/s, +26 AP e Escudo 110 (Água) · +3 PP/s p/ o time' },
    ],
  },
  {
    type: 'Gelo',
    color: '#67e8f9',
    icon: '❄️',
    description: 'Pokémon de Gelo conjuram uma barreira glacial que concede Escudo, Armadura e leve Poder de Habilidade.',
    tiers: [
      { count: 2, summary: 'Escudo Glacial 75, +8 Armadura e +8 AP (Gelo)' },
      { count: 3, summary: 'Escudo Glacial 135, +15 Armadura e +16 AP (Gelo)' },
      { count: 4, summary: 'Escudo Glacial 205, +22 Armadura e +26 AP (Gelo)' },
    ],
  },
  {
    type: 'Grama',
    color: '#4ade80',
    icon: '🌿',
    description: 'Pokémon de Grama ganham vitalidade extra e regeneram HP continuamente no campo de batalha.',
    tiers: [
      { count: 2, summary: '+10% HP Máx e regenera 2.5% HP a cada 2s' },
      { count: 3, summary: '+22% HP Máx, +12 Armadura e regenera 5% HP a cada 2s' },
    ],
  },
  {
    type: 'Elétrico',
    color: '#facc15',
    icon: '⚡',
    description: 'Pokémon Elétricos atacam 1 alvo, mas com a sinergia sua energia ricocheteia para inimigos próximos dissipando parte do dano.',
    tiers: [
      { count: 2, summary: 'Ricochete em +1 alvo (65% dano), +16% Vel. Atq e Escudo 80' },
      { count: 4, summary: 'Ricochete em até +3 alvos (90%➔75%➔60%), +30% Vel. Atq e Escudo 165' },
    ],
  },
  {
    type: 'Veneno',
    color: '#a855f7',
    icon: '☠️',
    description: 'Ativa o envenenamento nos ataques e habilidades de Pokémon Venenosos, drenando HP contínuo (+% HP máx) a cada 0.85s.',
    tiers: [
      { count: 2, summary: 'Aplica +1 acúmulo de Veneno (☠️) e +6% HP (Veneno)' },
      { count: 4, summary: 'Aplica +2 acúmulos de Veneno (☠️), +12% HP e +12 AP' },
      { count: 6, summary: 'Aplica +3 acúmulos (letal), +18% HP, +22 AP e +10 Armadura' },
    ],
  },
  {
    type: 'Voador',
    color: '#93c5fd',
    icon: '💨',
    description: 'Concede Esquiva, Velocidade de Ataque e um Véu de Vento protetor.',
    tiers: [
      { count: 2, summary: '+15% Esquiva, +14% Vel. Atq e Escudo 60' },
      { count: 4, summary: '+30% Esquiva, +28% Vel. Atq e Escudo 135' },
      { count: 6, summary: '+45% Esquiva, +46% Vel. Atq e Escudo 230' },
    ],
  },
  {
    type: 'Psíquico',
    color: '#ec4899',
    icon: '🔮',
    description: 'Pokémon nas 2 fileiras de trás ganham Escudo Psíquico e bônus de Poder de Habilidade.',
    tiers: [
      { count: 2, summary: '2 fileiras de trás: +20 AP e Escudo 65' },
      { count: 4, summary: '2 fileiras de trás: +42 AP e Escudo 125' },
      { count: 6, summary: '2 fileiras de trás: +85 AP, Escudo 225 e +4 PP/s' },
    ],
  },
  {
    type: 'Pedra',
    color: '#d97706',
    icon: '⛰️',
    description: 'Pokémon nas 2 fileiras da frente recebem Escudo Rochoso e Armadura extra para tancar.',
    tiers: [
      { count: 2, summary: '2 fileiras da frente: +18 Armadura e Escudo 120' },
      { count: 4, summary: '2 fileiras da frente: +36 Armadura, Escudo 240 e +22% ATK (Pedra)' },
    ],
  },
  {
    type: 'Terra',
    color: '#ca8a04',
    icon: '🏜️',
    description: 'Força tectônica de Kanto fortalece Pokémon de Terra com mais HP Máximo, Armadura e Ataque.',
    tiers: [
      { count: 2, summary: '+14% HP, +14 Armadura e +14 ATK (Terra)' },
      { count: 3, summary: '+26% HP, +28 Armadura e +28 ATK (Terra)' },
    ],
  },
  {
    type: 'Lutador',
    color: '#ef4444',
    icon: '🥊',
    description: 'Fortalece as 2 fileiras da frente com Armadura, HP máximo e Dano de Ataque para segurar a linha de frente.',
    tiers: [
      { count: 2, summary: '2 fileiras da frente: +16 Armadura, +105 HP, +15 ATK' },
      { count: 3, summary: '2 fileiras da frente: +30 Armadura, +210 HP, +28 ATK' },
    ],
  },
  {
    type: 'Inseto',
    color: '#84cc16',
    icon: '🐛',
    description: 'Enxame de Kanto concede Velocidade de Ataque, Roubo de Vida equilibrado, Crítico e agilidade defensiva.',
    tiers: [
      { count: 2, summary: '+18% Vel. Atq, +8% Roubo de Vida, +12% Crítico e +10% HP' },
      { count: 3, summary: '+32% Vel. Atq, +15% Roubo de Vida, +24% Crítico, +20% HP e +12 Armadura' },
    ],
  },
  {
    type: 'Dragão',
    color: '#6366f1',
    icon: '🐉',
    description: 'Linhagem Dracônica única de Kanto: concede Escamas resistentes, vigor extra e alto Poder de Habilidade.',
    tiers: [
      { count: 1, summary: '+16% HP, +26 Armadura e +28% AP (Dragão)' },
    ],
  },
  {
    type: 'Normal',
    color: '#cbd5e1',
    icon: '⭐',
    description: 'Colosso de Kanto: robustez natural extraordinária na linha de frente.',
    tiers: [
      { count: 1, summary: '+15% HP Máximo e +10 Armadura' },
    ],
  },
  {
    type: 'Lendário',
    color: '#fbbf24',
    icon: '👑',
    description: 'Presença mística dos Lendários de Kanto amplifica seus atributos.',
    tiers: [
      { count: 1, summary: '+10% HP, ATK e AP (Lendários)' },
      { count: 2, summary: '+20% HP, ATK e AP (Lendários)' },
      { count: 3, summary: '+35% HP, ATK e AP (Lendários)' },
    ],
  },
];

export const SYNERGY_MAP: Partial<Record<PokeType, SynergyDef>> = Object.fromEntries(
  SYNERGY_LIST.map((s) => [s.type, s])
);

export const TYPE_COLORS: Record<PokeType, string> = {
  Fogo: '#f97316',
  Água: '#38bdf8',
  Gelo: '#06b6d4',
  Grama: '#4ade80',
  Elétrico: '#facc15',
  Veneno: '#a855f7',
  Voador: '#93c5fd',
  Psíquico: '#ec4899',
  Pedra: '#d97706',
  Terra: '#ca8a04',
  Lutador: '#ef4444',
  Inseto: '#84cc16',
  Fantasma: '#7e22ce',
  Dragão: '#6366f1',
  Mítico: '#f472b6',
  Lendário: '#fbbf24',
  Normal: '#cbd5e1',
};
