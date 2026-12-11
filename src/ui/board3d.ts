import * as THREE from 'three';
import { GYM_BADGE_MAP } from '../data/events';
import { getPokemonStage, POKEMON_MAP } from '../data/pokemon';
import { ActiveSynergy, CombatUnit, HexCoord, UnitInstance } from '../data/types';
import { applyWeatherToUnit } from '../data/weather';
import { getPveEncounter } from '../engine/bots';
import { buildCombatUnit } from '../engine/combat';
import { GameEngine } from '../engine/game';
import { BOARD_COLS, BOARD_ROWS, hexDistance, PLAYER_START_ROW } from '../engine/hex';
import {
  getArenaAnimatedUrl,
  getDexProportion,
  getFallbackSpriteUrl,
  getGbaSpriteUrl,
  getVisualStyle,
  onVisualStyleChange,
} from './sprites';
import { Vfx3DManager } from './vfx3d';

export interface ScoutedBoardView {
  trainerId: string;
  trainerName: string;
  units: UnitInstance[];
  synergies: ActiveSynergy[];
}

export interface BoardInteractionCallbacks {
  onSelectUnit: (uid: string | null) => void;
  onHexClicked: (hex: HexCoord) => void;
  onBoardDropUnit: (uid: string, hex: HexCoord) => void;
  onUnitDraggedOffBoard?: (uid: string, clientX: number, clientY: number) => void;
  onBoardDragStateChange?: (uid: string | null) => void;
  getSelectedUid: () => string | null;
  getHeldUid: () => string | null;
  getTargetingLabel: () => string | null;
  getScoutedView?: () => ScoutedBoardView | null;
}

const HEX_R = 0.84;
const HEX_W = Math.sqrt(3) * HEX_R;
const HEX_V = 1.5 * HEX_R;

interface HexTileMesh {
  row: number;
  col: number;
  mesh: THREE.Mesh;
  rim: THREE.LineLoop;
  baseY: number;
  baseColor: number;
}

interface UnitSpriteRig {
  group: THREE.Group;
  shadow: THREE.Mesh;
  ring: THREE.Mesh;
  aura: THREE.Mesh;
  rootSnare: THREE.Mesh;
  imgEl: HTMLImageElement;
  textureKey: string;
}

// =========================================================
// PROCEDURAL CANVAS TEXTURES FOR RICH 3D STADIUM FEEL
// =========================================================

function createSoftShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  g.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  g.addColorStop(0.55, 'rgba(0, 0, 0, 0.34)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGlowHaloTexture(hexColor: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.28, hexColor);
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createHexSurfaceTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;

  const g = ctx.createRadialGradient(64, 64, 10, 64, 64, 64);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.75, '#d8e6df');
  g.addColorStop(1, '#9ab5a9');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);

  // Subtle organic turf/stone micro-grain
  for (let i = 0; i < 180; i++) {
    const x = Math.random() * 128;
    const y = Math.random() * 128;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)';
    ctx.fillRect(x, y, 3, 2);
  }

  // Subtle inner hex highlight ring
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 180) * (60 * i);
    const x = 64 + Math.cos(a) * 52;
    const y = 64 + Math.sin(a) * 52;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStadiumCourtTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  ctx.clearRect(0, 0, 512, 512);

  // Center Pokéball arena court emblem
  ctx.strokeStyle = 'rgba(254, 240, 138, 0.22)';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(256, 256, 170, 0, Math.PI * 2);
  ctx.stroke();

  // Horizontal court divide
  ctx.beginPath();
  ctx.moveTo(24, 256);
  ctx.lineTo(208, 256);
  ctx.moveTo(304, 256);
  ctx.lineTo(488, 256);
  ctx.stroke();

  // Inner Pokéball button
  ctx.beginPath();
  ctx.arc(256, 256, 48, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(254, 240, 138, 0.1)';
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Rich WebGL 3D Indigo League / Kanto Pokémon Stadium Arena
 * Supports high-res 3D Pokémon HOME renders + classic GBA toggle,
 * sculpted 3D amphitheater, floodlights, water moat, and 3D elemental VFX.
 */
export class Board3DRenderer {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private animUnitsLayer: HTMLElement;
  private overlayCanvas: HTMLCanvasElement;
  private overlayCtx: CanvasRenderingContext2D;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private raycaster = new THREE.Raycaster();
  private dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.35);

  private engine: GameEngine;
  private callbacks: BoardInteractionCallbacks;

  private hexTiles: HexTileMesh[] = [];
  private hexMeshes: THREE.Mesh[] = [];
  private pillarOrbs: THREE.Mesh[] = [];
  private waterMesh!: THREE.Mesh;
  private sunLight!: THREE.DirectionalLight;
  private dustPoints!: THREE.Points;
  private activeWeatherId: string | null = null;

  private unitRigs = new Map<string, UnitSpriteRig>();
  private barVisuals = new Map<
    string,
    {
      displayHp: number;
      trailHp: number;
      trailHold: number;
      displayShield: number;
      displayMana: number;
      faintTimer: number;
    }
  >();
  private softShadowTex: THREE.CanvasTexture;
  private unsubStyle?: () => void;

  // Dynamic 3D combat VFX manager
  private vfx!: Vfx3DManager;
  private readonly baseCamPos = new THREE.Vector3(0, 12.1, 14.3);
  private readonly baseCamTarget = new THREE.Vector3(0, -0.35, 1.25);

  hoverHex: HexCoord | null = null;
  draggingUid: string | null = null;
  private dragWorldPos = new THREE.Vector3();
  private dragStartScreen: { x: number; y: number } | null = null;
  private didDrag = false;
  private animTime = 0;

  constructor(
    container: HTMLElement,
    engine: GameEngine,
    callbacks: BoardInteractionCallbacks
  ) {
    this.container = container;
    this.engine = engine;
    this.callbacks = callbacks;

    this.softShadowTex = createSoftShadowTexture();

    // WebGL Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;
    this.renderer.domElement.className = 'arena-webgl-canvas';
    this.container.appendChild(this.renderer.domElement);

    // Live Animated 3D Pokémon Layer (perspective-projected & depth-sorted)
    this.animUnitsLayer = document.createElement('div');
    this.animUnitsLayer.className = 'arena-animated-units';
    this.container.appendChild(this.animUnitsLayer);

    // Synced 2D HUD Overlay Canvas (always crisp on top of Pokémon)
    this.overlayCanvas = document.createElement('canvas');
    this.overlayCanvas.className = 'arena-overlay-canvas';
    this.container.appendChild(this.overlayCanvas);
    this.overlayCtx = this.overlayCanvas.getContext('2d')!;

    // Scene & Atmosphere
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x09161d);
    this.scene.fog = new THREE.FogExp2(0x09161d, 0.019);

    // Angled TFT Perspective Camera
    this.camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.1, 160);
    this.camera.position.copy(this.baseCamPos);
    this.camera.lookAt(this.baseCamTarget);

    this.setupLighting();
    this.buildStadiumEnvironment();
    this.buildHexBoard();
    this.vfx = new Vfx3DManager(this.scene);

    // Clear texture cache cleanly when toggling 3D HOME <-> GBA Pixel mode
    this.unsubStyle = onVisualStyleChange(() => {
      for (const [, rig] of this.unitRigs) {
        rig.textureKey = '';
      }
    });

    this.bindEvents();
    this.resize();
  }

  private gridToWorld(row: number, col: number): THREE.Vector3 {
    const totalW = (BOARD_COLS - 0.5) * HEX_W;
    const totalD = (BOARD_ROWS - 1) * HEX_V;
    const x = col * HEX_W + (row & 1 ? HEX_W / 2 : 0) - totalW / 2;
    const z = row * HEX_V - totalD / 2;
    return new THREE.Vector3(x, 0, z);
  }

  private gridFloatToWorld(rowFloat: number, colFloat: number): THREE.Vector3 {
    const r0 = Math.max(0, Math.min(BOARD_ROWS - 1, Math.floor(rowFloat)));
    const r1 = Math.max(0, Math.min(BOARD_ROWS - 1, Math.ceil(rowFloat)));
    const frac = rowFloat - r0;
    const w0 = this.gridToWorld(r0, colFloat);
    const w1 = this.gridToWorld(r1, colFloat);
    return w0.lerp(w1, frac);
  }

  private setupLighting(): void {
    const hemi = new THREE.HemisphereLight(0xc7f9e5, 0x1a192c, 0.95);
    this.scene.add(hemi);

    this.sunLight = new THREE.DirectionalLight(0xfff7ed, 1.55);
    this.sunLight.position.set(10, 19, 11);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 52;
    this.sunLight.shadow.camera.left = -15;
    this.sunLight.shadow.camera.right = 15;
    this.sunLight.shadow.camera.top = 15;
    this.sunLight.shadow.camera.bottom = -15;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);

    // Warm stadium spotlights from opposite sides
    const emeraldRim = new THREE.PointLight(0x34d399, 2.8, 25);
    emeraldRim.position.set(-8.2, 5.2, 6.2);
    this.scene.add(emeraldRim);

    const crimsonRim = new THREE.PointLight(0xfb7185, 2.6, 25);
    crimsonRim.position.set(8.2, 5.2, -6.2);
    this.scene.add(crimsonRim);

    const goldOverhead = new THREE.PointLight(0xfef08a, 1.4, 24);
    goldOverhead.position.set(0, 8.5, 0);
    this.scene.add(goldOverhead);
  }

  private buildStadiumEnvironment(): void {
    // 1. Shimmering Water Moat surrounding the Indigo League Stadium Island
    this.waterMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(110, 110),
      new THREE.MeshStandardMaterial({
        color: 0x0c3448,
        emissive: 0x072638,
        emissiveIntensity: 0.45,
        roughness: 0.18,
        metalness: 0.55,
      })
    );
    this.waterMesh.rotation.x = -Math.PI / 2;
    this.waterMesh.position.y = -1.15;
    this.waterMesh.receiveShadow = true;
    this.scene.add(this.waterMesh);

    // 2. Sculpted Multi-Tiered Stone Island & Arena Deck
    const cliffBase = new THREE.Mesh(
      new THREE.CylinderGeometry(11.6, 13.4, 1.2, 8),
      new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        roughness: 0.88,
        metalness: 0.12,
      })
    );
    cliffBase.rotation.y = Math.PI / 8;
    cliffBase.position.set(0, -1.05, 0);
    cliffBase.receiveShadow = true;
    this.scene.add(cliffBase);

    const outerDeck = new THREE.Mesh(
      new THREE.BoxGeometry(14.2, 0.58, 12.8),
      new THREE.MeshStandardMaterial({
        color: 0x1e2b36,
        roughness: 0.62,
        metalness: 0.3,
      })
    );
    outerDeck.position.set(0, -0.44, 0);
    outerDeck.receiveShadow = true;
    outerDeck.castShadow = true;
    this.scene.add(outerDeck);

    const innerDeck = new THREE.Mesh(
      new THREE.BoxGeometry(12.8, 0.26, 11.4),
      new THREE.MeshStandardMaterial({
        color: 0x163228,
        roughness: 0.72,
        metalness: 0.15,
      })
    );
    innerDeck.position.set(0, -0.09, 0);
    innerDeck.receiveShadow = true;
    this.scene.add(innerDeck);

    // Metallic Gold Chamfer Frame around the Arena Deck
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0x854d0e,
      emissiveIntensity: 0.35,
      roughness: 0.3,
      metalness: 0.75,
    });
    const sideBarGeo = new THREE.BoxGeometry(0.16, 0.14, 12.6);
    const leftGold = new THREE.Mesh(sideBarGeo, goldMat);
    leftGold.position.set(-7.05, -0.1, 0);
    const rightGold = new THREE.Mesh(sideBarGeo, goldMat);
    rightGold.position.set(7.05, -0.1, 0);
    this.scene.add(leftGold, rightGold);

    // Glowing Energy Side Rails (Player emerald / Enemy crimson)
    const frontTrim = new THREE.Mesh(
      new THREE.BoxGeometry(13.8, 0.12, 0.18),
      new THREE.MeshStandardMaterial({
        color: 0x4ade80,
        emissive: 0x22c55e,
        emissiveIntensity: 0.9,
      })
    );
    frontTrim.position.set(0, -0.1, 6.36);
    this.scene.add(frontTrim);

    const backTrim = new THREE.Mesh(
      new THREE.BoxGeometry(13.8, 0.12, 0.18),
      new THREE.MeshStandardMaterial({
        color: 0xf87171,
        emissive: 0xef4444,
        emissiveIntensity: 0.9,
      })
    );
    backTrim.position.set(0, -0.1, -6.36);
    this.scene.add(backTrim);

    // Inlaid Pokéball Stadium Court Emblem
    const courtPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(11.6, 10.4),
      new THREE.MeshBasicMaterial({
        map: createStadiumCourtTexture(),
        transparent: true,
        depthWrite: false,
      })
    );
    courtPlane.rotation.x = -Math.PI / 2;
    courtPlane.position.set(0, 0.055, 0);
    this.scene.add(courtPlane);

    // 3. Tiered 3D Amphitheater Bleacher Walls (Back & Sides)
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x263545,
      roughness: 0.75,
      metalness: 0.2,
    });
    const accentWallMat = new THREE.MeshStandardMaterial({
      color: 0x991b1b,
      emissive: 0x450a0a,
      emissiveIntensity: 0.3,
      roughness: 0.55,
    });

    // Back grand stadium arch / bleachers behind enemy side
    for (let tier = 0; tier < 3; tier++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(14.8 + tier * 1.4, 0.52, 0.9),
        tier === 1 ? accentWallMat : wallMat
      );
      step.position.set(0, -0.2 + tier * 0.5, -7.8 - tier * 0.95);
      step.castShadow = true;
      step.receiveShadow = true;
      this.scene.add(step);
    }

    // Center Back Indigo League Giant Pokéball Monument Crest!
    const crestGroup = new THREE.Group();
    const crestRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.14, 12, 32),
      goldMat
    );
    const crestTop = new THREE.Mesh(
      new THREE.CircleGeometry(1.05, 24, 0, Math.PI),
      new THREE.MeshStandardMaterial({
        color: 0xef4444,
        emissive: 0x991b1b,
        emissiveIntensity: 0.5,
      })
    );
    const crestBot = new THREE.Mesh(
      new THREE.CircleGeometry(1.05, 24, Math.PI, Math.PI),
      new THREE.MeshStandardMaterial({
        color: 0xf1f5f9,
        emissive: 0x475569,
        emissiveIntensity: 0.2,
      })
    );
    const crestCenter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.22, 20),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xfef08a,
        emissiveIntensity: 0.75,
      })
    );
    crestCenter.rotation.x = Math.PI / 2;
    crestGroup.add(crestRing, crestTop, crestBot, crestCenter);
    crestGroup.position.set(0, 2.35, -9.2);
    this.scene.add(crestGroup);

    // 4. Four Sculpted Corner Crystal Pillars + Stadium Floodlight Towers with Glow Halos
    const pillarPositions: [number, number][] = [
      [-7.4, -6.5],
      [7.4, -6.5],
      [-7.4, 6.5],
      [7.4, 6.5],
    ];
    const pillarGeo = new THREE.CylinderGeometry(0.32, 0.48, 2.4, 6);
    const capGeo = new THREE.CylinderGeometry(0.5, 0.4, 0.25, 6);
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.55,
      metalness: 0.35,
    });
    const orbGeo = new THREE.OctahedronGeometry(0.34, 1);

    const greenHaloTex = createGlowHaloTexture('#4ade80');
    const redHaloTex = createGlowHaloTexture('#f87171');
    const lampHaloTex = createGlowHaloTexture('#fef08a');

    pillarPositions.forEach(([px, pz], idx) => {
      const pillar = new THREE.Mesh(pillarGeo, pillarMat);
      pillar.position.set(px, 0.65, pz);
      pillar.castShadow = true;
      pillar.receiveShadow = true;
      this.scene.add(pillar);

      const cap = new THREE.Mesh(capGeo, goldMat);
      cap.position.set(px, 1.9, pz);
      this.scene.add(cap);

      const isPlayerCorner = pz > 0;
      const orbColor = isPlayerCorner ? 0x4ade80 : 0xf87171;
      const orb = new THREE.Mesh(
        orbGeo,
        new THREE.MeshStandardMaterial({
          color: orbColor,
          emissive: orbColor,
          emissiveIntensity: 1.4,
          roughness: 0.15,
        })
      );
      orb.position.set(px, 2.55 + (idx % 2) * 0.14, pz);
      this.scene.add(orb);
      this.pillarOrbs.push(orb);

      // Soft additive Bloom halo around each crystal orb!
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: isPlayerCorner ? greenHaloTex : redHaloTex,
          transparent: true,
          opacity: 0.72,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      halo.scale.set(2.2, 2.2, 1);
      orb.add(halo);
    });

    // Two Tall Stadium Floodlight Towers flanking the back corners
    const towerXs = [-9.4, 9.4];
    for (const tx of towerXs) {
      const tower = new THREE.Group();
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.16, 0.26, 6.2, 8),
        pillarMat
      );
      pole.position.y = 2.6;
      pole.castShadow = true;

      const head = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 0.55, 0.45),
        new THREE.MeshStandardMaterial({
          color: 0x1e293b,
          roughness: 0.5,
          metalness: 0.5,
        })
      );
      head.position.set(0, 5.75, 0);
      head.rotation.y = tx < 0 ? 0.55 : -0.55;
      head.rotation.x = 0.35;

      const lampGlow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: lampHaloTex,
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      lampGlow.scale.set(3.4, 3.4, 1);
      lampGlow.position.set(0, 5.65, 0.25);

      tower.add(pole, head, lampGlow);
      tower.position.set(tx, -0.5, -7.2);
      this.scene.add(tower);
    }

    // 5. Lush Layered Viridian Pines, Bushes & Glowing Crystal Clusters around the Island
    const treeCoords: [number, number, number][] = [
      [-10.4, -0.75, -3.4],
      [-11.0, -0.75, 1.4],
      [-9.8, -0.75, 5.3],
      [10.4, -0.75, -3.4],
      [11.0, -0.75, 1.4],
      [9.8, -0.75, 5.3],
      [-5.6, -0.55, -10.5],
      [5.6, -0.55, -10.5],
    ];
    const trunkGeo = new THREE.CylinderGeometry(0.18, 0.28, 1.1, 6);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.9 });
    const leavesGeo1 = new THREE.ConeGeometry(1.15, 1.85, 7);
    const leavesGeo2 = new THREE.ConeGeometry(0.85, 1.5, 7);
    const leavesGeo3 = new THREE.ConeGeometry(0.55, 1.1, 7);
    const leavesMat1 = new THREE.MeshStandardMaterial({ color: 0x14532d, roughness: 0.82 });
    const leavesMat2 = new THREE.MeshStandardMaterial({ color: 0x166534, roughness: 0.8 });

    for (const [tx, ty, tz] of treeCoords) {
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(trunkGeo, trunkMat);
      trunk.position.y = 0.55;
      trunk.castShadow = true;
      const c1 = new THREE.Mesh(leavesGeo1, leavesMat1);
      c1.position.y = 1.65;
      c1.castShadow = true;
      const c2 = new THREE.Mesh(leavesGeo2, leavesMat2);
      c2.position.y = 2.55;
      c2.castShadow = true;
      const c3 = new THREE.Mesh(leavesGeo3, leavesMat2);
      c3.position.y = 3.3;
      c3.castShadow = true;
      tree.add(trunk, c1, c2, c3);
      const s = 0.82 + Math.abs(Math.sin(tx * 1.7 + tz)) * 0.42;
      tree.scale.setScalar(s);
      tree.position.set(tx, ty, tz);
      this.scene.add(tree);
    }

    // Glowing Crystal Clusters near stadium flanks
    const crystalSpots: [number, number, number][] = [
      [-8.8, -0.55, -0.8],
      [8.8, -0.55, -0.8],
      [-8.6, -0.55, 3.6],
      [8.6, -0.55, 3.6],
    ];
    const crystalGeo = new THREE.ConeGeometry(0.28, 1.15, 5);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.75,
      roughness: 0.2,
      metalness: 0.3,
    });
    for (const [cx, cy, cz] of crystalSpots) {
      const cluster = new THREE.Group();
      for (let k = 0; k < 3; k++) {
        const shard = new THREE.Mesh(crystalGeo, crystalMat);
        shard.scale.setScalar(0.65 + k * 0.22);
        shard.position.set((k - 1) * 0.28, 0.45, (k % 2) * 0.2);
        shard.rotation.z = (k - 1) * 0.32;
        cluster.add(shard);
      }
      cluster.position.set(cx, cy, cz);
      this.scene.add(cluster);
    }

    // 6. Dynamic 3D Weather Particles
    const count = 180;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = 0.5 + Math.random() * 8.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 22;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xfef08a,
      size: 0.14,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.dustPoints = new THREE.Points(dustGeo, dustMat);
    this.scene.add(this.dustPoints);
  }

  private buildHexBoard(): void {
    const hexTopTex = createHexSurfaceTexture();
    const hexGeo = new THREE.CylinderGeometry(HEX_R * 0.93, HEX_R * 0.99, 0.26, 6);
    const rimPoints: THREE.Vector3[] = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 180) * (60 * i - 30);
      rimPoints.push(
        new THREE.Vector3(
          Math.cos(a) * HEX_R * 0.92,
          0.14,
          Math.sin(a) * HEX_R * 0.92
        )
      );
    }
    const rimGeo = new THREE.BufferGeometry().setFromPoints(rimPoints);

    for (let row = 0; row < BOARD_ROWS; row++) {
      for (let col = 0; col < BOARD_COLS; col++) {
        const isPlayer = row >= PLAYER_START_ROW;
        const baseColor = isPlayer
          ? (row + col) % 2 === 0
            ? 0x2c6e50
            : 0x245d44
          : (row + col) % 2 === 0
          ? 0x3b3052
          : 0x312746;

        const mat = new THREE.MeshStandardMaterial({
          color: baseColor,
          map: hexTopTex,
          roughness: 0.56,
          metalness: 0.16,
        });

        const mesh = new THREE.Mesh(hexGeo, mat);
        mesh.rotation.y = Math.PI / 6;
        const pos = this.gridToWorld(row, col);
        mesh.position.set(pos.x, 0.13, pos.z);
        mesh.receiveShadow = true;
        mesh.castShadow = true;
        mesh.userData = { row, col };

        const rimMat = new THREE.LineBasicMaterial({
          color: isPlayer ? 0x4ade80 : 0xa78bfa,
          transparent: true,
          opacity: 0.36,
        });
        const rim = new THREE.LineLoop(rimGeo, rimMat);
        rim.position.set(pos.x, 0.13, pos.z);

        this.scene.add(mesh);
        this.scene.add(rim);

        this.hexTiles.push({ row, col, mesh, rim, baseY: 0.13, baseColor });
        this.hexMeshes.push(mesh);
      }
    }
  }

  getHoveredBoardUnitUid(): string | null {
    if (!this.hoverHex || this.callbacks.getScoutedView?.()) return null;
    const occ = this.engine.boardUnits.find(
      (u) => u.row === this.hoverHex!.row && u.col === this.hoverHex!.col
    );
    return occ ? occ.uid : null;
  }

  resize(): void {
    const rect = this.container.getBoundingClientRect();
    const width = Math.max(640, Math.floor(rect.width));
    const height = Math.max(480, Math.floor(rect.height));

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.overlayCanvas.width = width * dpr;
    this.overlayCanvas.height = height * dpr;
    this.overlayCanvas.style.width = `${width}px`;
    this.overlayCanvas.style.height = `${height}px`;
    this.overlayCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  private getNDC(clientX: number, clientY: number): THREE.Vector2 {
    const rect = this.renderer.domElement.getBoundingClientRect();
    return new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
  }

  private raycastHex(clientX: number, clientY: number): HexCoord | null {
    const ndc = this.getNDC(clientX, clientY);
    this.raycaster.setFromCamera(ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this.hexMeshes, false);
    if (hits.length === 0) return null;
    const { row, col } = hits[0].object.userData as HexCoord;
    return { row, col };
  }

  private raycastDragPoint(clientX: number, clientY: number): THREE.Vector3 {
    const ndc = this.getNDC(clientX, clientY);
    this.raycaster.setFromCamera(ndc, this.camera);
    const out = new THREE.Vector3();
    this.raycaster.ray.intersectPlane(this.dragPlane, out);
    return out;
  }

  private bindEvents(): void {
    const dom = this.renderer.domElement;

    dom.addEventListener('pointermove', (e) => {
      this.hoverHex = this.raycastHex(e.clientX, e.clientY);

      if (this.draggingUid && this.dragStartScreen) {
        this.dragWorldPos.copy(this.raycastDragPoint(e.clientX, e.clientY));
        if (
          !this.didDrag &&
          Math.hypot(e.clientX - this.dragStartScreen.x, e.clientY - this.dragStartScreen.y) > 8
        ) {
          this.didDrag = true;
          this.callbacks.onBoardDragStateChange?.(this.draggingUid);
        }
      }
    });

    dom.addEventListener('pointerleave', () => {
      this.hoverHex = null;
    });

    dom.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      const hex = this.raycastHex(e.clientX, e.clientY);
      if (!hex) {
        this.callbacks.onSelectUnit(null);
        return;
      }

      const scouted = this.callbacks.getScoutedView?.();
      if (scouted) {
        const occ = scouted.units.find((u) => u.row === hex.row && u.col === hex.col);
        this.callbacks.onSelectUnit(occ ? occ.uid : null);
        return;
      }

      if (
        this.engine.phase === 'prep' &&
        !this.callbacks.getTargetingLabel() &&
        !this.callbacks.getHeldUid()
      ) {
        const unit = this.engine.boardUnits.find(
          (u) => u.row === hex.row && u.col === hex.col
        );
        if (unit) {
          this.draggingUid = unit.uid;
          this.dragStartScreen = { x: e.clientX, y: e.clientY };
          this.dragWorldPos.copy(this.raycastDragPoint(e.clientX, e.clientY));
          this.didDrag = false;
          dom.setPointerCapture(e.pointerId);
          return;
        }
      }

      this.callbacks.onHexClicked(hex);
    });

    dom.addEventListener('pointerup', (e) => {
      if (!this.draggingUid) return;
      const uid = this.draggingUid;
      const wasDrag = this.didDrag;
      this.draggingUid = null;
      this.dragStartScreen = null;
      this.didDrag = false;
      if (wasDrag) {
        this.callbacks.onBoardDragStateChange?.(null);
      }

      if (dom.hasPointerCapture(e.pointerId)) {
        dom.releasePointerCapture(e.pointerId);
      }

      const hex = this.raycastHex(e.clientX, e.clientY);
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

    dom.addEventListener('dragover', (e) => {
      e.preventDefault();
      this.hoverHex = this.raycastHex(e.clientX, e.clientY);
    });

    dom.addEventListener('drop', (e) => {
      e.preventDefault();
      const hex = this.raycastHex(e.clientX, e.clientY);
      if (!hex) return;

      const unitUid = e.dataTransfer?.getData('text/unit-uid');
      if (unitUid && hex.row >= PLAYER_START_ROW) {
        this.callbacks.onBoardDropUnit(unitUid, hex);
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

  private setAnimatedImgSource(img: HTMLImageElement, dexId: number, shiny: boolean): void {
    let fallbackStep = 0;
    img.onerror = () => {
      fallbackStep += 1;
      if (fallbackStep === 1) {
        img.src = getGbaSpriteUrl(dexId, shiny);
      } else if (fallbackStep === 2) {
        img.src = getFallbackSpriteUrl(dexId, shiny);
      }
    };
    img.src = getArenaAnimatedUrl(dexId, shiny);
  }

  private getOrCreateUnitRig(
    uid: string,
    dexId: number,
    shiny: boolean
  ): UnitSpriteRig {
    const style = getVisualStyle();
    const texKey = `${style}_${dexId}_${shiny ? 's' : 'n'}`;
    const existing = this.unitRigs.get(uid);
    if (existing) {
      if (existing.textureKey !== texKey) {
        this.setAnimatedImgSource(existing.imgEl, dexId, shiny);
        existing.imgEl.classList.toggle('pixel-mode', style === 'gba');
        existing.textureKey = texKey;
      }
      return existing;
    }

    const group = new THREE.Group();

    // Soft radial contact shadow grounding the Pokémon on the hex tile
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.18, 1.18),
      new THREE.MeshBasicMaterial({
        map: this.softShadowTex,
        transparent: true,
        depthWrite: false,
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.27;
    group.add(shadow);

    // Metallic glowing pedestal team ring
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.56, 28),
      new THREE.MeshBasicMaterial({
        color: 0x4ade80,
        transparent: true,
        opacity: 0.82,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.28;
    group.add(ring);

    // Glowing skill / 3★ golden aura cylinder
    const aura = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 0.56, 1.25, 18, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xfacc15,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    aura.position.y = 0.88;
    group.add(aura);

    // 3D Thorny Vine Snare Ring visible around feet while Rooted!
    const rootSnare = new THREE.Mesh(
      new THREE.TorusGeometry(0.54, 0.075, 6, 18),
      new THREE.MeshStandardMaterial({
        color: 0x16a34a,
        emissive: 0x4ade80,
        emissiveIntensity: 0.8,
        transparent: true,
        opacity: 0,
      })
    );
    rootSnare.rotation.x = Math.PI / 2;
    rootSnare.position.y = 0.42;
    group.add(rootSnare);

    // Live animated 3D model / sprite element projected to exact camera perspective
    const imgEl = document.createElement('img');
    imgEl.className = `arena-unit-img ${style === 'gba' ? 'pixel-mode' : ''}`;
    imgEl.alt = '';
    imgEl.draggable = false;
    this.setAnimatedImgSource(imgEl, dexId, shiny);
    this.animUnitsLayer.appendChild(imgEl);

    this.scene.add(group);
    const rig: UnitSpriteRig = {
      group,
      shadow,
      ring,
      aura,
      rootSnare,
      imgEl,
      textureKey: texKey,
    };
    this.unitRigs.set(uid, rig);
    return rig;
  }

  private positionAnimatedUnit(
    rig: UnitSpriteRig,
    worldFootPos: THREE.Vector3,
    worldHeight: number,
    opts: {
      facing: 1 | -1;
      tiltDeg?: number;
      scaleX?: number;
      scaleY?: number;
      opacity?: number;
      filter?: string;
    }
  ): THREE.Vector3 {
    const headPos = new THREE.Vector3(
      worldFootPos.x,
      worldFootPos.y + worldHeight,
      worldFootPos.z
    );
    const footScreen = this.worldToScreen(worldFootPos);
    const headScreen = this.worldToScreen(headPos);
    const pxHeight = Math.max(20, Math.min(188, footScreen.y - headScreen.y));

    const sx = (opts.facing > 0 ? -1 : 1) * (opts.scaleX ?? 1);
    const sy = opts.scaleY ?? 1;
    const tilt = opts.tiltDeg ?? 0;

    rig.imgEl.style.height = `${Math.round(pxHeight)}px`;
    rig.imgEl.style.maxWidth = 'none';
    rig.imgEl.style.transform = `translate3d(${footScreen.x.toFixed(1)}px, ${footScreen.y.toFixed(1)}px, 0) translate(-50%, -92%) scale(${sx.toFixed(3)}, ${sy.toFixed(3)}) rotate(${tilt.toFixed(1)}deg)`;
    rig.imgEl.style.zIndex = `${Math.round((worldFootPos.z + 20) * 100)}`;
    rig.imgEl.style.opacity = `${opts.opacity ?? 1}`;
    rig.imgEl.style.filter = opts.filter ?? 'drop-shadow(0 4px 6px rgba(0,0,0,0.55))';

    return headPos;
  }

  private worldToScreen(pos: THREE.Vector3): { x: number; y: number } {
    const v = pos.clone().project(this.camera);
    const w = this.overlayCanvas.clientWidth;
    const h = this.overlayCanvas.clientHeight;
    return {
      x: (v.x * 0.5 + 0.5) * w,
      y: (-v.y * 0.5 + 0.5) * h,
    };
  }

  private updateWeather3D(dt: number): void {
    const w = this.engine.weather;
    if (!w || !this.dustPoints) return;

    if (this.activeWeatherId !== w.id) {
      this.activeWeatherId = w.id;
      this.scene.background = new THREE.Color(w.skyHex);
      if (this.scene.fog instanceof THREE.FogExp2) {
        this.scene.fog.color.setHex(w.fogHex);
      }
      this.sunLight.color.setHex(w.sunHex);
      const pMat = this.dustPoints.material as THREE.PointsMaterial;
      pMat.color.setHex(w.particleHex);
      pMat.size = w.particleMode === 'rain' ? 0.13 : w.particleMode === 'mist' ? 0.24 : 0.16;
    }

    const posAttr = this.dustPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const mode = w.particleMode;

    for (let i = 0; i < arr.length; i += 3) {
      let x = arr[i];
      let y = arr[i + 1];
      let z = arr[i + 2];

      if (mode === 'rain') {
        y -= dt * 11.5;
        x += dt * 1.6;
        if (y < 0.2) {
          y = 9.0;
          x = (Math.random() - 0.5) * 26;
        }
      } else if (mode === 'wind') {
        x += dt * 8.5;
        y += Math.sin(this.animTime * 3 + i) * dt * 0.8;
        if (x > 13) x = -13;
      } else if (mode === 'sand') {
        x += dt * 6.5;
        z += dt * 2.2;
        y -= dt * 0.9;
        if (x > 13 || y < 0.3) {
          x = -13;
          y = 1.0 + Math.random() * 6.5;
        }
      } else if (mode === 'sun') {
        y += dt * 0.95;
        x += Math.sin(this.animTime + i) * dt * 0.35;
        if (y > 8.5) y = 0.5;
      } else if (mode === 'snow') {
        y -= dt * 1.9;
        x += Math.sin(this.animTime * 1.5 + i) * dt * 0.8;
        if (y < 0.3) y = 9.0;
      } else {
        x += Math.cos(this.animTime * 0.8 + i) * dt * 0.55;
        z += Math.sin(this.animTime * 0.8 + i) * dt * 0.55;
      }

      arr[i] = x;
      arr[i + 1] = y;
      arr[i + 2] = z;
    }
    posAttr.needsUpdate = true;
  }

  private updateTilesVisuals(): void {
    const scouted = this.callbacks.getScoutedView?.() ?? null;
    const syns = scouted ? scouted.synergies : this.engine.activeSynergies;
    const frontSynergyActive = syns.some(
      (s) => s.activeTierIndex >= 0 && (s.type === 'Lutador' || s.type === 'Pedra')
    );
    const backSynergyActive = syns.some(
      (s) => s.activeTierIndex >= 0 && s.type === 'Psíquico'
    );
    const targeting = !scouted && Boolean(this.callbacks.getTargetingLabel());
    const heldUid = scouted ? null : this.callbacks.getHeldUid();
    const holding = Boolean(heldUid);
    const selectedUid = this.callbacks.getSelectedUid();

    // Compute 3D Attack Range Preview origin & range during prep (or when inspecting scouted unit)!
    let rangeOrigin: HexCoord | null = null;
    let rangeRadius = 0;
    if (scouted && selectedUid) {
      const u = scouted.units.find((x) => x.uid === selectedUid);
      if (u) {
        rangeOrigin = { row: u.row, col: u.col };
        rangeRadius = POKEMON_MAP[u.speciesId]?.baseStats.range ?? 1;
      }
    } else if (!scouted && this.engine.phase === 'prep') {
      if (heldUid && this.hoverHex && this.hoverHex.row >= PLAYER_START_ROW) {
        const u = this.engine.units.find((x) => x.uid === heldUid);
        if (u) {
          rangeOrigin = this.hoverHex;
          rangeRadius = POKEMON_MAP[u.speciesId]?.baseStats.range ?? 1;
        }
      } else if (selectedUid) {
        const u = this.engine.boardUnits.find((x) => x.uid === selectedUid);
        if (u) {
          rangeOrigin = { row: u.row, col: u.col };
          rangeRadius = POKEMON_MAP[u.speciesId]?.baseStats.range ?? 1;
        }
      }
    }

    // Map hex tiles currently stepped on by 2★ (Prata) or 3★ (Dourado) Pokémon!
    const starTileMap = new Map<string, 2 | 3>();
    if (scouted) {
      for (const u of scouted.units) {
        if (u.stars >= 2) starTileMap.set(`${u.row},${u.col}`, u.stars as 2 | 3);
      }
    } else if (
      (this.engine.phase === 'combat' || this.engine.phase === 'round_end') &&
      this.engine.combat
    ) {
      for (const u of this.engine.combat.units) {
        if (!u.alive || u.stars < 2) continue;
        const k = `${u.row},${u.col}`;
        const prev = starTileMap.get(k) ?? 0;
        if (u.stars > prev) starTileMap.set(k, u.stars as 2 | 3);
      }
    } else {
      for (const u of this.engine.boardUnits) {
        if (u.stars < 2) continue;
        if (this.draggingUid === u.uid && this.didDrag) continue;
        starTileMap.set(`${u.row},${u.col}`, u.stars as 2 | 3);
      }
      if (this.engine.nextRoundIsPve) {
        const pve = getPveEncounter(this.engine.stage, this.engine.subRound);
        for (const w of pve.units) {
          if (w.stars >= 2) starTileMap.set(`${w.row},${w.col}`, w.stars as 2 | 3);
        }
      }
    }

    for (const tile of this.hexTiles) {
      const isPlayer = tile.row >= PLAYER_START_ROW;
      const isHover =
        this.hoverHex !== null &&
        this.hoverHex.row === tile.row &&
        this.hoverHex.col === tile.col;
      const inFrontTwo = tile.row === 4 || tile.row === 5;
      const inBackTwo = tile.row === 6 || tile.row === 7;
      const inAttackRange =
        rangeOrigin !== null &&
        hexDistance(rangeOrigin, { row: tile.row, col: tile.col }) <= rangeRadius &&
        !(rangeOrigin.row === tile.row && rangeOrigin.col === tile.col);
      const tileStar = starTileMap.get(`${tile.row},${tile.col}`);

      const mat = tile.mesh.material as THREE.MeshStandardMaterial;
      const rimMat = tile.rim.material as THREE.LineBasicMaterial;

      let targetY = tile.baseY;
      let color = tile.baseColor;
      let rimColor = isPlayer ? 0x4ade80 : 0xa78bfa;
      let rimOpacity = isPlayer ? (holding && this.engine.phase === 'prep' ? 0.56 : 0.36) : 0.26;
      let emissiveHex = 0x000000;
      let emissiveIntensity = 0;
      let metalness = 0.16;
      let roughness = 0.56;

      if (isPlayer && frontSynergyActive && inFrontTwo) {
        rimColor = 0xf59e0b;
        rimOpacity = 0.78;
        color = 0x357253;
      } else if (isPlayer && backSynergyActive && inBackTwo) {
        rimColor = 0xec4899;
        rimOpacity = 0.78;
        color = 0x2f5a60;
      }

      if (inAttackRange) {
        rimColor = 0x38bdf8;
        rimOpacity = Math.max(rimOpacity, 0.82);
        color = isPlayer ? 0x2a696c : 0x2e4366;
      }

      // 2★ Silver & 3★ Gold hex floor highlight strictly under the Pokémon's current hex!
      if (tileStar === 3) {
        color = 0xeab308;
        emissiveHex = 0x92400e;
        emissiveIntensity = 0.44;
        metalness = 0.52;
        roughness = 0.28;
        rimColor = 0xfef08a;
        rimOpacity = 0.98;
      } else if (tileStar === 2) {
        color = 0xb8c7d9;
        emissiveHex = 0x475569;
        emissiveIntensity = 0.36;
        metalness = 0.48;
        roughness = 0.3;
        rimColor = 0xf1f5f9;
        rimOpacity = 0.95;
      }

      if (isHover && isPlayer && this.engine.phase === 'prep') {
        targetY = tile.baseY + (holding ? 0.14 : 0.1);
        if (!tileStar) {
          color = holding ? 0x3fa370 : 0x399165;
        }
        rimColor = targeting || holding ? 0xfacc15 : 0x86efac;
        rimOpacity = 0.98;
      }

      tile.mesh.position.y += (targetY - tile.mesh.position.y) * 0.25;
      tile.rim.position.y = tile.mesh.position.y;
      mat.color.setHex(color);
      mat.emissive.setHex(emissiveHex);
      mat.emissiveIntensity = emissiveIntensity;
      mat.metalness = metalness;
      mat.roughness = roughness;
      rimMat.color.setHex(rimColor);
      rimMat.opacity = rimOpacity;
    }
  }

  render(dt: number): void {
    this.animTime += dt;

    this.updateWeather3D(dt);

    // Subtle animated shimmer on the surrounding stadium water moat
    if (this.waterMesh) {
      const wMat = this.waterMesh.material as THREE.MeshStandardMaterial;
      wMat.emissiveIntensity = 0.42 + Math.sin(this.animTime * 1.4) * 0.12;
    }

    // Levitating crystal pillar orbs
    this.pillarOrbs.forEach((orb, idx) => {
      orb.rotation.y += dt * 1.05;
      orb.position.y = 2.55 + Math.sin(this.animTime * 2.2 + idx * 1.4) * 0.18;
    });

    this.updateTilesVisuals();

    const ctx = this.overlayCtx;
    ctx.clearRect(0, 0, this.overlayCanvas.clientWidth, this.overlayCanvas.clientHeight);

    const activeUids = new Set<string>();
    const selectedUid = this.callbacks.getSelectedUid();
    const scouted = this.callbacks.getScoutedView?.() ?? null;

    if (scouted) {
      this.barVisuals.clear();
      this.syncScoutedScene(scouted, selectedUid, activeUids);
      this.vfx.clear();
    } else if (
      (this.engine.phase === 'combat' || this.engine.phase === 'round_end') &&
      this.engine.combat
    ) {
      this.vfx.consumeEvents(this.engine.combat.vfxQueue, (r, c) =>
        this.gridFloatToWorld(r, c)
      );
      this.vfx.update(dt);
      this.syncCombatScene(this.engine.combat, activeUids, dt);
    } else {
      this.barVisuals.clear();
      this.syncPrepScene(selectedUid, activeUids);
      this.vfx.clear();
    }

    // Apply smooth camera shake offset for heavy hits, crits, and ultimates
    this.camera.position.copy(this.baseCamPos).add(this.vfx.shakeOffset);
    this.camera.lookAt(this.baseCamTarget);

    for (const [uid, rig] of this.unitRigs) {
      if (!activeUids.has(uid)) {
        this.scene.remove(rig.group);
        rig.imgEl.remove();
        this.unitRigs.delete(uid);
      }
    }

    const targetingLabel = this.callbacks.getTargetingLabel();
    if (targetingLabel) {
      const w = this.overlayCanvas.clientWidth;
      ctx.save();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 2;
      const bw = 440;
      const bh = 30;
      const bx = (w - bw) / 2;
      const by = 64;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 12px "Chakra Petch", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(targetingLabel, w / 2, by + 19);
      ctx.restore();
    }

    this.renderer.render(this.scene, this.camera);
  }

  private getUnitWorldHeight(dexId: number, stars: 1 | 2 | 3): number {
    // Canonical species proportions lead the visual scale, with subtle star growth
    // (stars are also immediately readable via Silver 2★ & Gold 3★ hex floor tiles!)
    const baseByStar = stars === 3 ? 1.14 : stars === 2 ? 1.07 : 1.0;
    return baseByStar * getDexProportion(dexId);
  }

  private syncPrepScene(selectedUid: string | null, activeUids: Set<string>): void {
    // Ghost preview of incoming PvE wild Pokémon
    if (this.engine.nextRoundIsPve) {
      const pve = getPveEncounter(this.engine.stage, this.engine.subRound);
      for (const wild of pve.units) {
        const gid = `ghost_${wild.uid}`;
        activeUids.add(gid);
        const stage = getPokemonStage(wild.speciesId, wild.stars);
        const rig = this.getOrCreateUnitRig(gid, stage.dexId, Boolean(stage.shiny));
        const pos = this.gridToWorld(wild.row, wild.col);
        const worldH = this.getUnitWorldHeight(stage.dexId, wild.stars);

        rig.group.position.set(pos.x, 0, pos.z);
        (rig.ring.material as THREE.MeshBasicMaterial).color.setHex(0xf87171);
        (rig.ring.material as THREE.MeshBasicMaterial).opacity = 0.45;
        (rig.aura.material as THREE.MeshBasicMaterial).opacity = 0;
        (rig.rootSnare.material as THREE.MeshStandardMaterial).opacity = 0;

        const headPos = this.positionAnimatedUnit(
          rig,
          new THREE.Vector3(pos.x, 0.28, pos.z),
          worldH,
          {
            facing: -1,
            scaleX: 1 - Math.sin(this.animTime * 2.0 + pos.x) * 0.015,
            scaleY: 1 + Math.sin(this.animTime * 2.0 + pos.x) * 0.025,
            opacity: 0.7,
            filter: 'drop-shadow(0 3px 5px rgba(0,0,0,0.5))',
          }
        );
        rig.shadow.scale.setScalar(1);

        this.drawPrepUnitOverlay(wild, headPos.clone().add(new THREE.Vector3(0, 0.22, 0)), true);
      }
    }

    // Player deployed units
    const heldUid = this.callbacks.getHeldUid();
    for (const unit of this.engine.boardUnits) {
      activeUids.add(unit.uid);
      const stage = getPokemonStage(unit.speciesId, unit.stars);
      const isUnitShiny = Boolean(unit.isShiny || stage.shiny);
      const rig = this.getOrCreateUnitRig(unit.uid, stage.dexId, isUnitShiny);

      const isDragging = this.draggingUid === unit.uid && this.didDrag;
      const isHeld = heldUid === unit.uid;
      const isHoveredSwapTarget =
        Boolean(heldUid) &&
        heldUid !== unit.uid &&
        this.hoverHex !== null &&
        this.hoverHex.row === unit.row &&
        this.hoverHex.col === unit.col;

      const pos = isDragging
        ? this.dragWorldPos.clone()
        : this.gridToWorld(unit.row, unit.col);
      const worldH = this.getUnitWorldHeight(stage.dexId, unit.stars);
      const liftY = isDragging ? 0.36 : isHoveredSwapTarget ? 0.16 : 0;

      // Keep shadow & pedestal grounded while lifting the Pokémon when dragged
      rig.group.position.set(pos.x, 0, pos.z);
      rig.shadow.scale.setScalar(Math.max(0.55, 1 - liftY * 0.55));

      const isSelected = unit.uid === selectedUid;
      const ringMat = rig.ring.material as THREE.MeshBasicMaterial;
      ringMat.color.setHex(
        isHoveredSwapTarget
          ? 0xfacc15
          : isSelected
          ? 0xfde047
          : unit.stars === 3
          ? 0xfacc15
          : 0x4ade80
      );
      ringMat.opacity = isHoveredSwapTarget || isSelected ? 0.96 : isHeld ? 0.35 : 0.76;

      const auraMat = rig.aura.material as THREE.MeshBasicMaterial;
      if (isUnitShiny) {
        auraMat.opacity = 0.28 + Math.sin(this.animTime * 5.2) * 0.1;
        auraMat.color.setHex(0x67e8f9);
      } else {
        auraMat.opacity = unit.stars === 3 ? 0.24 + Math.sin(this.animTime * 4) * 0.08 : 0;
        auraMat.color.setHex(0xfacc15);
      }
      (rig.rootSnare.material as THREE.MeshStandardMaterial).opacity = 0;

      // Calm, grounded Prep Idle breathing animation (distinct from Combat Alert / Walk / Attack)
      const phase = unit.row * 1.7 + unit.col * 2.3;
      const calmBreath = Math.sin(this.animTime * 2.1 + phase);
      const prepScaleY = isDragging ? 1.04 : 1 + calmBreath * 0.026;
      const prepScaleX = isDragging ? 0.96 : 1 - calmBreath * 0.016;

      const headPos = this.positionAnimatedUnit(
        rig,
        new THREE.Vector3(pos.x, 0.28 + liftY, pos.z),
        worldH,
        {
          facing: unit.col < 3 ? 1 : -1,
          tiltDeg: isDragging ? Math.sin(this.animTime * 9) * 5 : 0,
          scaleX: prepScaleX,
          scaleY: prepScaleY,
          opacity: isHeld ? 0.32 : 1,
          filter: isHoveredSwapTarget
            ? 'brightness(1.25) drop-shadow(0 0 10px #facc15)'
            : isUnitShiny
            ? 'drop-shadow(0 0 9px rgba(103, 232, 249, 0.85)) drop-shadow(0 0 5px rgba(250, 204, 21, 0.8))'
            : unit.stars === 3
            ? 'drop-shadow(0 0 8px rgba(250, 204, 21, 0.75))'
            : 'drop-shadow(0 4px 6px rgba(0,0,0,0.58))',
        }
      );

      this.drawPrepUnitOverlay(
        unit,
        headPos.clone().add(new THREE.Vector3(0, 0.24, 0)),
        false,
        isHoveredSwapTarget
      );
    }
  }

  private syncScoutedScene(
    scouted: ScoutedBoardView,
    selectedUid: string | null,
    activeUids: Set<string>
  ): void {
    for (const unit of scouted.units) {
      const rigId = `scout_${scouted.trainerId}_${unit.uid}`;
      activeUids.add(rigId);
      const stage = getPokemonStage(unit.speciesId, unit.stars);
      const rig = this.getOrCreateUnitRig(rigId, stage.dexId, Boolean(stage.shiny));
      const pos = this.gridToWorld(unit.row, unit.col);
      const worldH = this.getUnitWorldHeight(stage.dexId, unit.stars);

      rig.group.position.set(pos.x, 0, pos.z);
      rig.shadow.scale.setScalar(1);

      const isSelected = unit.uid === selectedUid;
      const ringMat = rig.ring.material as THREE.MeshBasicMaterial;
      ringMat.color.setHex(
        isSelected ? 0x38bdf8 : unit.stars === 3 ? 0xfacc15 : 0xf87171
      );
      ringMat.opacity = isSelected ? 0.98 : 0.85;

      const auraMat = rig.aura.material as THREE.MeshBasicMaterial;
      auraMat.opacity = unit.stars === 3 ? 0.24 + Math.sin(this.animTime * 4) * 0.08 : 0;
      auraMat.color.setHex(0xfacc15);
      (rig.rootSnare.material as THREE.MeshStandardMaterial).opacity = 0;

      const phase = unit.row * 1.7 + unit.col * 2.3;
      const calmBreath = Math.sin(this.animTime * 2.1 + phase);

      const headPos = this.positionAnimatedUnit(
        rig,
        new THREE.Vector3(pos.x, 0.28, pos.z),
        worldH,
        {
          facing: unit.col < 3 ? 1 : -1,
          scaleX: 1 - calmBreath * 0.016,
          scaleY: 1 + calmBreath * 0.026,
          opacity: 1,
          filter: isSelected
            ? 'brightness(1.2) drop-shadow(0 0 10px #38bdf8)'
            : unit.stars === 3
            ? 'drop-shadow(0 0 8px rgba(250, 204, 21, 0.75))'
            : 'drop-shadow(0 4px 6px rgba(0,0,0,0.58))',
        }
      );

      this.drawPrepUnitOverlay(
        unit,
        headPos.clone().add(new THREE.Vector3(0, 0.24, 0)),
        false,
        false,
        scouted.synergies,
        true
      );
    }
  }

  private drawPrepUnitOverlay(
    unit: UnitInstance,
    worldHeadPos: THREE.Vector3,
    isGhost: boolean,
    showSwapBadge = false,
    overrideSynergies?: ActiveSynergy[],
    isEnemyTeam = false
  ): void {
    const ctx = this.overlayCtx;
    const screen = this.worldToScreen(worldHeadPos);
    const stage = getPokemonStage(unit.speciesId, unit.stars);

    ctx.save();
    ctx.textAlign = 'center';

    if (isGhost) {
      ctx.font = 'bold 11px "Chakra Petch", sans-serif';
      ctx.fillStyle = '#fb923c';
      ctx.strokeStyle = 'rgba(10, 18, 16, 0.95)';
      ctx.lineWidth = 3;
      ctx.strokeText('★'.repeat(unit.stars), screen.x, screen.y);
      ctx.fillText('★'.repeat(unit.stars), screen.x, screen.y);
      ctx.font = 'bold 10.5px "Chakra Petch", sans-serif';
      ctx.fillStyle = '#fca5a5';
      ctx.strokeText(stage.name, screen.x, screen.y + 13);
      ctx.fillText(stage.name, screen.x, screen.y + 13);
      ctx.restore();
      return;
    }

    const preview = buildCombatUnit(
      unit,
      isEnemyTeam ? 'enemy' : 'player',
      overrideSynergies ?? this.engine.activeSynergies
    );
    applyWeatherToUnit(preview, this.engine.weather);
    if (!isEnemyTeam) {
      for (const badgeId of this.engine.ownedBadges) {
        GYM_BADGE_MAP[badgeId]?.applyToPlayerUnit?.(preview);
      }
    }

    this.drawUnitStatusBars({
      screenX: screen.x,
      barY: screen.y - 8,
      isAlly: !isEnemyTeam,
      hp: preview.maxHp,
      trailHp: preview.maxHp,
      maxHp: preview.maxHp,
      shield: preview.shield,
      mana: preview.mana,
      maxMana: preview.maxMana,
      stars: unit.stars,
      shiny: Boolean(unit.isShiny || stage.shiny),
      alpha: 1,
    });

    if (showSwapBadge) {
      const barY = screen.y - 8;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(screen.x - 38, barY - 34, 76, 18, 9);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 10px "Chakra Petch", sans-serif';
      ctx.fillText('⇄ TROCAR', screen.x, barY - 21.5);
    }

    ctx.restore();
  }

  private drawUnitStatusBars(p: {
    screenX: number;
    barY: number;
    isAlly: boolean;
    hp: number;
    trailHp: number;
    maxHp: number;
    shield: number;
    mana: number;
    maxMana: number;
    stars: 1 | 2 | 3;
    shiny: boolean;
    alpha: number;
    stunTimer?: number;
    rootTimer?: number;
    poisonStacks?: number;
    burnTimer?: number;
  }): void {
    const ctx = this.overlayCtx;
    const barW = 68;
    const hpH = 10;
    const manaH = 5;
    const gap = 2;
    const totalH = hpH + gap + manaH;
    const barX = Math.round(p.screenX - barW / 2);
    const barY = Math.round(p.barY);

    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));

    // Outer sleek dark chassis with subtle border
    ctx.fillStyle = 'rgba(8, 15, 20, 0.94)';
    ctx.strokeStyle =
      p.shield >= 5
        ? 'rgba(186, 230, 253, 0.92)'
        : p.stars === 3
        ? 'rgba(250, 204, 21, 0.85)'
        : 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(barX - 2, barY - 2, barW + 4, totalH + 4, 4);
    ctx.fill();
    ctx.stroke();

    // Inner dark track for HP + Shield
    ctx.fillStyle = 'rgba(20, 30, 36, 0.95)';
    ctx.fillRect(barX, barY, barW, hpH);

    const safeMax = Math.max(1, p.maxHp);
    const clampedHp = Math.max(0, p.hp);
    const clampedTrail = Math.max(clampedHp, p.trailHp);
    const clampedShield = Math.max(0, p.shield);
    // Unified TFT scale: Shield sits cleanly BESIDE HP (never hiding HP!)
    const effectiveMax = Math.max(safeMax, clampedTrail + clampedShield);

    const hpW = Math.min(barW, (clampedHp / effectiveMax) * barW);
    const trailW = Math.min(barW, (clampedTrail / effectiveMax) * barW);
    const shieldW = Math.min(barW - hpW, (clampedShield / effectiveMax) * barW);

    // 1. Gradual Damage Trail (luminous white-gold chunk showing burst damage draining!)
    if (trailW > hpW + 0.5) {
      const trailGrad = ctx.createLinearGradient(barX, barY, barX, barY + hpH);
      trailGrad.addColorStop(0, '#fef9c3');
      trailGrad.addColorStop(0.55, '#facc15');
      trailGrad.addColorStop(1, '#f97316');
      ctx.fillStyle = trailGrad;
      ctx.fillRect(barX + hpW, barY, trailW - hpW, hpH);
    }

    // 2. Main HP Fill with crisp vertical gradient
    if (hpW > 0.5) {
      const hpGrad = ctx.createLinearGradient(barX, barY, barX, barY + hpH);
      if (p.isAlly) {
        hpGrad.addColorStop(0, '#86efac');
        hpGrad.addColorStop(0.32, '#22c55e');
        hpGrad.addColorStop(1, '#15803d');
      } else {
        hpGrad.addColorStop(0, '#fca5a5');
        hpGrad.addColorStop(0.32, '#ef4444');
        hpGrad.addColorStop(1, '#991b1b');
      }
      ctx.fillStyle = hpGrad;
      ctx.fillRect(barX, barY, hpW, hpH);
    }

    // 3. Distinct Shield Segment right next to HP (bright silver-cyan + crisp divider!)
    if (shieldW > 0.5) {
      const shStartX = barX + hpW;
      const shGrad = ctx.createLinearGradient(shStartX, barY, shStartX, barY + hpH);
      shGrad.addColorStop(0, '#ffffff');
      shGrad.addColorStop(0.45, '#e0f2fe');
      shGrad.addColorStop(1, '#38bdf8');
      ctx.fillStyle = shGrad;
      ctx.fillRect(shStartX, barY, shieldW, hpH);

      // Subtle diagonal sheen lines inside shield so it's unmistakably a barrier!
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.fillRect(shStartX, barY, shieldW, 2);

      // Crisp dark divider between HP and Shield
      if (hpW > 1) {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        ctx.fillRect(shStartX - 0.8, barY, 1.6, hpH);
      }
    }

    // 4. TFT-style 100-HP Tick Notches (visually communicates exact tankiness!)
    const tickStep = effectiveMax > 1400 ? 250 : effectiveMax > 750 ? 200 : 100;
    for (let v = tickStep; v < effectiveMax; v += tickStep) {
      const tx = barX + (v / effectiveMax) * barW;
      const isMajor = v % 500 === 0;
      ctx.fillStyle = isMajor ? 'rgba(15, 23, 42, 0.82)' : 'rgba(15, 23, 42, 0.48)';
      ctx.fillRect(tx, barY, isMajor ? 1.5 : 1, isMajor ? hpH : hpH * 0.65);
    }

    // 5. Mana (PP) Bar directly below HP
    const manaY = barY + hpH + gap;
    ctx.fillStyle = 'rgba(12, 24, 38, 0.95)';
    ctx.fillRect(barX, manaY, barW, manaH);

    const manaPct = Math.max(0, Math.min(1, p.mana / Math.max(1, p.maxMana)));
    const manaW = barW * manaPct;
    if (manaW > 0.5) {
      const manaGrad = ctx.createLinearGradient(barX, manaY, barX + barW, manaY);
      if (manaPct >= 0.85) {
        manaGrad.addColorStop(0, '#38bdf8');
        manaGrad.addColorStop(0.7, '#67e8f9');
        manaGrad.addColorStop(1, '#fef08a');
      } else {
        manaGrad.addColorStop(0, '#0284c7');
        manaGrad.addColorStop(1, '#38bdf8');
      }
      ctx.fillStyle = manaGrad;
      ctx.fillRect(barX, manaY, manaW, manaH);
    }

    // 6. Shield Emblem Pill on the left side when shielded (instant didactic clarity!)
    if (clampedShield >= 5) {
      const shLabel = `${Math.round(clampedShield)}`;
      const pillW = Math.max(24, 14 + shLabel.length * 5);
      const pillX = barX - pillW - 4;
      const pillY = barY - 1;
      ctx.fillStyle = 'rgba(14, 34, 48, 0.94)';
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(pillX, pillY, pillW, 13, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e0f2fe';
      ctx.font = 'bold 8.5px "Chakra Petch", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`🛡${shLabel}`, pillX + pillW / 2, pillY + 9.5);
    }

    // 7. Star Rank + Shiny Sparkle cleanly above the bar
    const starStr = `${'★'.repeat(p.stars)}${p.shiny ? ' ✨' : ''}`;
    ctx.font = 'bold 10.5px "Chakra Petch", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = p.stars === 3 ? '#facc15' : p.stars === 2 ? '#e2e8f0' : '#fb923c';
    ctx.strokeStyle = 'rgba(10, 18, 16, 0.95)';
    ctx.lineWidth = 3;
    ctx.strokeText(starStr, p.screenX, barY - 5);
    ctx.fillText(starStr, p.screenX, barY - 5);

    // 8. Combat Status Indicators (Stun / Root / Poison / Burn)
    if ((p.stunTimer ?? 0) > 0) {
      ctx.font = '13px sans-serif';
      ctx.fillText('💫', p.screenX, barY - 17);
    } else if ((p.rootTimer ?? 0) > 0) {
      ctx.font = '12px sans-serif';
      ctx.fillText('🌿', p.screenX, barY - 17);
    }

    if ((p.poisonStacks ?? 0) > 0) {
      ctx.fillStyle = 'rgba(28, 12, 48, 0.94)';
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(barX + barW + 4, barY - 1, 24, 13, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e9d5ff';
      ctx.font = 'bold 9px "Chakra Petch", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`☠${p.poisonStacks}`, barX + barW + 16, barY + 8.5);
    }
    if ((p.burnTimer ?? 0) > 0) {
      const burnX = clampedShield >= 5 ? barX + barW + ((p.poisonStacks ?? 0) > 0 ? 33 : 9) : barX - 7;
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(burnX, barY + 5, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  private syncCombatScene(
    combat: NonNullable<GameEngine['combat']>,
    activeUids: Set<string>,
    dt: number
  ): void {
    const ctx = this.overlayCtx;

    for (const u of combat.units) {
      let vis = this.barVisuals.get(u.uid);
      if (!vis) {
        vis = {
          displayHp: u.hp,
          trailHp: u.hp,
          trailHold: 0,
          displayShield: u.shield,
          displayMana: u.mana,
          faintTimer: 0.58,
        };
        this.barVisuals.set(u.uid, vis);
      }

      if (!u.alive) {
        if (vis.faintTimer <= 0) continue;
        vis.faintTimer = Math.max(0, vis.faintTimer - dt);
        // Smooth, readable drain to 0 HP on KO (no harsh instant-vanish jumpscare!)
        const hpDrainRate = Math.max(u.maxHp * 2.1, vis.displayHp * 6.5);
        vis.displayHp = Math.max(0, vis.displayHp - hpDrainRate * dt);
        const trailDrainRate = Math.max(u.maxHp * 1.35, vis.trailHp * 3.8);
        vis.trailHp = Math.max(vis.displayHp, vis.trailHp - trailDrainRate * dt);
        vis.displayShield = Math.max(0, vis.displayShield - Math.max(200, vis.displayShield * 8) * dt);

        activeUids.add(u.uid);
        const rig = this.getOrCreateUnitRig(u.uid, u.dexId, u.shiny);
        const basePos = this.gridFloatToWorld(u.y, u.x);
        const worldH = this.getUnitWorldHeight(u.dexId, u.stars);
        const faintFrac = vis.faintTimer / 0.58; // 1 -> 0

        rig.group.position.set(basePos.x, 0, basePos.z);
        rig.shadow.scale.setScalar(Math.max(0.25, faintFrac));
        (rig.ring.material as THREE.MeshBasicMaterial).opacity = faintFrac * 0.55;
        (rig.aura.material as THREE.MeshBasicMaterial).opacity = 0;
        (rig.rootSnare.material as THREE.MeshStandardMaterial).opacity = 0;

        const sinkY = (1 - faintFrac) * -0.26;
        const headPos = this.positionAnimatedUnit(
          rig,
          new THREE.Vector3(basePos.x, 0.28 + sinkY, basePos.z),
          worldH,
          {
            facing: u.facing,
            tiltDeg: (1 - faintFrac) * -22,
            scaleX: 1 + (1 - faintFrac) * 0.08,
            scaleY: Math.max(0.35, 0.35 + faintFrac * 0.65),
            opacity: Math.max(0, faintFrac),
            filter:
              faintFrac > 0.68
                ? 'brightness(1.85) saturate(1.4) drop-shadow(0 0 10px #f87171)'
                : 'brightness(0.85) grayscale(0.45) drop-shadow(0 2px 4px rgba(0,0,0,0.4))',
          }
        );

        this.drawUnitStatusBars({
          screenX: this.worldToScreen(headPos.clone().add(new THREE.Vector3(0, 0.26, 0))).x,
          barY: this.worldToScreen(headPos.clone().add(new THREE.Vector3(0, 0.26, 0))).y - 12,
          isAlly: u.team === 'player',
          hp: vis.displayHp,
          trailHp: vis.trailHp,
          maxHp: u.maxHp,
          shield: vis.displayShield,
          mana: vis.displayMana,
          maxMana: u.maxMana,
          stars: u.stars,
          shiny: u.shiny,
          alpha: Math.min(1, faintFrac * 1.45),
        });
        continue;
      }

      // Smooth alive HP / Damage Trail / Shield / Mana interpolation (prevents burst-damage jumpscare!)
      vis.faintTimer = 0.58;
      if (u.hp < vis.displayHp) {
        const gap = vis.displayHp - u.hp;
        if (gap > u.maxHp * 0.04) {
          vis.trailHold = Math.max(vis.trailHold, 0.14);
        }
        const maxDrop = Math.max(u.maxHp * 1.9, gap * 7.5) * dt;
        vis.displayHp = Math.max(u.hp, vis.displayHp - maxDrop);
      } else if (u.hp > vis.displayHp) {
        vis.displayHp = Math.min(u.hp, vis.displayHp + Math.max(u.maxHp * 1.8, (u.hp - vis.displayHp) * 9) * dt);
        vis.trailHp = Math.max(vis.trailHp, vis.displayHp);
      }

      if (vis.trailHold > 0) {
        vis.trailHold = Math.max(0, vis.trailHold - dt);
      } else if (vis.trailHp > vis.displayHp) {
        const trailGap = vis.trailHp - vis.displayHp;
        const trailDrop = Math.max(u.maxHp * 1.05, trailGap * 4.5) * dt;
        vis.trailHp = Math.max(vis.displayHp, vis.trailHp - trailDrop);
      } else {
        vis.trailHp = vis.displayHp;
      }

      vis.displayShield += (u.shield - vis.displayShield) * Math.min(1, dt * 11);
      if (Math.abs(u.shield - vis.displayShield) < 0.8) vis.displayShield = u.shield;
      vis.displayMana += (u.mana - vis.displayMana) * Math.min(1, dt * 12);

      activeUids.add(u.uid);

      const rig = this.getOrCreateUnitRig(u.uid, u.dexId, u.shiny);
      const basePos = this.gridFloatToWorld(u.y, u.x);
      const pos = basePos.clone();
      const worldH = this.getUnitWorldHeight(u.dexId, u.stars);
      const skillColor = POKEMON_MAP[u.speciesId]?.skill.color ?? '#facc15';

      let tiltDeg = 0;
      let scaleX = 1;
      let scaleY = 1;
      let liftY = 0;
      let attackRimGlow = false;

      // Normalized direction toward target (for melee lunges & ranged recoil)
      const targetPos = this.gridFloatToWorld(u.lungeTargetY, u.lungeTargetX);
      const dir = targetPos.sub(basePos);
      const hasDir = dir.length() > 0.05;
      if (hasDir) dir.normalize();

      const animProgress =
        u.animDuration > 0
          ? Math.max(0, Math.min(1, 1 - u.animTimer / u.animDuration))
          : 1;

      if (u.animState === 'cast' && u.animTimer > 0) {
        // SPECIAL / ULTIMATE CAST: dramatic levitation charge -> surge release -> landing squash
        attackRimGlow = true;
        if (animProgress < 0.42) {
          const t = animProgress / 0.42;
          const ease = Math.sin(t * (Math.PI / 2));
          liftY = ease * 0.56;
          scaleX = 1 + ease * 0.2;
          scaleY = 1 + ease * 0.22;
          tiltDeg = -8 * ease;
        } else if (animProgress < 0.74) {
          const t = (animProgress - 0.42) / 0.32;
          const surge = Math.sin(t * Math.PI);
          liftY = 0.56 * (1 - t * 0.35);
          if (hasDir) {
            const thrust = u.attackKind === 'melee' ? 0.36 * surge : -0.22 * surge;
            pos.addScaledVector(dir, thrust);
          }
          tiltDeg = (u.attackKind === 'melee' ? 20 : -16) * surge;
          scaleX = 1.16 + surge * 0.08;
          scaleY = 1.14 - surge * 0.08;
        } else {
          const t = (animProgress - 0.74) / 0.26;
          liftY = 0.36 * (1 - t);
          const landSquash = Math.sin(t * Math.PI);
          scaleX = 1 + landSquash * 0.12;
          scaleY = 1 - landSquash * 0.1;
        }
      } else if (u.animState === 'attack' && u.animTimer > 0) {
        if (u.attackKind === 'melee') {
          // MELEE BASIC ATTACK: Wind-up pull-back -> Explosive forward dash strike -> Snap back
          if (animProgress < 0.24) {
            const t = animProgress / 0.24;
            if (hasDir) pos.addScaledVector(dir, -0.24 * t);
            tiltDeg = -16 * t;
            scaleX = 1 + 0.13 * t;
            scaleY = 1 - 0.13 * t;
          } else if (animProgress < 0.6) {
            const t = (animProgress - 0.24) / 0.36;
            const snap = Math.sin(t * Math.PI);
            if (hasDir) pos.addScaledVector(dir, -0.24 * (1 - t) + 0.72 * snap);
            liftY = snap * 0.2;
            tiltDeg = 24 * snap;
            scaleX = 1 + 0.18 * snap;
            scaleY = 1 - 0.09 * snap;
            attackRimGlow = snap > 0.35;
          } else {
            const t = (animProgress - 0.6) / 0.4;
            const settle = 1 - t;
            if (hasDir) pos.addScaledVector(dir, 0.18 * settle);
            tiltDeg = 6 * settle;
            scaleX = 1 + 0.05 * Math.sin(t * Math.PI);
            scaleY = 1 - 0.05 * Math.sin(t * Math.PI);
          }
        } else {
          // RANGED BASIC ATTACK: Forward charge/aim -> Sharp backward recoil kickback -> Recovery
          if (animProgress < 0.28) {
            const t = animProgress / 0.28;
            if (hasDir) pos.addScaledVector(dir, 0.12 * t);
            tiltDeg = 12 * t;
            scaleX = 1 + 0.08 * t;
            scaleY = 1 + 0.08 * t;
            attackRimGlow = true;
          } else if (animProgress < 0.66) {
            const t = (animProgress - 0.28) / 0.38;
            const recoil = Math.sin(t * Math.PI);
            if (hasDir) pos.addScaledVector(dir, -0.28 * recoil);
            liftY = recoil * 0.11;
            tiltDeg = -15 * recoil;
            scaleX = 1 - 0.1 * recoil;
            scaleY = 1 + 0.14 * recoil;
            attackRimGlow = t < 0.45;
          } else {
            const t = (animProgress - 0.66) / 0.34;
            tiltDeg = -4 * (1 - t);
          }
        }
      } else if (u.animState === 'walk') {
        // WALKING STRIDE: Crisp rhythmic double-step hop + alternating waddle + step squash/stretch
        const stepSin = Math.sin(u.walkCycle * 11.5);
        const stepArc = Math.abs(stepSin);
        liftY = stepArc * 0.27;
        tiltDeg = stepSin * 13;
        scaleY = 0.91 + stepArc * 0.16;
        scaleX = 1.07 - stepArc * 0.1;
      } else {
        // COMBAT ALERT IDLE: Subtle energetic battle-ready bounce (faster than calm Prep Idle)
        const readyWave = Math.sin(this.animTime * 5.2 + basePos.x * 1.9 + basePos.z);
        liftY = Math.max(0, readyWave) * 0.035;
        scaleY = 1 + readyWave * 0.035;
        scaleX = 1 - readyWave * 0.024;
      }

      // Hit recoil squash & jitter overlay (takes priority visually on impact)
      if (u.hitFlash > 0) {
        pos.x += (Math.random() - 0.5) * 0.14;
        scaleX = 1.18;
        scaleY = 0.84;
        tiltDeg = -11;
      }

      // Keep shadow, pedestal ring, and vine snare firmly planted on the hex floor!
      rig.group.position.set(pos.x, 0, pos.z);
      rig.shadow.scale.setScalar(Math.max(0.42, 1 - liftY * 0.65));

      const ringMat = rig.ring.material as THREE.MeshBasicMaterial;
      ringMat.color.setHex(
        u.animState === 'cast' && u.animTimer > 0
          ? new THREE.Color(skillColor).getHex()
          : u.frontlineGuardTimer > 0
          ? 0xf59e0b
          : u.team === 'player'
          ? 0x4ade80
          : 0xf87171
      );
      ringMat.opacity = u.animState === 'cast' && u.animTimer > 0 ? 1.0 : 0.88;

      const auraMat = rig.aura.material as THREE.MeshBasicMaterial;
      if (u.castFlash > 0) {
        auraMat.color.set(skillColor);
        auraMat.opacity = Math.min(0.95, u.castFlash * 1.35);
      } else if (u.stars === 3) {
        auraMat.color.setHex(0xfacc15);
        auraMat.opacity = 0.22;
      } else {
        auraMat.opacity = 0;
      }

      const rootMat = rig.rootSnare.material as THREE.MeshStandardMaterial;
      if (u.rootTimer > 0) {
        rootMat.opacity = 0.92;
        rig.rootSnare.rotation.z = this.animTime * 1.4;
        const pulse = 1 + Math.sin(this.animTime * 7) * 0.08;
        rig.rootSnare.scale.set(pulse, pulse, 1);
      } else {
        rootMat.opacity = 0;
      }

      let filter = 'drop-shadow(0 4px 6px rgba(0,0,0,0.58))';
      if (u.hitFlash > 0) {
        filter = 'brightness(2.0) saturate(1.4) drop-shadow(0 0 8px #f87171)';
      } else if (u.castFlash > 0) {
        filter = `brightness(1.42) drop-shadow(0 0 14px ${skillColor})`;
      } else if (attackRimGlow) {
        filter = `brightness(1.22) drop-shadow(0 0 9px ${skillColor})`;
      } else if (u.poisonStacks > 0) {
        filter = 'drop-shadow(0 0 6px rgba(192, 132, 252, 0.72)) drop-shadow(0 4px 6px rgba(0,0,0,0.55))';
      } else if (u.stars === 3) {
        filter = 'drop-shadow(0 0 8px rgba(250, 204, 21, 0.72))';
      }

      const headPos = this.positionAnimatedUnit(
        rig,
        new THREE.Vector3(pos.x, 0.28 + liftY, pos.z),
        worldH,
        {
          facing: u.facing,
          tiltDeg,
          scaleX,
          scaleY,
          opacity: 1,
          filter,
        }
      );

      this.drawCombatUnitOverlay(
        u,
        headPos.clone().add(new THREE.Vector3(0, 0.26, 0)),
        vis
      );
    }

    for (const ft of combat.floatingTexts) {
      const wPos = this.gridFloatToWorld(ft.y, ft.x);
      wPos.y = 1.9 + (1 - ft.life) * 0.9;
      const pt = this.worldToScreen(wPos);
      ctx.save();
      ctx.globalAlpha = Math.min(1, ft.life * 1.4);
      ctx.font = ft.big
        ? 'bold 14px "Chakra Petch", sans-serif'
        : 'bold 12px "Chakra Petch", sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.92)';
      ctx.strokeText(ft.text, pt.x, pt.y);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, pt.x, pt.y);
      ctx.restore();
    }
  }

  private drawCombatUnitOverlay(
    u: CombatUnit,
    worldHeadPos: THREE.Vector3,
    vis: {
      displayHp: number;
      trailHp: number;
      displayShield: number;
      displayMana: number;
    }
  ): void {
    const screen = this.worldToScreen(worldHeadPos);
    this.drawUnitStatusBars({
      screenX: screen.x,
      barY: screen.y - 12,
      isAlly: u.team === 'player',
      hp: vis.displayHp,
      trailHp: vis.trailHp,
      maxHp: u.maxHp,
      shield: vis.displayShield,
      mana: vis.displayMana,
      maxMana: u.maxMana,
      stars: u.stars,
      shiny: u.shiny,
      alpha: 1,
      stunTimer: u.stunTimer,
      rootTimer: u.rootTimer,
      poisonStacks: u.poisonStacks,
      burnTimer: u.burnTimer,
    });
  }

  dispose(): void {
    this.unsubStyle?.();
    for (const [, rig] of this.unitRigs) {
      rig.imgEl.remove();
    }
    this.unitRigs.clear();
    this.animUnitsLayer.remove();
    this.vfx.clear();
    this.softShadowTex.dispose();
    this.renderer.dispose();
  }
}
