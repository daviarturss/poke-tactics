/**
 * Dual-mode Animated & High-Res Pokémon Visual Loader:
 * - '3d' (Default): Real 3D animated Pokémon models (Showdown 3DS/Switch renders)
 *   with automatic fallback to high-res 3D Pokémon HOME artwork
 * - 'gba': Classic animated pixel sprites (Gen 5) with FireRed/LeafGreen fallback
 */

export type VisualStyleMode = '3d' | 'gba';

let currentStyle: VisualStyleMode = '3d';
const styleListeners = new Set<() => void>();

export function getVisualStyle(): VisualStyleMode {
  return currentStyle;
}

export function setVisualStyle(mode: VisualStyleMode): void {
  if (currentStyle === mode) return;
  currentStyle = mode;
  for (const fn of styleListeners) fn();
}

export function onVisualStyleChange(fn: () => void): () => void {
  styleListeners.add(fn);
  return () => styleListeners.delete(fn);
}

// Exact Showdown animated 3D model slugs for all Kanto dex IDs used in the game
const DEX_TO_SHOWDOWN_SLUG: Record<number, string> = {
  1: 'bulbasaur',
  2: 'ivysaur',
  3: 'venusaur',
  4: 'charmander',
  5: 'charmeleon',
  6: 'charizard',
  7: 'squirtle',
  8: 'wartortle',
  9: 'blastoise',
  10: 'caterpie',
  11: 'metapod',
  12: 'butterfree',
  16: 'pidgey',
  17: 'pidgeotto',
  18: 'pidgeot',
  19: 'rattata',
  20: 'raticate',
  23: 'ekans',
  24: 'arbok',
  25: 'pikachu',
  26: 'raichu',
  32: 'nidoranm',
  33: 'nidorino',
  34: 'nidoking',
  37: 'vulpix',
  38: 'ninetales',
  41: 'zubat',
  42: 'golbat',
  46: 'paras',
  47: 'parasect',
  48: 'venonat',
  49: 'venomoth',
  56: 'mankey',
  57: 'primeape',
  58: 'growlithe',
  59: 'arcanine',
  60: 'poliwag',
  61: 'poliwhirl',
  62: 'poliwrath',
  63: 'abra',
  64: 'kadabra',
  65: 'alakazam',
  66: 'machop',
  67: 'machoke',
  68: 'machamp',
  72: 'tentacool',
  73: 'tentacruel',
  74: 'geodude',
  75: 'graveler',
  76: 'golem',
  79: 'slowpoke',
  80: 'slowbro',
  81: 'magnemite',
  82: 'magneton',
  90: 'shellder',
  91: 'cloyster',
  92: 'gastly',
  93: 'haunter',
  94: 'gengar',
  100: 'voltorb',
  101: 'electrode',
  102: 'exeggcute',
  103: 'exeggutor',
  109: 'koffing',
  110: 'weezing',
  111: 'rhyhorn',
  112: 'rhydon',
  123: 'scyther',
  124: 'jynx',
  125: 'electabuzz',
  130: 'gyarados',
  131: 'lapras',
  138: 'omanyte',
  139: 'omastar',
  142: 'aerodactyl',
  143: 'snorlax',
  144: 'articuno',
  145: 'zapdos',
  146: 'moltres',
  147: 'dratini',
  148: 'dragonair',
  149: 'dragonite',
  150: 'mewtwo',
  151: 'mew',
};

