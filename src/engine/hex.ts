import { HexCoord } from '../data/types';

export const BOARD_ROWS = 8; // 0..3 enemy, 4..7 player
export const BOARD_COLS = 7;
export const PLAYER_START_ROW = 4;

export interface CubeCoord {
  q: number;
  r: number;
  s: number;
}

/**
 * Odd-r horizontal layout offset -> cube conversion.
 */
export function offsetToCube(row: number, col: number): CubeCoord {
  const q = col - ((row - (row & 1)) >> 1);
  const r = row;
  const s = -q - r;
  return { q, r, s };
}

export function hexDistance(a: HexCoord, b: HexCoord): number {
  const ca = offsetToCube(a.row, a.col);
  const cb = offsetToCube(b.row, b.col);
  return Math.max(
    Math.abs(ca.q - cb.q),
    Math.abs(ca.r - cb.r),
    Math.abs(ca.s - cb.s)
  );
}

export function isValidHex(row: number, col: number): boolean {
  return row >= 0 && row < BOARD_ROWS && col >= 0 && col < BOARD_COLS;
}

export function getHexNeighbors(row: number, col: number): HexCoord[] {
  const isOdd = (row & 1) === 1;
  const dirs = isOdd
    ? [
        [0, 1],
        [0, -1],
        [-1, 0],
        [-1, 1],
        [1, 0],
        [1, 1],
      ]
    : [
        [0, 1],
        [0, -1],
        [-1, -1],
        [-1, 0],
        [1, -1],
        [1, 0],
      ];

  const out: HexCoord[] = [];
  for (const [dr, dc] of dirs) {
    const nr = row + dr;
    const nc = col + dc;
    if (isValidHex(nr, nc)) {
      out.push({ row: nr, col: nc });
    }
  }
  return out;
}

export function hexKey(row: number, col: number): string {
  return `${row},${col}`;
}

/**
 * BFS pathfinding to find the best next step toward a target hex,
 * avoiding currently occupied hexes.
 */
export function findNextStepToward(
  from: HexCoord,
  target: HexCoord,
  occupied: Set<string>
): HexCoord | null {
  const targetKey = hexKey(target.row, target.col);
  const queue: { coord: HexCoord; firstStep: HexCoord | null }[] = [
    { coord: from, firstStep: null },
  ];
  const visited = new Set<string>([hexKey(from.row, from.col)]);

  let bestFallback: HexCoord | null = null;
  let bestFallbackDist = hexDistance(from, target);

  while (queue.length > 0) {
    const current = queue.shift()!;
    const neighbors = getHexNeighbors(current.coord.row, current.coord.col);

    // Sort neighbors closer to target for natural movement
    neighbors.sort((a, b) => hexDistance(a, target) - hexDistance(b, target));

    for (const next of neighbors) {
      const k = hexKey(next.row, next.col);
      if (k === targetKey) {
        return current.firstStep;
      }
      if (visited.has(k) || occupied.has(k)) continue;
      visited.add(k);

      const firstStep = current.firstStep ?? next;
      const d = hexDistance(next, target);
      if (d < bestFallbackDist) {
        bestFallbackDist = d;
        bestFallback = firstStep;
      }
      queue.push({ coord: next, firstStep });
    }
  }

  return bestFallback;
}

/**
 * Pointy-top hex center in pixels for odd-r layout.
 */
export function hexToPixel(
  row: number,
  col: number,
  hexSize: number,
  originX: number,
  originY: number
): { x: number; y: number } {
  const width = Math.sqrt(3) * hexSize;
  const horiz = width;
  const vert = hexSize * 1.5;
  const x = originX + col * horiz + (row & 1 ? width / 2 : 0);
  const y = originY + row * vert;
  return { x, y };
}

export function findHexAtPixel(
  px: number,
  py: number,
  hexSize: number,
  originX: number,
  originY: number
): HexCoord | null {
  let closest: HexCoord | null = null;
  let minDist = hexSize * 0.94;
  for (let row = 0; row < BOARD_ROWS; row++) {
    for (let col = 0; col < BOARD_COLS; col++) {
      const center = hexToPixel(row, col, hexSize, originX, originY);
      const dist = Math.hypot(px - center.x, py - center.y);
      if (dist < minDist) {
        minDist = dist;
        closest = { row, col };
      }
    }
  }
  return closest;
}
