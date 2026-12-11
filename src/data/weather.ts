import { CombatUnit, PokeType } from './types';

export type WeatherId = 'wind' | 'sun' | 'rain' | 'sandstorm' | 'mist' | 'hail';

export interface WeatherDef {
  id: WeatherId;
  name: string;
  icon: string;
  favoredTypes: PokeType[];
  bonusSummary: string;
  description: string;
  accentColor: string;
  // 3D Arena visual atmosphere
  skyHex: number;
  fogHex: number;
  sunHex: number;
  particleHex: number;
  particleMode: 'wind' | 'sun' | 'rain' | 'sand' | 'mist' | 'snow';
  applyToUnit: (unit: CombatUnit) => void;
}

export const WEATHER_LIST: WeatherDef[] = [
  {
    id: 'wind',
    name: 'Ventos de Kanto',
    icon: '💨',
    favoredTypes: ['Voador', 'Dragão'],
    bonusSummary: '+6% Vel. Atq e +4% Esquiva',
    description: 'Correntes de ar favorecem ligeiramente Pokémon Voadores e Dragões.',
    accentColor: '#67e8f9',
    skyHex: 0x0a1c22,
    fogHex: 0x0a1c22,
    sunHex: 0xe0f2fe,
    particleHex: 0xbae6fd,
    particleMode: 'wind',
    applyToUnit: (u) => {
      u.attackSpeed *= 1.06;
      u.dodgeChance = Math.min(0.6, u.dodgeChance + 0.04);
    },
  },
  {
    id: 'sun',
    name: 'Sol Forte',
    icon: '☀️',
    favoredTypes: ['Fogo', 'Grama'],
    bonusSummary: '+8% AP e +5% HP',
    description: 'Luz solar intensa dá uma leve vantagem a Pokémon de Fogo e Grama.',
    accentColor: '#fb923c',
    skyHex: 0x1e1610,
    fogHex: 0x1e1610,
    sunHex: 0xffedd5,
    particleHex: 0xfdba74,
    particleMode: 'sun',
    applyToUnit: (u) => {
      u.ap = Math.round(u.ap * 1.08);
      const hpAdd = Math.round(u.maxHp * 0.05);
      u.maxHp += hpAdd;
      u.hp += hpAdd;
    },
  },
  {
    id: 'rain',
    name: 'Chuva de Cerulean',
    icon: '🌧️',
    favoredTypes: ['Água', 'Elétrico'],
    bonusSummary: '+5% Vel. Atq e +1.5 PP/s',
    description: 'Chuva constante carrega sutilmente Pokémon de Água e Elétricos.',
    accentColor: '#38bdf8',
    skyHex: 0x081524,
    fogHex: 0x081524,
    sunHex: 0xbae6fd,
    particleHex: 0x7dd3fc,
    particleMode: 'rain',
    applyToUnit: (u) => {
      u.attackSpeed *= 1.05;
      u.manaPerSec += 1.5;
    },
  },
  {
    id: 'sandstorm',
    name: 'Tempestade de Areia',
    icon: '🏜️',
    favoredTypes: ['Pedra', 'Terra', 'Lutador'],
    bonusSummary: '+6 Armadura e +5% HP',
    description: 'Grãos de areia fortalecem levemente a resistência de Pedra, Terra e Lutador.',
    accentColor: '#f59e0b',
    skyHex: 0x1e1810,
    fogHex: 0x1e1810,
    sunHex: 0xfef3c7,
    particleHex: 0xfcd34d,
    particleMode: 'sand',
    applyToUnit: (u) => {
      u.armor += 6;
      const hpAdd = Math.round(u.maxHp * 0.05);
      u.maxHp += hpAdd;
      u.hp += hpAdd;
    },
  },
  {
    id: 'mist',
    name: 'Névoa de Lavender',
    icon: '🌫️',
    favoredTypes: ['Fantasma', 'Psíquico', 'Veneno'],
    bonusSummary: '+6 AP e +3% Esquiva',
    description: 'Bruma mística favorece discretamente Fantasmas, Psíquicos e Venenosos.',
    accentColor: '#c084fc',
    skyHex: 0x140e21,
    fogHex: 0x140e21,
    sunHex: 0xf3e8ff,
    particleHex: 0xd8b4fe,
    particleMode: 'mist',
    applyToUnit: (u) => {
      u.ap += 6;
      u.dodgeChance = Math.min(0.6, u.dodgeChance + 0.03);
    },
  },
  {
    id: 'hail',
    name: 'Brisa Glacial',
    icon: '❄️',
    favoredTypes: ['Gelo', 'Água', 'Lendário'],
    bonusSummary: '+3 Armadura e +4% HP',
    description: 'Vento gélido concede leve robustez a Gelo, Água e Lendários.',
    accentColor: '#a5f3fc',
    skyHex: 0x0b1a24,
    fogHex: 0x0b1a24,
    sunHex: 0xe0f2fe,
    particleHex: 0xe0f2fe,
    particleMode: 'snow',
    applyToUnit: (u) => {
      u.armor += 3;
      const hpAdd = Math.round(u.maxHp * 0.04);
      u.maxHp += hpAdd;
      u.hp += hpAdd;
    },
  },
];

export const WEATHER_MAP: Record<WeatherId, WeatherDef> = Object.fromEntries(
  WEATHER_LIST.map((w) => [w.id, w])
) as Record<WeatherId, WeatherDef>;

export function rollRandomWeather(excludeId?: WeatherId): WeatherDef {
  const pool = excludeId ? WEATHER_LIST.filter((w) => w.id !== excludeId) : WEATHER_LIST;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function applyWeatherToUnit(unit: CombatUnit, weather: WeatherDef | null): void {
  if (!weather) return;
  if (unit.types.some((t) => weather.favoredTypes.includes(t))) {
    weather.applyToUnit(unit);
  }
}
