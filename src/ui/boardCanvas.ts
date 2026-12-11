import { HELD_ITEM_MAP } from '../data/items';
import { getPokemonStage, POKEMON_MAP } from '../data/pokemon';
import { TYPE_COLORS } from '../data/synergies';
import { CombatUnit, HexCoord, UnitInstance } from '../data/types';
import { getPveEncounter } from '../engine/bots';
import { GameEngine } from '../engine/game';
import {
  BOARD_COLS,
  BOARD_ROWS,
  findHexAtPixel,
  hexToPixel,
  PLAYER_START_ROW,
} from '../engine/hex';
import { getCachedSprite } from './sprites';

export interface BoardInteractionCallbacks {
  onSelectUnit: (uid: string | null) => void;
  onHexClicked: (hex: HexCoord) => void;
  onBoardDropUnit: (uid: string, hex: HexCoord) => void;
  onUnitDraggedOffBoard?: (uid: string, clientX: number, clientY: number) => void;
  getSelectedUid: () => string | null;
  getTargetingLabel: () => string | null;
}

export class HexBoardCanvas {
  readonly canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private engine: GameEngine;
  private callbacks: BoardInteractionCallbacks;

  private hexSize = 36;
  private originX = 240;
  private originY = 100;

  hoverHex: HexCoord | null = null;
  draggingUid: string | null = null;
  private dragPointer: { x: number; y: number } | null = null;
  private dragStart: { x: number; y: number } | null = null;
  private didDrag = false;
  private animTime = 0;

  constructor(
    canvas: HTMLCanvasElement,
    engine: GameEngine,
    callbacks: BoardInteractionCallbacks
  ) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.engine = engine;
    this.callbacks = callbacks;