// Canonical Kanto relative size multipliers:
// Gyarados & Legendary Birds sit at the top of the scale, followed by giants,
// mid-size evolutions, and compact base forms.
const DEX_PROPORTION: Record<number, number> = {
  // Colossal — maiores do jogo (Gyarados e Aves Lendárias)
  130: 1.72, // Gyarados
  146: 1.62, // Moltres
  144: 1.58, // Articuno
  145: 1.58, // Zapdos

  // Gigantes
  149: 1.44, // Dragonite
  142: 1.44, // Aerodactyl
  143: 1.42, // Snorlax
  150: 1.4, // Mewtwo
  6: 1.38, // Charizard
  103: 1.38, // Exeggutor
  131: 1.36, // Lapras
  3: 1.3, // Venusaur
  9: 1.28, // Blastoise
  112: 1.28, // Rhydon
  59: 1.26, // Arcanine
  24: 1.24, // Arbok
  73: 1.22, // Tentacruel
  18: 1.22, // Pidgeot

  // Grandes / Evoluções finais médias
  148: 1.2, // Dragonair
  68: 1.2, // Machamp
  34: 1.18, // Nidoking
  65: 1.16, // Alakazam
  123: 1.16, // Scyther
  76: 1.16, // Golem
  80: 1.16, // Slowbro
  94: 1.14, // Gengar
  91: 1.14, // Cloyster
  124: 1.14, // Jynx
  62: 1.12, // Poliwrath
  38: 1.12, // Ninetales
  125: 1.1, // Electabuzz
  110: 1.08, // Weezing
  93: 1.08, // Haunter
  67: 1.08, // Machoke
  64: 1.06, // Kadabra

  // Médios / 2ª forma & evoluções compactas
  42: 1.04, // Golbat
  49: 1.04, // Venomoth
  57: 1.02, // Primeape
  5: 1.0, // Charmeleon
  101: 0.98, // Electrode
  75: 0.98, // Graveler
  17: 0.98, // Pidgeotto
  139: 0.96, // Omastar
  8: 0.96, // Wartortle
  2: 0.96, // Ivysaur
  33: 0.96, // Nidorino
  61: 0.96, // Poliwhirl
  82: 0.96, // Magneton
  12: 0.96, // Butterfree
  26: 0.94, // Raichu
  47: 0.94, // Parasect
  147: 0.92, // Dratini
  20: 0.88, // Raticate
  151: 0.86, // Mew

  // Pequenos / 1ª forma (ajustados pela silhueta real — sprites largos/baixos são mais compactos)
  92: 0.84, // Gastly
  63: 0.84, // Abra
  66: 0.84, // Machop
  58: 0.8, // Growlithe
  1: 0.78, // Bulbasaur
  4: 0.78, // Charmander
  72: 0.78, // Tentacool
  111: 0.78, // Rhyhorn (largo/quadrúpede)
  7: 0.76, // Squirtle
  41: 0.76, // Zubat
  109: 0.76, // Koffing
  23: 0.74, // Ekans
  25: 0.74, // Pikachu
  60: 0.72, // Poliwag
  32: 0.72, // Nidoran♂
  48: 0.72, // Venonat
  56: 0.7, // Mankey
  81: 0.68, // Magnemite
  11: 0.68, // Metapod
  16: 0.68, // Pidgey
  37: 0.66, // Vulpix (caudas largas)
  79: 0.66, // Slowpoke (corpo baixo e comprido)
  74: 0.64, // Geodude (braços abertos)
  100: 0.64, // Voltorb
  19: 0.62, // Rattata
  138: 0.6, // Omanyte (concha pequena)
  90: 0.56, // Shellder (concha compacta)
  46: 0.56, // Paras (caranguejo-inseto baixo)
  10: 0.52, // Caterpie (lagarta baixa)
  102: 0.4, // Exeggcute (conjunto compacto de ovos no chão!)
};

export function getDexProportion(dexId: number): number {
  return DEX_PROPORTION[dexId] ?? 0.92;
}

export function getAnimated3DModelUrl(dexId: number, shiny = false): string {
  const slug = DEX_TO_SHOWDOWN_SLUG[dexId];
  if (!slug) return getHome3DSpriteUrl(dexId, shiny);
  const folder = shiny ? 'ani-shiny' : 'ani';
  return `https://play.pokemonshowdown.com/sprites/${folder}/${slug}.gif`;
}

export function getAnimatedPixelSpriteUrl(dexId: number, shiny = false): string {
  const folder = shiny
    ? 'versions/generation-v/black-white/animated/shiny'
    : 'versions/generation-v/black-white/animated';
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${folder}/${dexId}.gif`;
}

export function getHome3DSpriteUrl(dexId: number, shiny = false): string {
  const folder = shiny ? 'other/home/shiny' : 'other/home';
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${folder}/${dexId}.png`;
}

export function getGbaPixelSpriteUrl(dexId: number, shiny = false): string {
  const folder = shiny
    ? 'versions/generation-iii/firered-leafgreen/shiny'
    : 'versions/generation-iii/firered-leafgreen';
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${folder}/${dexId}.png`;
}

/**
 * Animated arena visual URL (used on the 3D battlefield for live motion!)
 */
export function getArenaAnimatedUrl(dexId: number, shiny = false): string {
  return currentStyle === '3d'
    ? getAnimated3DModelUrl(dexId, shiny)
    : getAnimatedPixelSpriteUrl(dexId, shiny);
}

/**
 * Crisp static sprite URL for Shop cards, Bench, Pokédex, and HUD icons.
 */
export function getGbaSpriteUrl(dexId: number, shiny = false): string {
  return currentStyle === '3d'
    ? getHome3DSpriteUrl(dexId, shiny)
    : getGbaPixelSpriteUrl(dexId, shiny);
}

export function getFallbackSpriteUrl(dexId: number, shiny = false): string {
  const folder = shiny ? 'shiny/' : '';
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${folder}${dexId}.png`;
}

const imageCache = new Map<string, HTMLImageElement>();
const loadedFlags = new Map<string, boolean>();

export function getCachedSprite(dexId: number, shiny = false): HTMLImageElement | null {
  const key = `${currentStyle}_${dexId}_${shiny ? 's' : 'n'}`;
  const existing = imageCache.get(key);
  if (existing) {
    return loadedFlags.get(key) ? existing : null;
  }
  const img = new Image();
  img.crossOrigin = 'anonymous';
  loadedFlags.set(key, false);
  imageCache.set(key, img);
  img.onload = () => loadedFlags.set(key, true);
  img.src = getGbaSpriteUrl(dexId, shiny);
  return null;
}