    this.bindEvents();
    this.resize();
  }

  resize(): void {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(640, Math.floor(rect.width));
    const height = Math.max(480, Math.floor(rect.height));

    this.canvas.width = width * dpr;
    this.canvas.height = height * dpr;
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Reserve HUD breathing room: top ~62px, bottom ~238px (bench + floating TFT shop), sides ~190px each
    const topSafe = 66;
    const bottomSafe = 244;
    const sideSafe = Math.min(205, Math.max(120, Math.floor(width * 0.14)));

    const availW = Math.max(360, width - sideSafe * 2);
    const availH = Math.max(260, height - topSafe - bottomSafe);

    const maxHexW = availW / ((BOARD_COLS + 0.6) * Math.sqrt(3));
    const maxHexH = availH / (BOARD_ROWS * 1.5 + 0.7);
    this.hexSize = Math.max(22, Math.min(44, Math.floor(Math.min(maxHexW, maxHexH))));

    const totalW = (BOARD_COLS - 0.5) * Math.sqrt(3) * this.hexSize;
    const totalH = (BOARD_ROWS - 1) * 1.5 * this.hexSize;
    this.originX = Math.round((width - totalW) / 2);
    this.originY = Math.round(topSafe + (availH - totalH) / 2);
  }

  private getCanvasPoint(clientX: number, clientY: number): { x: number; y: number } {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  }

  private bindEvents(): void {
    this.canvas.addEventListener('pointermove', (e) => {
      const pt = this.getCanvasPoint(e.clientX, e.clientY);
      this.hoverHex = findHexAtPixel(pt.x, pt.y, this.hexSize, this.originX, this.originY);

      if (this.draggingUid && this.dragStart) {
        this.dragPointer = pt;
        if (Math.hypot(pt.x - this.dragStart.x, pt.y - this.dragStart.y) > 8) {
          this.didDrag = true;
        }
      }
    });

    this.canvas.addEventListener('pointerleave', () => {
      this.hoverHex = null;
    });

    this.canvas.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      const pt = this.getCanvasPoint(e.clientX, e.clientY);
      const hex = findHexAtPixel(pt.x, pt.y, this.hexSize, this.originX, this.originY);
      if (!hex) {
        this.callbacks.onSelectUnit(null);
        return;
      }

      if (this.engine.phase === 'prep' && !this.callbacks.getTargetingLabel()) {
        const unit = this.engine.boardUnits.find(
          (u) => u.row === hex.row && u.col === hex.col
        );
        if (unit) {
          this.draggingUid = unit.uid;
          this.dragStart = pt;
          this.dragPointer = pt;
          this.didDrag = false;
          this.canvas.setPointerCapture(e.pointerId);
          return;
        }
      }

      this.callbacks.onHexClicked(hex);
    });

    this.canvas.addEventListener('pointerup', (e) => {
      if (!this.draggingUid) return;
      const uid = this.draggingUid;
      const wasDrag = this.didDrag;
      this.draggingUid = null;
      this.dragPointer = null;
      this.dragStart = null;
      this.didDrag = false;

      if (this.canvas.hasPointerCapture(e.pointerId)) {
        this.canvas.releasePointerCapture(e.pointerId);
      }

      const pt = this.getCanvasPoint(e.clientX, e.clientY);
      const hex = findHexAtPixel(pt.x, pt.y, this.hexSize, this.originX, this.originY);

      if (!wasDrag) {
        this.callbacks.onSelectUnit(uid);
        return;
      }

      if (hex && hex.row >= PLAYER_START_ROW) {
        this.callbacks.onBoardDropUnit(uid, hex);
      } else {
        this.callbacks.onUnitDraggedOffBoard?.(uid, e.clientX, e.clientY);
      }
    });

    this.canvas.addEventListener('dragover', (e) => {
      e.preventDefault();
      const pt = this.getCanvasPoint(e.clientX, e.clientY);
      this.hoverHex = findHexAtPixel(pt.x, pt.y, this.hexSize, this.originX, this.originY);
    });

    this.canvas.addEventListener('drop', (e) => {
      e.preventDefault();
      const pt = this.getCanvasPoint(e.clientX, e.clientY);
      const hex = findHexAtPixel(pt.x, pt.y, this.hexSize, this.originX, this.originY);
      if (!hex) return;

      const unitUid = e.dataTransfer?.getData('text/unit-uid');
      if (unitUid && hex.row >= PLAYER_START_ROW) {
        this.callbacks.onBoardDropUnit(unitUid, hex);
        return;
      }

      const itemEntryId = e.dataTransfer?.getData('text/item-entry-id');
      if (itemEntryId) {
        const target = this.engine.boardUnits.find(
          (u) => u.row === hex.row && u.col === hex.col
        );
        if (target) {
          this.engine.equipItemToUnit(itemEntryId, target.uid);
        }
        return;
      }

      const clonerBallId = e.dataTransfer?.getData('text/cloner-ball-id');
      if (clonerBallId) {
        const target = this.engine.boardUnits.find(
          (u) => u.row === hex.row && u.col === hex.col
        );
        if (target) {
          this.engine.useClonerBallOnUnit(clonerBallId, target.uid);
        }
      }
    });
  }

  private drawHexPolygon(
    cx: number,
    cy: number,
    radius: number,
    fill: string,
    stroke: string,
    lineWidth = 1.5
  ): void {
    const ctx = this.ctx;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 180) * (60 * i - 30);
      const x = cx + radius * Math.cos(angle);
      const y = cy + radius * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  private drawGbaStadiumBackdrop(width: number, height: number): void {
    const ctx = this.ctx;
    const center = hexToPixel(3.5, 3, this.hexSize, this.originX, this.originY);

    // Rich Viridian / Indigo Plateau Stadium ground gradient
    const bg = ctx.createRadialGradient(
      center.x,
      center.y,
      40,
      center.x,
      center.y,
      Math.max(width, height) * 0.78
    );
    bg.addColorStop(0, '#1e4234');
    bg.addColorStop(0.55, '#132a22');
    bg.addColorStop(1, '#081210');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Subtle pixel-grid stadium grass texture
    ctx.save();
    ctx.strokeStyle = 'rgba(134, 239, 172, 0.035)';
    ctx.lineWidth = 1;
    const step = 36;
    for (let x = 0; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Outer stadium stone arena deck behind the hex grid
    const topLeft = hexToPixel(0, 0, this.hexSize, this.originX, this.originY);
    const botRight = hexToPixel(BOARD_ROWS - 1, BOARD_COLS - 1, this.hexSize, this.originX, this.originY);
    const padX = this.hexSize * 1.45;
    const padY = this.hexSize * 1.15;
    const rx = topLeft.x - padX;
    const ry = topLeft.y - padY;
    const rw = botRight.x - topLeft.x + padX * 2 + this.hexSize * 0.85;
    const rh = botRight.y - topLeft.y + padY * 2;

    // Stadium platform shadow & rim
    ctx.fillStyle = 'rgba(6, 13, 11, 0.65)';
    ctx.beginPath();
    ctx.roundRect(rx - 8, ry - 6, rw + 16, rh + 18, 22);
    ctx.fill();

    const deckGrad = ctx.createLinearGradient(0, ry, 0, ry + rh);
    deckGrad.addColorStop(0, '#221c2e');
    deckGrad.addColorStop(0.49, '#1c242b');
    deckGrad.addColorStop(0.51, '#1a3529');
    deckGrad.addColorStop(1, '#132b21');
    ctx.fillStyle = deckGrad;
    ctx.beginPath();
    ctx.roundRect(rx, ry, rw, rh, 18);
    ctx.fill();

    ctx.strokeStyle = 'rgba(110, 231, 183, 0.28)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Subtle Pokéball stadium court mark in center
    const midX = rx + rw / 2;
    const midY = ry + rh / 2;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(midX, midY, this.hexSize * 2.1, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(midX, midY, this.hexSize * 0.6, 0, Math.PI * 2);
    ctx.stroke();

    // Glowing arena corner pylons
    const corners = [
      [rx + 12, ry + 12],
      [rx + rw - 12, ry + 12],
      [rx + 12, ry + rh - 12],
      [rx + rw - 12, ry + rh - 12],
    ];
    for (const [cx, cy] of corners) {
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fillStyle = cy < midY ? '#f87171' : '#4ade80';
      ctx.fill();
    }

    ctx.restore();
  }

  render(dt: number): void {
    this.animTime += dt;
    const ctx = this.ctx;
    const width = this.canvas.clientWidth;
    const height = this.canvas.clientHeight;

    ctx.clearRect(0, 0, width, height);
    this.drawGbaStadiumBackdrop(width, height);

    const selectedUid = this.callbacks.getSelectedUid();
    const targetingLabel = this.callbacks.getTargetingLabel();

    // Draw all 8x7 hex tiles
    for (let row = 0; row < BOARD_ROWS; row++) {
      for (let col = 0; col < BOARD_COLS; col++) {
        const { x, y } = hexToPixel(row, col, this.hexSize, this.originX, this.originY);
        const isPlayerSide = row >= PLAYER_START_ROW;
        const isFrontlineRow = row === PLAYER_START_ROW;
        const isHover =
          this.hoverHex !== null &&
          this.hoverHex.row === row &&
          this.hoverHex.col === col;

        let fill = isPlayerSide
          ? isFrontlineRow
            ? 'rgba(42, 99, 73, 0.85)'
            : (row + col) % 2 === 0
            ? 'rgba(32, 74, 56, 0.8)'
            : 'rgba(28, 65, 49, 0.8)'
          : (row + col) % 2 === 0
          ? 'rgba(49, 39, 64, 0.78)'
          : 'rgba(41, 33, 54, 0.78)';

        let stroke = isPlayerSide
          ? isFrontlineRow
            ? 'rgba(250, 204, 21, 0.45)'
            : 'rgba(74, 222, 128, 0.3)'
          : 'rgba(167, 139, 250, 0.25)';
        let lineW = isFrontlineRow ? 1.8 : 1.3;

        if (isHover && isPlayerSide && this.engine.phase === 'prep') {
          fill = 'rgba(52, 132, 92, 0.95)';
          stroke = targetingLabel ? '#facc15' : '#86efac';
          lineW = 2.8;
        }

        this.drawHexPolygon(x, y, this.hexSize - 2, fill, stroke, lineW);
      }
    }

    // Frontline Tactical Label during prep so players know Row 1 = Tank/Vanguard!
    if (this.engine.phase === 'prep') {
      const flLeft = hexToPixel(PLAYER_START_ROW, 0, this.hexSize, this.originX, this.originY);
      const flRight = hexToPixel(
        PLAYER_START_ROW,
        BOARD_COLS - 1,
        this.hexSize,
        this.originX,
        this.originY
      );
      const midX = (flLeft.x + flRight.x) / 2;
      const lineY = flLeft.y - this.hexSize * 0.98;

      ctx.save();
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.32)';
      ctx.setLineDash([6, 6]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(flLeft.x - this.hexSize * 0.9, lineY);
      ctx.lineTo(flRight.x + this.hexSize * 0.9, lineY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = 'bold 10px "Chakra Petch", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(10, 20, 17, 0.88)';
      ctx.beginPath();
      ctx.roundRect(midX - 138, lineY - 9, 276, 16, 8);
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.fillText('🛡️ 1ª FILEIRA: LINHA DE FRENTE (+Armadura & Agro)', midX, lineY + 2.5);
      ctx.restore();
    }

    // Draw units depending on phase
    if (this.engine.phase === 'combat' || this.engine.phase === 'round_end') {
      if (this.engine.combat) {
        this.renderCombat(this.engine.combat);
      }
    } else {
      this.renderPrepBoard(selectedUid);
    }

    // Targeting mode hint banner
    if (targetingLabel) {
      ctx.save();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2;
      const bw = 400;
      const bh = 30;
      const bx = (width - bw) / 2;
      const by = 68;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 12px "Chakra Petch", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(targetingLabel, width / 2, by + 19);
      ctx.restore();
    }
  }

  private renderPrepBoard(selectedUid: string | null): void {
    if (this.engine.nextRoundIsPve) {
      const pve = getPveEncounter(this.engine.stage, this.engine.subRound);
      for (const wild of pve.units) {
        const { x, y } = hexToPixel(wild.row, wild.col, this.hexSize, this.originX, this.originY);
        this.drawUnitSprite(wild, x, y, {
          team: 'enemy',
          ghost: true,
          selected: false,
        });
      }
    }

    for (const unit of this.engine.boardUnits) {
      if (this.draggingUid === unit.uid && this.didDrag && this.dragPointer) {
        continue;
      }
      const { x, y } = hexToPixel(unit.row, unit.col, this.hexSize, this.originX, this.originY);
      this.drawUnitSprite(unit, x, y, {
        team: 'player',
        ghost: false,
        selected: unit.uid === selectedUid,
      });
    }

    if (this.draggingUid && this.didDrag && this.dragPointer) {
      const unit = this.engine.units.find((u) => u.uid === this.draggingUid);
      if (unit) {
        this.drawUnitSprite(unit, this.dragPointer.x, this.dragPointer.y, {
          team: 'player',
          ghost: false,
          selected: true,
        });
      }
    }
  }

  private renderCombat(combat: NonNullable<GameEngine['combat']>): void {
    const ctx = this.ctx;

    for (const ring of combat.rings) {
      const pt = this.interpolatedHexPixel(ring.y, ring.x);
      const r = ring.progress * ring.maxRadius * this.hexSize * 1.45;
      ctx.save();
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, Math.max(4, r), 0, Math.PI * 2);
      ctx.strokeStyle = ring.color;
      ctx.globalAlpha = Math.max(0, 1 - ring.progress);
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = ring.color;
      ctx.globalAlpha = Math.max(0, (1 - ring.progress) * 0.22);
      ctx.fill();
      ctx.restore();
    }

    const living = combat.units
      .filter((u) => u.alive)
      .sort((a, b) => a.y - b.y);

    for (const u of living) {
      this.drawCombatUnit(u);
    }

    for (const p of combat.projectiles) {
      const from = this.interpolatedHexPixel(p.fromY, p.fromX);
      const to = this.interpolatedHexPixel(p.toY, p.toX);
      const x = from.x + (to.x - from.x) * p.progress;
      const y = from.y + (to.y - from.y) * p.progress;

      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = p.isSkill ? 14 : 6;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    for (const ft of combat.floatingTexts) {
      const pt = this.interpolatedHexPixel(ft.y, ft.x);
      ctx.save();
      ctx.globalAlpha = Math.min(1, ft.life * 1.4);
      ctx.font = ft.big
        ? 'bold 14px "Chakra Petch", sans-serif'
        : 'bold 12px "Chakra Petch", sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.9)';
      ctx.strokeText(ft.text, pt.x, pt.y - this.hexSize * 0.55);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, pt.x, pt.y - this.hexSize * 0.55);
      ctx.restore();
    }
  }

  private interpolatedHexPixel(rowFloat: number, colFloat: number): { x: number; y: number } {
    const r0 = Math.max(0, Math.min(BOARD_ROWS - 1, Math.floor(rowFloat)));
    const r1 = Math.max(0, Math.min(BOARD_ROWS - 1, Math.ceil(rowFloat)));
    const frac = rowFloat - r0;
    const p0 = hexToPixel(r0, colFloat, this.hexSize, this.originX, this.originY);
    const p1 = hexToPixel(r1, colFloat, this.hexSize, this.originX, this.originY);
    return {
      x: p0.x + (p1.x - p0.x) * frac,
      y: p0.y + (p1.y - p0.y) * frac,
    };
  }

  private drawUnitSprite(
    unit: UnitInstance,
    x: number,
    y: number,
    opts: { team: 'player' | 'enemy'; ghost: boolean; selected: boolean }
  ): void {
    const ctx = this.ctx;
    const sp = POKEMON_MAP[unit.speciesId];
    const stage = getPokemonStage(unit.speciesId, unit.stars);
    const primaryColor = TYPE_COLORS[sp.types[0]] ?? '#94a3b8';

    ctx.save();
    if (opts.ghost) ctx.globalAlpha = 0.6;

    if (opts.selected) {
      ctx.beginPath();
      ctx.arc(x, y + 6, this.hexSize * 0.68, 0, Math.PI * 2);
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 3;
      ctx.stroke();
    } else if (unit.stars === 3) {
      ctx.beginPath();
      ctx.arc(x, y + 6, this.hexSize * 0.65, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(250, 204, 21, 0.22)';
      ctx.fill();
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Shadow disc
    ctx.beginPath();
    ctx.ellipse(x, y + this.hexSize * 0.44, this.hexSize * 0.45, this.hexSize * 0.18, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fill();

    // Frontline shield indicator on row 4 units
    if (!opts.ghost && opts.team === 'player' && unit.row === PLAYER_START_ROW) {
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('🛡️', x + this.hexSize * 0.52, y - this.hexSize * 0.42);
    }

    const bob = Math.sin(this.animTime * 4 + x * 0.05) * 2;
    const spriteSize = Math.round(this.hexSize * (unit.stars === 3 ? 1.85 : unit.stars === 2 ? 1.68 : 1.52));
    const img = getCachedSprite(stage.dexId, Boolean(stage.shiny));

    if (img) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, x - spriteSize / 2, y - spriteSize / 2 - 4 + bob, spriteSize, spriteSize);
    } else {
      ctx.beginPath();
      ctx.arc(x, y - 2 + bob, this.hexSize * 0.44, 0, Math.PI * 2);
      ctx.fillStyle = primaryColor;
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 11px "Chakra Petch", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(stage.name.slice(0, 3).toUpperCase(), x, y + 2 + bob);
    }

    const starText = '★'.repeat(unit.stars);
    ctx.font = 'bold 11px "Chakra Petch", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = unit.stars === 3 ? '#facc15' : unit.stars === 2 ? '#e2e8f0' : '#fb923c';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.strokeText(starText, x, y - this.hexSize * 0.56);
    ctx.fillText(starText, x, y - this.hexSize * 0.56);

    if (unit.items.length > 0) {
      const spacing = 14;
      const startX = x - ((unit.items.length - 1) * spacing) / 2;
      unit.items.forEach((itId, idx) => {
        const item = HELD_ITEM_MAP[itId];
        if (!item) return;
        ctx.font = '11px sans-serif';
        ctx.fillText(item.icon, startX + idx * spacing, y + this.hexSize * 0.62);
      });
    }

    if (opts.ghost) {
      ctx.font = 'bold 10px "Chakra Petch", sans-serif';
      ctx.fillStyle = '#fca5a5';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.5;
      ctx.strokeText(stage.name, x, y + this.hexSize * 0.62);
      ctx.fillText(stage.name, x, y + this.hexSize * 0.62);
    }

    ctx.restore();
  }

  private drawCombatUnit(u: CombatUnit): void {
    const ctx = this.ctx;
    const pt = this.interpolatedHexPixel(u.y, u.x);
    const x = pt.x;
    const y = pt.y;
    const sp = POKEMON_MAP[u.speciesId];
    const primaryColor = TYPE_COLORS[sp.types[0]] ?? '#94a3b8';

    ctx.save();

    // Base ring (+ golden guard aura if frontline Vanguard active!)
    ctx.beginPath();
    ctx.ellipse(x, y + this.hexSize * 0.42, this.hexSize * 0.48, this.hexSize * 0.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = u.team === 'player' ? 'rgba(74, 222, 128, 0.35)' : 'rgba(248, 113, 113, 0.35)';
    ctx.fill();
    ctx.strokeStyle = u.frontlineGuardTimer > 0 ? '#facc15' : u.team === 'player' ? '#4ade80' : '#f87171';
    ctx.lineWidth = u.frontlineGuardTimer > 0 ? 2.4 : 1.6;
    ctx.stroke();

    if (u.castFlash > 0) {
      ctx.beginPath();
      ctx.arc(x, y, this.hexSize * 0.72, 0, Math.PI * 2);
      ctx.fillStyle = sp.skill.color;
      ctx.globalAlpha = u.castFlash * 0.65;
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    const bob = Math.sin(this.animTime * 9 + x * 0.1) * 2;
    const spriteSize = Math.round(this.hexSize * (u.stars === 3 ? 1.85 : u.stars === 2 ? 1.68 : 1.52));
    const img = getCachedSprite(u.dexId, u.shiny);

    if (img) {
      ctx.imageSmoothingEnabled = false;
      if (u.hitFlash > 0) {
        ctx.filter = 'brightness(2.2)';
      }
      ctx.drawImage(img, x - spriteSize / 2, y - spriteSize / 2 - 4 + bob, spriteSize, spriteSize);
      ctx.filter = 'none';
    } else {
      ctx.beginPath();
      ctx.arc(x, y - 2 + bob, this.hexSize * 0.44, 0, Math.PI * 2);
      ctx.fillStyle = primaryColor;
      ctx.fill();
    }

    if (u.stunTimer > 0) {
      ctx.font = '13px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('💫', x, y - this.hexSize * 0.95);
    }

    // HP & PP Bars
    const barW = Math.max(38, this.hexSize * 1.18);
    const barH = 6;
    const barX = x - barW / 2;
    const barY = y - this.hexSize * 0.74;

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(barX - 1, barY - 1, barW + 2, barH + 5);

    const hpPct = Math.max(0, Math.min(1, u.hp / u.maxHp));
    ctx.fillStyle = u.team === 'player' ? '#22c55e' : '#ef4444';
    ctx.fillRect(barX, barY, barW * hpPct, barH);

    if (u.shield > 0) {
      const shPct = Math.min(1, u.shield / u.maxHp);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(barX, barY, barW * shPct, 3);
    }

    const manaPct = Math.max(0, Math.min(1, u.mana / u.maxMana));
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(barX, barY + barH + 1, barW * manaPct, 3);

    ctx.font = 'bold 10px "Chakra Petch", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = u.stars === 3 ? '#facc15' : u.stars === 2 ? '#e2e8f0' : '#fb923c';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.5;
    ctx.strokeText('★'.repeat(u.stars), x, barY - 3);
    ctx.fillText('★'.repeat(u.stars), x, barY - 3);

    if (u.poisonStacks > 0) {
      ctx.fillStyle = '#c084fc';
      ctx.beginPath();
      ctx.arc(barX + barW + 5, barY + 3, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    if (u.burnTimer > 0) {
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(barX - 5, barY + 3, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}
