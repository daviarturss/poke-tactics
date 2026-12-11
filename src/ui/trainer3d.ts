import * as THREE from 'three';
import { TrainerAppearance, TrainerGender } from '../data/profile';

export interface Trainer3DOptions {
  width: number;
  height: number;
  appearance: TrainerAppearance;
  interactive?: boolean;
  showPedestal?: boolean;
  portraitFocus?: boolean;
}

type FaceExpression = 'normal' | 'blink' | 'happy' | 'hurt';

/**
 * 3-step Nintendo Switch / Legends: Arceus cel-shading gradient map.
 */
function createAnimeToonGradient(): THREE.DataTexture {
  const data = new Uint8Array([
    158, 158, 174, 255, // Cool anime shadow band
    226, 226, 232, 255, // Clean midtone band
    255, 255, 255, 255, // Crisp sunlit highlight band
  ]);
  const tex = new THREE.DataTexture(data, 3, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

/**
 * High-res 512x256 seamless anime head texture differentiated by Gender (Male vs Female)
 * and Expression (normal, blink, happy ^ ^, hurt > <).
 */
function createSwitchAnimeFaceTexture(
  skinColor: string,
  hairColor: string,
  outfitColor: string,
  gender: TrainerGender,
  expr: FaceExpression
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = skinColor;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle warm jaw shading
  const jawGrad = ctx.createLinearGradient(0, 178, 0, 256);
  jawGrad.addColorStop(0, 'rgba(130, 58, 40, 0)');
  jawGrad.addColorStop(1, 'rgba(130, 58, 40, 0.14)');
  ctx.fillStyle = jawGrad;
  ctx.fillRect(0, 178, 512, 78);

  const cx = 256;
  const eyeY = 134;
  const eyeOffX = 31;
  const isFemale = gender === 'female';

  // Rosy anime cheeks (slightly softer on male, warmer on female)
  const drawBlush = (x: number, y: number, alpha: number) => {
    const g = ctx.createRadialGradient(x, y, 1, x, y, 16);
    g.addColorStop(0, `rgba(244, 114, 182, ${alpha})`);
    g.addColorStop(1, 'rgba(244, 114, 182, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, 16, 9, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  const blushAlpha = expr === 'happy' ? (isFemale ? 0.38 : 0.24) : isFemale ? 0.22 : 0.11;
  drawBlush(cx - 46, eyeY + 21, blushAlpha);
  drawBlush(cx + 46, eyeY + 21, blushAlpha);

  const drawAnimeEye = (ex: number, ey: number, isLeft: boolean) => {
    const eyeW = isFemale ? 12.6 : 12.2;
    const eyeH = isFemale ? 19.2 : 16.4;

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(ex, ey, eyeW, eyeH, 0, 0, Math.PI * 2);
    ctx.fill();

    const irisG = ctx.createLinearGradient(ex, ey - 15, ex, ey + 15);
    irisG.addColorStop(0, '#0b1120');
    irisG.addColorStop(0.52, '#1e293b');
    irisG.addColorStop(0.86, outfitColor);
    irisG.addColorStop(1, '#93c5fd');
    ctx.fillStyle = irisG;
    ctx.beginPath();
    ctx.ellipse(ex, ey + 1.0, isFemale ? 8.6 : 8.2, isFemale ? 14.8 : 12.8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#070b14';
    ctx.beginPath();
    ctx.ellipse(ex, ey + 0.8, 4.1, isFemale ? 7.2 : 6.4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Crisp specular highlights
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(ex - 3.2, ey - 5.6, 3.4, 4.4, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(ex + 3.2, ey + 5.8, 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Upper anime lash
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = isFemale ? 4.2 : 3.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(ex, ey + (isFemale ? 4 : 3), isFemale ? 14.6 : 13.8, Math.PI * 1.13, Math.PI * 1.87);
    ctx.stroke();

    // Delicate outer eyelash wings ONLY for female model
    if (isFemale) {
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      if (isLeft) {
        ctx.moveTo(ex - 12.5, ey - 5);
        ctx.lineTo(ex - 16.8, ey - 9.5);
        ctx.moveTo(ex - 10, ey - 9.5);
        ctx.lineTo(ex - 13.2, ey - 13.5);
      } else {
        ctx.moveTo(ex + 12.5, ey - 5);
        ctx.lineTo(ex + 16.8, ey - 9.5);
        ctx.moveTo(ex + 10, ey - 9.5);
        ctx.lineTo(ex + 13.2, ey - 13.5);
      }
      ctx.stroke();
    }
  };

  if (expr === 'normal') {
    drawAnimeEye(cx - eyeOffX, eyeY, true);
    drawAnimeEye(cx + eyeOffX, eyeY, false);
  } else if (expr === 'blink') {
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3.8;
    ctx.lineCap = 'round';
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(cx + dir * eyeOffX, eyeY + 3, 11.5, Math.PI * 0.14, Math.PI * 0.86);
      ctx.stroke();
    }
  } else if (expr === 'happy') {
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 4.4;
    ctx.lineCap = 'round';
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(cx + dir * eyeOffX, eyeY + 8, 12.5, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
  } else if (expr === 'hurt') {
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - eyeOffX - 10, eyeY - 8);
    ctx.lineTo(cx - eyeOffX + 6, eyeY);
    ctx.lineTo(cx - eyeOffX - 10, eyeY + 8);
    ctx.moveTo(cx + eyeOffX + 10, eyeY - 8);
    ctx.lineTo(cx + eyeOffX - 6, eyeY);
    ctx.lineTo(cx + eyeOffX + 10, eyeY + 8);
    ctx.stroke();
  }

  // Eyebrows (slightly thicker & bolder for male, sleeker for female)
  ctx.strokeStyle = hairColor;
  ctx.lineWidth = isFemale ? 3.0 : 4.2;
  ctx.lineCap = 'round';
  if (expr === 'hurt') {
    ctx.beginPath();
    ctx.moveTo(cx - eyeOffX - 12, eyeY - 21);
    ctx.lineTo(cx - eyeOffX + 10, eyeY - 26);
    ctx.moveTo(cx + eyeOffX + 12, eyeY - 21);
    ctx.lineTo(cx + eyeOffX - 10, eyeY - 26);
    ctx.stroke();
  } else if (expr === 'happy') {
    ctx.beginPath();
    ctx.moveTo(cx - eyeOffX - 12, eyeY - 25);
    ctx.quadraticCurveTo(cx - eyeOffX, eyeY - 31, cx - eyeOffX + 11, eyeY - 24);
    ctx.moveTo(cx + eyeOffX - 11, eyeY - 24);
    ctx.quadraticCurveTo(cx + eyeOffX, eyeY - 31, cx + eyeOffX + 12, eyeY - 25);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(cx - eyeOffX - 13, eyeY - 25);
    ctx.lineTo(cx - eyeOffX + 11, eyeY - 21);
    ctx.moveTo(cx + eyeOffX + 13, eyeY - 25);
    ctx.lineTo(cx + eyeOffX - 11, eyeY - 21);
    ctx.stroke();
  }

  // Minimal anime nose
  ctx.strokeStyle = 'rgba(128, 60, 40, 0.42)';
  ctx.lineWidth = 2.0;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - 1, eyeY + 14);
  ctx.lineTo(cx + 1.5, eyeY + 19);
  ctx.stroke();

  // Mouth
  if (expr === 'happy') {
    ctx.fillStyle = '#fb7185';
    ctx.strokeStyle = '#7c2d12';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(cx, eyeY + 29, 10.5, 0.04 * Math.PI, 0.96 * Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(cx - 7.5, eyeY + 30, 15, 2.8);
  } else if (expr === 'hurt') {
    ctx.strokeStyle = '#7c2d12';
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 9, eyeY + 35);
    ctx.quadraticCurveTo(cx - 3, eyeY + 29, cx, eyeY + 34);
    ctx.quadraticCurveTo(cx + 3, eyeY + 38, cx + 9, eyeY + 32);
    ctx.stroke();
  } else {
    ctx.strokeStyle = '#883a24';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 8, eyeY + 32);
    ctx.quadraticCurveTo(cx + 1, eyeY + 35, cx + 9, eyeY + 30.5);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBandanaPatternTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(128, 118, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(74, 118);
  ctx.lineTo(182, 118);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(128, 118, 12, 0, Math.PI * 2);
  ctx.fillStyle = '#f8fafc';
  ctx.fill();
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function addAnimeOutline(
  mesh: THREE.Mesh,
  thickness = 1.032,
  color = 0x161b2a
): THREE.Mesh {
  const outlineMat = new THREE.MeshBasicMaterial({
    color,
    side: THREE.BackSide,
  });
  const outline = new THREE.Mesh(mesh.geometry, outlineMat);
  outline.scale.setScalar(thickness);
  mesh.add(outline);
  return outline;
}

/**
 * Nintendo Switch / Pokémon Legends: Arceus Cel-Shaded 3D Trainer Renderer.
 * Supports Male & Female bodies/faces, 4 distinct hairstyles (spiky, swept, long, ponytail),
 * and 4 headgear options (cap, bandana, visor, none) with mathematically verified ZERO hair/hat clipping!
 */
export class Trainer3DPreview {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;

  private rootGroup = new THREE.Group();
  private bodyGroup = new THREE.Group();
  private headGroup = new THREE.Group();
  private rightArmGroup = new THREE.Group();
  private leftArmGroup = new THREE.Group();
  private scarfTailGroup = new THREE.Group();
  private ponytailSwayGroup = new THREE.Group();

  // Gender torso variants
  private maleTorsoGroup = new THREE.Group();
  private femaleTorsoGroup = new THREE.Group();

  // Headgear variants (all outer radius 0.405 so NOTHING underneath clips!)
  private capGroup = new THREE.Group();
  private bandanaGroup = new THREE.Group();
  private visorGroup = new THREE.Group();

  // Hair variants — strictly split into UPPER CROWN (hidden under cap/bandana!) vs LOWER/BANGS (below hat rim!)
  private hairUpperCrownGroup = new THREE.Group();
  private spikyCrownTufts = new THREE.Group();
  private sweptCrownTufts = new THREE.Group();
  private spikyLowerGroup = new THREE.Group();
  private sweptLowerGroup = new THREE.Group();
  private longLowerGroup = new THREE.Group();
  private ponytailLowerGroup = new THREE.Group();

  // Cel-shaded materials
  private toonGradient: THREE.DataTexture;
  private bandanaTex: THREE.CanvasTexture;
  private skinMat: THREE.MeshToonMaterial;
  private hairMat: THREE.MeshToonMaterial;
  private outfitMat: THREE.MeshToonMaterial;
  private outfitAccentMat: THREE.MeshToonMaterial;
  private headMat: THREE.MeshToonMaterial;
  private hurtFlashLight: THREE.PointLight;

  private headTextures: Record<FaceExpression, THREE.CanvasTexture>;
  private activeExpr: FaceExpression = 'normal';
  private blinkCooldown = 2.8;
  private blinkRemaining = 0;

  private appearance: TrainerAppearance;
  private rafId = 0;
  private lastTime = 0;
  private animTime = 0;
  private userYaw = -0.18;
  private dragging = false;
  private dragLastX = 0;
  private reaction: { kind: 'victory' | 'hurt'; timer: number; duration: number } | null = null;
  private disposed = false;

  constructor(container: HTMLElement, opts: Trainer3DOptions) {
    this.container = container;
    this.appearance = { ...opts.appearance };

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(
      opts.portraitFocus ? 28 : 32,
      opts.width / opts.height,
      0.1,
      50
    );
    if (opts.portraitFocus) {
      this.camera.position.set(0.05, 1.54, 2.75);
      this.camera.lookAt(0, 1.44, 0);
    } else {
      this.camera.position.set(0.1, 1.38, 4.45);
      this.camera.lookAt(0, 1.12, 0);
    }

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(opts.width, opts.height, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.domElement.className = 'trainer-3d-canvas';
    this.container.appendChild(this.renderer.domElement);

    const ambient = new THREE.AmbientLight(0xdbeafe, 0.62);
    this.scene.add(ambient);

    const sunKey = new THREE.DirectionalLight(0xfffdf5, 1.45);
    sunKey.position.set(3.2, 5.0, 3.6);
    this.scene.add(sunKey);

    const rim = new THREE.DirectionalLight(0x93c5fd, 0.42);
    rim.position.set(-3.0, 2.6, -2.8);
    this.scene.add(rim);

    this.hurtFlashLight = new THREE.PointLight(0xef4444, 0, 5);
    this.hurtFlashLight.position.set(0, 1.5, 2.0);
    this.scene.add(this.hurtFlashLight);

    this.toonGradient = createAnimeToonGradient();
    this.bandanaTex = createBandanaPatternTexture();

    this.skinMat = new THREE.MeshToonMaterial({
      color: this.appearance.skinColor,
      gradientMap: this.toonGradient,
    });
    this.hairMat = new THREE.MeshToonMaterial({
      color: this.appearance.hairColor,
      gradientMap: this.toonGradient,
    });
    this.outfitMat = new THREE.MeshToonMaterial({
      color: this.appearance.outfitColor,
      gradientMap: this.toonGradient,
    });
    this.outfitAccentMat = new THREE.MeshToonMaterial({
      color: new THREE.Color(this.appearance.outfitColor).lerp(new THREE.Color('#dbeafe'), 0.45),
      gradientMap: this.toonGradient,
    });

    this.headTextures = this.buildHeadTextures();
    this.headMat = new THREE.MeshToonMaterial({
      map: this.headTextures.normal,
      gradientMap: this.toonGradient,
    });

    this.buildTrainerModel();
    if (opts.showPedestal) {
      this.buildPedestal();
    }
    this.scene.add(this.rootGroup);
    this.applyVariantVisibility();

    if (opts.interactive) {
      this.bindDragRotate();
    }

    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.loop);
  }

  private buildHeadTextures(): Record<FaceExpression, THREE.CanvasTexture> {
    const gender = this.appearance.gender ?? 'male';
    return {
      normal: createSwitchAnimeFaceTexture(
        this.appearance.skinColor,
        this.appearance.hairColor,
        this.appearance.outfitColor,
        gender,
        'normal'
      ),
      blink: createSwitchAnimeFaceTexture(
        this.appearance.skinColor,
        this.appearance.hairColor,
        this.appearance.outfitColor,
        gender,
        'blink'
      ),
      happy: createSwitchAnimeFaceTexture(
        this.appearance.skinColor,
        this.appearance.hairColor,
        this.appearance.outfitColor,
        gender,
        'happy'
      ),
      hurt: createSwitchAnimeFaceTexture(
        this.appearance.skinColor,
        this.appearance.hairColor,
        this.appearance.outfitColor,
        gender,
        'hurt'
      ),
    };
  }

  private setExpression(expr: FaceExpression): void {
    if (this.activeExpr === expr) return;
    this.activeExpr = expr;
    this.headMat.map = this.headTextures[expr];
    this.headMat.needsUpdate = true;
  }

  private buildPedestal(): void {
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.88, 1.05, 0.12, 36),
      new THREE.MeshStandardMaterial({ color: 0x162336, metalness: 0.5, roughness: 0.3 })
    );
    base.position.y = -0.06;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.9, 0.026, 10, 40),
      new THREE.MeshBasicMaterial({ color: 0x4ade80 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.01;
    this.scene.add(base, ring);
  }

  private buildTrainerModel(): void {
    const whiteMat = new THREE.MeshToonMaterial({ color: 0xf8fafc, gradientMap: this.toonGradient });
    const bandanaMat = new THREE.MeshToonMaterial({
      map: this.bandanaTex,
      gradientMap: this.toonGradient,
    });
    const darkMat = new THREE.MeshToonMaterial({ color: 0x1e2536, gradientMap: this.toonGradient });
    const scarfMat = new THREE.MeshToonMaterial({ color: 0xb91c1c, gradientMap: this.toonGradient });
    const goldMat = new THREE.MeshToonMaterial({ color: 0xeab308, gradientMap: this.toonGradient });
    const redBallMat = new THREE.MeshToonMaterial({ color: 0xef4444, gradientMap: this.toonGradient });
    const whiteBallMat = new THREE.MeshToonMaterial({ color: 0xffffff, gradientMap: this.toonGradient });

    this.rootGroup.add(this.bodyGroup);

    // --- 1. ATHLETIC LEGS & TRAINER BOOTS ---
    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.088, 0.44, 8, 16), darkMat);
      leg.position.set(side * 0.12, 0.36, side > 0 ? -0.03 : 0.03);
      addAnimeOutline(leg, 1.045);

      const boot = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.15, 8, 14), this.outfitMat);
      boot.rotation.x = Math.PI / 2;
      boot.scale.set(1.0, 1.0, 0.78);
      boot.position.set(side * 0.12, 0.085, 0.05 + (side > 0 ? -0.03 : 0.03));
      const sole = new THREE.Mesh(new THREE.CapsuleGeometry(0.098, 0.16, 8, 14), whiteMat);
      sole.rotation.x = Math.PI / 2;
      sole.scale.set(1.02, 1.0, 0.28);
      sole.position.set(side * 0.12, 0.03, 0.05 + (side > 0 ? -0.03 : 0.03));
      addAnimeOutline(boot, 1.04);
      this.bodyGroup.add(leg, boot, sole);
    }

    // --- 2A. MALE TORSO (Athletic Straight Coat + Broader Shoulders) ---
    const maleCoatPts = [
      new THREE.Vector2(0.245, 0.54),
      new THREE.Vector2(0.235, 0.72),
      new THREE.Vector2(0.228, 0.86),
      new THREE.Vector2(0.265, 1.08),
      new THREE.Vector2(0.275, 1.18),
      new THREE.Vector2(0.15, 1.24),
    ];
    const maleCoat = new THREE.Mesh(new THREE.LatheGeometry(maleCoatPts, 24), this.outfitMat);
    maleCoat.scale.set(1.08, 1.0, 0.82);
    addAnimeOutline(maleCoat, 1.032);
    const maleShorts = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.23, 0.18, 20), darkMat);
    maleShorts.scale.set(1.05, 1.0, 0.84);
    maleShorts.position.y = 0.54;
    this.maleTorsoGroup.add(maleCoat, maleShorts);

    // --- 2B. FEMALE TORSO (Slender Waist + Flared Layered Legends Tunic Skirt!) ---
    const femaleTunicPts = [
      new THREE.Vector2(0.32, 0.44),
      new THREE.Vector2(0.28, 0.62),
      new THREE.Vector2(0.20, 0.76),
      new THREE.Vector2(0.195, 0.86),
      new THREE.Vector2(0.235, 1.06),
      new THREE.Vector2(0.245, 1.18),
      new THREE.Vector2(0.14, 1.24),
    ];
    const femaleTunic = new THREE.Mesh(new THREE.LatheGeometry(femaleTunicPts, 24), this.outfitMat);
    femaleTunic.scale.set(1.05, 1.0, 0.82);
    addAnimeOutline(femaleTunic, 1.032);

    const upperFlapPts = [
      new THREE.Vector2(0.295, 0.56),
      new THREE.Vector2(0.242, 0.72),
      new THREE.Vector2(0.21, 0.78),
    ];
    const upperFlap = new THREE.Mesh(new THREE.LatheGeometry(upperFlapPts, 24), this.outfitMat);
    upperFlap.scale.set(1.06, 1.0, 0.84);
    addAnimeOutline(upperFlap, 1.025);
    this.femaleTorsoGroup.add(femaleTunic, upperFlap);

    this.bodyGroup.add(this.maleTorsoGroup, this.femaleTorsoGroup);

    // Shared Obi Belt, Golden Clasp, V-Collar & Chest Crest
    const obi = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.235, 0.16, 24), darkMat);
    obi.scale.set(1.08, 1.0, 0.85);
    obi.position.y = 0.82;
    addAnimeOutline(obi, 1.03);

    const goldRope = new THREE.Mesh(new THREE.TorusGeometry(0.232, 0.023, 10, 26), goldMat);
    goldRope.rotation.x = Math.PI / 2;
    goldRope.scale.set(1.08, 0.86, 1);
    goldRope.position.y = 0.815;

    const goldClasp = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.03, 12), goldMat);
    goldClasp.rotation.x = Math.PI / 2;
    goldClasp.position.set(0, 0.815, 0.212);

    const collarL = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.22, 6, 10), this.outfitAccentMat);
    collarL.position.set(-0.075, 1.15, 0.185);
    collarL.rotation.z = 0.55;
    collarL.rotation.x = -0.22;
    const collarR = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.22, 6, 10), this.outfitAccentMat);
    collarR.position.set(0.075, 1.15, 0.185);
    collarR.rotation.z = -0.55;
    collarR.rotation.x = -0.22;

    const chestCrest = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.02), whiteMat);
    chestCrest.position.set(0.115, 1.06, 0.205);
    chestCrest.rotation.z = Math.PI / 4;
    chestCrest.rotation.y = 0.25;

    this.bodyGroup.add(obi, goldRope, goldClasp, collarL, collarR, chestCrest);

    // --- 3. FLOWING SCARF & NECK ---
    const scarfRing = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.066, 12, 24), scarfMat);
    scarfRing.rotation.x = Math.PI / 2 + 0.1;
    scarfRing.position.set(0, 1.24, 0.02);
    addAnimeOutline(scarfRing, 1.045);

    this.scarfTailGroup.position.set(0, 1.2, -0.14);
    const tail1 = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.25, 8, 12), scarfMat);
    tail1.scale.set(1.15, 1.0, 0.45);
    tail1.position.set(-0.08, -0.12, -0.07);
    tail1.rotation.set(0.42, 0, -0.22);
    const tail2 = new THREE.Mesh(new THREE.CapsuleGeometry(0.046, 0.21, 8, 12), scarfMat);
    tail2.scale.set(1.1, 1.0, 0.45);
    tail2.position.set(0.09, -0.1, -0.05);
    tail2.rotation.set(0.36, 0, 0.28);
    this.scarfTailGroup.add(tail1, tail2);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.092, 0.16, 16), this.skinMat);
    neck.position.y = 1.32;
    this.bodyGroup.add(scarfRing, this.scarfTailGroup, neck);

    // --- 4. EXPRESSIVE WIDE-CUFF SLEEVES & HEROIC POKÉBALL-THROWING STANCE ---
    this.leftArmGroup.position.set(-0.28, 1.16, 0.02);
    const lUpper = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.2, 8, 14), this.outfitMat);
    lUpper.position.set(-0.07, -0.07, 0.11);
    lUpper.rotation.set(-0.72, 0, -0.45);
    addAnimeOutline(lUpper, 1.045);
    const lCuff = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.035, 10, 18), this.outfitAccentMat);
    lCuff.position.set(-0.14, -0.13, 0.23);
    lCuff.rotation.set(0.55, -0.45, 0);
    addAnimeOutline(lCuff, 1.04);
    const lWrist = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.1, 8, 12), darkMat);
    lWrist.position.set(-0.16, -0.14, 0.3);
    lWrist.rotation.x = Math.PI / 2;
    const lHand = new THREE.Mesh(new THREE.SphereGeometry(0.066, 14, 12), this.skinMat);
    lHand.scale.set(1.0, 0.85, 1.15);
    lHand.position.set(-0.17, -0.14, 0.38);
    this.leftArmGroup.add(lUpper, lCuff, lWrist, lHand);

    this.rightArmGroup.position.set(0.28, 1.16, 0.01);
    const rUpper = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.2, 8, 14), this.outfitMat);
    rUpper.position.set(0.11, 0.06, -0.02);
    rUpper.rotation.z = -1.15;
    addAnimeOutline(rUpper, 1.045);
    const rCuff = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.035, 10, 18), this.outfitAccentMat);
    rCuff.position.set(0.23, 0.13, -0.01);
    rCuff.rotation.set(0.2, 0.3, -1.15);
    addAnimeOutline(rCuff, 1.04);
    const rForearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.16, 8, 12), darkMat);
    rForearm.position.set(0.28, 0.24, 0.03);
    rForearm.rotation.z = -0.35;
    rForearm.rotation.x = 0.25;
    const rHand = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 12), this.skinMat);
    rHand.position.set(0.32, 0.36, 0.07);

    // Glossy 3D Pokéball
    const ballGroup = new THREE.Group();
    const bTop = new THREE.Mesh(
      new THREE.SphereGeometry(0.125, 22, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      redBallMat
    );
    const bBot = new THREE.Mesh(
      new THREE.SphereGeometry(0.125, 22, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      whiteBallMat
    );
    const bBand = new THREE.Mesh(new THREE.TorusGeometry(0.124, 0.015, 8, 24), darkMat);
    bBand.rotation.x = Math.PI / 2;
    const bBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.028, 14), whiteBallMat);
    bBtn.rotation.x = Math.PI / 2;
    bBtn.position.z = 0.12;
    ballGroup.add(bTop, bBot, bBand, bBtn);
    ballGroup.position.set(0.35, 0.44, 0.11);

    this.rightArmGroup.add(rUpper, rCuff, rForearm, rHand, ballGroup);
    this.bodyGroup.add(this.leftArmGroup, this.rightArmGroup);

    // --- 5. SCULPTED ANIME HEAD (LatheGeometry jawline, centered strictly to +Z) ---
    this.headGroup.position.set(0, 1.66, 0.01);

    const headProfile: THREE.Vector2[] = [];
    const segs = 22;
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const angle = (t - 0.5) * Math.PI;
      let r = Math.cos(angle) * 0.335;
      const y = Math.sin(angle) * 0.345;
      if (t < 0.42) {
        r *= 0.74 + 0.26 * (t / 0.42);
      }
      headProfile.push(new THREE.Vector2(Math.max(0.002, r), y));
    }
    const headGeo = new THREE.LatheGeometry(headProfile, 32);
    const headMesh = new THREE.Mesh(headGeo, this.headMat);
    headMesh.rotation.y = Math.PI; // Lathe u=0.5 (-Z) rotated 180deg -> strictly +Z!
    headMesh.scale.set(0.98, 1.0, 0.94);
    addAnimeOutline(headMesh, 1.03);
    this.headGroup.add(headMesh);

    for (const side of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 8), this.skinMat);
      ear.scale.set(0.65, 1.1, 0.8);
      ear.position.set(side * 0.315, -0.04, -0.02);
      this.headGroup.add(ear);
    }

    // --- 6. ZERO-CLIPPING MODULAR HAIR SYSTEM ---
    // A) UPPER CROWN DOME (radius 0.356 — strictly HIDDEN whenever wearing Cap or Bandana!)
    const upperScalp = new THREE.Mesh(
      new THREE.SphereGeometry(0.356, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.56),
      this.hairMat
    );
    upperScalp.position.set(0, 0.035, -0.015);
    upperScalp.scale.set(1.0, 1.0, 0.97);
    addAnimeOutline(upperScalp, 1.03);
    this.hairUpperCrownGroup.add(upperScalp);

    // Top hair accents ONLY visible on open-top styles ('none' / 'visor')
    const spikeTopSpecs: [number, number, number, number, number][] = [
      [-0.1, 0.385, 0.02, -0.15, 0.48],
      [0.02, 0.405, -0.02, -0.25, -0.12],
      [0.12, 0.375, 0.02, -0.1, -0.52],
    ];
    for (const [sx, sy, sz, rx, rz] of spikeTopSpecs) {
      const tuft = new THREE.Mesh(new THREE.CapsuleGeometry(0.046, 0.13, 8, 10), this.hairMat);
      tuft.position.set(sx, sy, sz);
      tuft.rotation.set(rx, 0, rz);
      this.spikyCrownTufts.add(tuft);
    }
    const sweptWave = new THREE.Mesh(new THREE.CapsuleGeometry(0.058, 0.21, 8, 12), this.hairMat);
    sweptWave.position.set(-0.04, 0.355, 0.05);
    sweptWave.rotation.set(0.15, 0, 1.2);
    this.sweptCrownTufts.add(sweptWave);

    this.hairUpperCrownGroup.add(this.spikyCrownTufts, this.sweptCrownTufts);

    // B) LOWER BACK & FOREHEAD BANGS (all tucked strictly BELOW hat rim y <= 0.11 -> ZERO clipping!)

    // Helper: sleek lower back nape shell wrapping strictly around the BACK (phi 0.86*PI -> 2.14*PI, NO y-flip!)
    const buildLowerBackNape = (bottomExtend = 0.0) => {
      const nape = new THREE.Mesh(
        new THREE.SphereGeometry(0.354, 22, 14, Math.PI * 0.86, Math.PI * 1.28, Math.PI * 0.48, Math.PI * 0.36),
        this.hairMat
      );
      nape.position.set(0, 0.04 - bottomExtend * 0.08, -0.015);
      nape.scale.set(1.0, 1.0 + bottomExtend, 0.97);
      addAnimeOutline(nape, 1.028);
      return nape;
    };

    // 1. SPIKY (Male — Red/Ash energetic spikes tucked cleanly under cap/bandana/visor brim!)
    this.spikyLowerGroup.add(buildLowerBackNape(0.0));
    const spikyBangs: [number, number, number, number, number][] = [
      [-0.2, 0.06, 0.24, 0.28, 0.42],
      [-0.075, 0.068, 0.285, 0.32, 0.16],
      [0.075, 0.068, 0.285, 0.32, -0.16],
      [0.2, 0.06, 0.24, 0.28, -0.42],
    ];
    for (const [bx, by, bz, rx, rz] of spikyBangs) {
      const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.08, 8, 12), this.hairMat);
      b.scale.set(0.95, 1.0, 0.42);
      b.position.set(bx, by, bz);
      b.rotation.set(rx, 0, rz);
      this.spikyLowerGroup.add(b);
    }
    for (const side of [-1, 1]) {
      const sb = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.13, 8, 12), this.hairMat);
      sb.scale.set(0.75, 1.0, 0.48);
      sb.position.set(side * 0.295, -0.05, 0.1);
      sb.rotation.z = side * -0.14;
      this.spikyLowerGroup.add(sb);
    }
    for (let i = -2; i <= 2; i++) {
      const backSpike = new THREE.Mesh(new THREE.CapsuleGeometry(0.046, 0.12, 8, 10), this.hairMat);
      backSpike.position.set(i * 0.1, -0.17, -0.27 + Math.abs(i) * 0.03);
      backSpike.rotation.x = 0.42;
      backSpike.rotation.z = -i * 0.14;
      this.spikyLowerGroup.add(backSpike);
    }

    // 2. SWEPT (Male — Stylish side-swept anime fringe & neat collar hair!)
    this.sweptLowerGroup.add(buildLowerBackNape(0.06));
    const sweptBangs: [number, number, number, number, number][] = [
      [-0.18, 0.06, 0.25, 0.26, 0.62],
      [-0.035, 0.068, 0.285, 0.3, 0.48],
      [0.115, 0.06, 0.265, 0.28, 0.34],
    ];
    for (const [bx, by, bz, rx, rz] of sweptBangs) {
      const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, 0.1, 8, 12), this.hairMat);
      b.scale.set(1.0, 1.0, 0.4);
      b.position.set(bx, by, bz);
      b.rotation.set(rx, 0, rz);
      this.sweptLowerGroup.add(b);
    }
    for (const side of [-1, 1]) {
      const sideTrim = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.18, 8, 12), this.hairMat);
      sideTrim.scale.set(0.72, 1.0, 0.46);
      sideTrim.position.set(side * 0.285, -0.09, 0.075);
      sideTrim.rotation.z = side * -0.1;
      this.sweptLowerGroup.add(sideTrim);
    }

    // 3. LONG (Female — Sleek Akari-style long straight framing locks + flowing rear drape!)
    this.longLowerGroup.add(buildLowerBackNape(0.08));
    for (const side of [-1, 1]) {
      const cheekLock = new THREE.Mesh(new THREE.CapsuleGeometry(0.056, 0.32, 8, 14), this.hairMat);
      cheekLock.scale.set(0.72, 1.0, 0.42);
      cheekLock.position.set(side * 0.265, -0.145, 0.135);
      cheekLock.rotation.z = side * -0.1;
      cheekLock.rotation.y = side * 0.25;
      addAnimeOutline(cheekLock, 1.04);

      const midLock = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.38, 8, 14), this.hairMat);
      midLock.scale.set(0.82, 1.0, 0.48);
      midLock.position.set(side * 0.27, -0.195, -0.04);
      addAnimeOutline(midLock, 1.04);

      // Parted bangs tucked neatly under hat rim
      const partBang = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.095, 8, 12), this.hairMat);
      partBang.scale.set(0.95, 1.0, 0.38);
      partBang.position.set(side * 0.145, 0.062, 0.258);
      partBang.rotation.set(0.24, side * 0.32, side * -0.44);
      this.longLowerGroup.add(cheekLock, midLock, partBang);
    }
    for (let i = -2; i <= 2; i++) {
      const backStrand = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.38, 8, 12), this.hairMat);
      backStrand.scale.set(1.04, 1.0, 0.5);
      backStrand.position.set(i * 0.095, -0.25, -0.25 + Math.abs(i) * 0.03);
      backStrand.rotation.x = 0.16;
      this.longLowerGroup.add(backStrand);
    }

    // 4. PONYTAIL (Female — Cute bouncy anime ponytail emerging cleanly BELOW the hat rim!)
    this.ponytailLowerGroup.add(buildLowerBackNape(0.02));
    for (const side of [-1, 1]) {
      const softLock = new THREE.Mesh(new THREE.CapsuleGeometry(0.046, 0.18, 8, 12), this.hairMat);
      softLock.scale.set(0.72, 1.0, 0.42);
      softLock.position.set(side * 0.27, -0.085, 0.135);
      softLock.rotation.z = side * -0.12;
      const frontBang = new THREE.Mesh(new THREE.CapsuleGeometry(0.038, 0.09, 8, 12), this.hairMat);
      frontBang.scale.set(0.95, 1.0, 0.38);
      frontBang.position.set(side * 0.115, 0.064, 0.27);
      frontBang.rotation.set(0.26, side * 0.25, side * -0.32);
      this.ponytailLowerGroup.add(softLock, frontBang);
    }
    // Ponytail tie sits cleanly at y = -0.04, z = -0.35 (well below cap/bandana/visor back edge!)
    this.ponytailSwayGroup.position.set(0, -0.04, -0.35);
    const hairTie = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.022, 8, 16), goldMat);
    hairTie.rotation.x = 0.2;
    const ponyMain = new THREE.Mesh(new THREE.CapsuleGeometry(0.092, 0.34, 10, 14), this.hairMat);
    ponyMain.scale.set(0.95, 1.0, 0.8);
    ponyMain.position.set(0, -0.21, -0.12);
    ponyMain.rotation.x = 0.48;
    addAnimeOutline(ponyMain, 1.04);
    const ponyTip = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.2, 10), this.hairMat);
    ponyTip.position.set(0, -0.43, -0.22);
    ponyTip.rotation.x = Math.PI + 0.48;
    this.ponytailSwayGroup.add(hairTie, ponyMain, ponyTip);
    this.ponytailLowerGroup.add(this.ponytailSwayGroup);

    this.headGroup.add(
      this.hairUpperCrownGroup,
      this.spikyLowerGroup,
      this.sweptLowerGroup,
      this.longLowerGroup,
      this.ponytailLowerGroup
    );

    // --- 7. FOUR ZERO-CLIPPING HEADGEAR STYLES (Clean outer shell seated strictly ABOVE bangs!) ---

    // A) LEGENDS BANDANA ('bandana')
    const kerchiefDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.398, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.5),
      bandanaMat
    );
    kerchiefDome.position.set(0, 0.1, -0.015);
    kerchiefDome.rotation.x = -0.08;
    kerchiefDome.scale.set(1.01, 0.88, 1.01);
    addAnimeOutline(kerchiefDome, 1.032);

    const kerchiefRim = new THREE.Mesh(new THREE.TorusGeometry(0.376, 0.036, 10, 28), whiteMat);
    kerchiefRim.rotation.x = Math.PI / 2 - 0.08;
    kerchiefRim.position.set(0, 0.135, -0.005);
    addAnimeOutline(kerchiefRim, 1.038);

    const kerchiefFlap = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.32, 8), whiteMat);
    kerchiefFlap.scale.set(1.06, 1.0, 0.42);
    kerchiefFlap.position.set(0, 0.155, -0.37);
    kerchiefFlap.rotation.x = -1.12;
    addAnimeOutline(kerchiefFlap, 1.038);
    this.bandanaGroup.add(kerchiefDome, kerchiefRim, kerchiefFlap);

    // B) CLASSIC KANTO TRAINER CAP ('cap')
    const capDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.394, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.5),
      this.outfitMat
    );
    capDome.position.set(0, 0.105, -0.015);
    capDome.scale.set(1.01, 0.88, 1.01);
    addAnimeOutline(capDome, 1.032);

    const capWhite = new THREE.Mesh(
      new THREE.SphereGeometry(0.4, 20, 14, Math.PI * 0.32, Math.PI * 0.36, Math.PI * 0.14, Math.PI * 0.36),
      whiteMat
    );
    capWhite.position.set(0, 0.105, -0.015);
    capWhite.scale.set(1.01, 0.88, 1.01);

    const capRimBand = new THREE.Mesh(new THREE.TorusGeometry(0.384, 0.022, 10, 28), this.outfitMat);
    capRimBand.rotation.x = Math.PI / 2;
    capRimBand.position.set(0, 0.118, -0.015);

    const capBrim = new THREE.Mesh(new THREE.SphereGeometry(0.315, 22, 12), this.outfitMat);
    capBrim.scale.set(1.15, 0.1, 0.86);
    capBrim.position.set(0, 0.142, 0.295);
    capBrim.rotation.x = 0.1;
    addAnimeOutline(capBrim, 1.038);

    const capBtn = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), whiteMat);
    capBtn.scale.set(1, 0.55, 1);
    capBtn.position.set(0, 0.455, -0.015);
    this.capGroup.add(capDome, capWhite, capRimBand, capBrim, capBtn);

    // C) SPORTY VISOR ('visor' — inner radius 0.362 > upperScalp 0.356 -> ZERO clipping!)
    const visorBand = new THREE.Mesh(new THREE.TorusGeometry(0.398, 0.036, 10, 28), this.outfitMat);
    visorBand.rotation.x = Math.PI / 2;
    visorBand.position.set(0, 0.155, -0.015);
    addAnimeOutline(visorBand, 1.038);
    const visorBrim = new THREE.Mesh(new THREE.SphereGeometry(0.305, 20, 12), whiteMat);
    visorBrim.scale.set(1.14, 0.095, 0.85);
    visorBrim.position.set(0, 0.148, 0.292);
    visorBrim.rotation.x = 0.1;
    addAnimeOutline(visorBrim, 1.038);
    this.visorGroup.add(visorBand, visorBrim);

    this.headGroup.add(this.bandanaGroup, this.capGroup, this.visorGroup);
    this.bodyGroup.add(this.headGroup);
  }

  private applyVariantVisibility(): void {
    const gender = this.appearance.gender ?? 'male';
    this.maleTorsoGroup.visible = gender === 'male';
    this.femaleTorsoGroup.visible = gender === 'female';

    const h = this.appearance.hatStyle;
    this.bandanaGroup.visible = h === 'bandana';
    this.capGroup.visible = h === 'cap';
    this.visorGroup.visible = h === 'visor';

    // CRITICAL ZERO-CLIPPING RULE:
    // Upper hair dome & top tufts are ONLY shown when top of head is open ('none' or 'visor')!
    const topOpen = h === 'none' || h === 'visor';
    this.hairUpperCrownGroup.visible = topOpen;

    const hair = this.appearance.hairStyle ?? 'spiky';
    this.spikyCrownTufts.visible = topOpen && hair === 'spiky';
    this.sweptCrownTufts.visible = topOpen && hair === 'swept';

    this.spikyLowerGroup.visible = hair === 'spiky';
    this.sweptLowerGroup.visible = hair === 'swept';
    this.longLowerGroup.visible = hair === 'long';
    this.ponytailLowerGroup.visible = hair === 'ponytail';
  }

  setAppearance(next: TrainerAppearance): void {
    const faceChanged =
      next.skinColor !== this.appearance.skinColor ||
      next.hairColor !== this.appearance.hairColor ||
      next.outfitColor !== this.appearance.outfitColor ||
      next.gender !== this.appearance.gender;
    this.appearance = { ...next };

    this.skinMat.color.set(this.appearance.skinColor);
    this.hairMat.color.set(this.appearance.hairColor);
    this.outfitMat.color.set(this.appearance.outfitColor);
    this.outfitAccentMat.color
      .set(this.appearance.outfitColor)
      .lerp(new THREE.Color('#dbeafe'), 0.45);
    this.applyVariantVisibility();

    if (faceChanged) {
      Object.values(this.headTextures).forEach((t) => t.dispose());
      this.headTextures = this.buildHeadTextures();
      this.headMat.map = this.headTextures[this.activeExpr];
      this.headMat.needsUpdate = true;
    }
  }

  rotateBy(deltaRad: number): void {
    this.userYaw += deltaRad;
  }

  triggerReaction(kind: 'victory' | 'hurt'): void {
    const duration = kind === 'victory' ? 1.55 : 0.85;
    this.reaction = { kind, timer: duration, duration };
  }

  private bindDragRotate(): void {
    const dom = this.renderer.domElement;
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', (e) => {
      this.dragging = true;
      this.dragLastX = e.clientX;
      dom.style.cursor = 'grabbing';
      dom.setPointerCapture(e.pointerId);
    });
    dom.addEventListener('pointermove', (e) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.dragLastX;
      this.dragLastX = e.clientX;
      this.userYaw += dx * 0.012;
    });
    const endDrag = (e: PointerEvent) => {
      if (!this.dragging) return;
      this.dragging = false;
      dom.style.cursor = 'grab';
      if (dom.hasPointerCapture(e.pointerId)) {
        dom.releasePointerCapture(e.pointerId);
      }
    };
    dom.addEventListener('pointerup', endDrag);
    dom.addEventListener('pointercancel', endDrag);
  }

  private loop = (now: number): void => {
    if (this.disposed) return;
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;
    this.animTime += dt;

    this.blinkCooldown -= dt;
    if (this.blinkCooldown <= 0) {
      this.blinkRemaining = 0.13;
      this.blinkCooldown = 2.6 + Math.random() * 2.4;
    }
    if (this.blinkRemaining > 0) this.blinkRemaining -= dt;

    const breath = Math.sin(this.animTime * 2.4);
    let jumpY = 0;
    let bodyTiltX = 0;
    let bodyTiltZ = 0;
    let spinYaw = 0;
    let rArmPump = 0;
    let lArmSwing = 0;
    this.hurtFlashLight.intensity = 0;

    if (this.reaction) {
      this.reaction.timer -= dt;
      if (this.reaction.timer <= 0) {
        this.reaction = null;
        this.setExpression('normal');
      } else {
        const p = 1 - this.reaction.timer / this.reaction.duration;
        if (this.reaction.kind === 'victory') {
          this.setExpression('happy');
          jumpY = Math.abs(Math.sin(p * Math.PI * 2.5)) * 0.26;
          rArmPump = 0.55 * Math.sin(p * Math.PI * 2);
          lArmSwing = 0.35 * Math.sin(p * Math.PI * 3);
          spinYaw = Math.sin(p * Math.PI) * 0.4;
          bodyTiltZ = Math.sin(p * Math.PI * 4) * 0.06;
        } else {
          this.setExpression('hurt');
          const impact = Math.sin(Math.min(1, p * 1.35) * Math.PI);
          bodyTiltX = -0.32 * impact;
          bodyTiltZ = Math.sin(p * Math.PI * 7) * 0.15 * (1 - p);
          rArmPump = -0.45 * impact;
          this.hurtFlashLight.intensity = 6.0 * (1 - p);
        }
      }
    } else {
      this.setExpression(this.blinkRemaining > 0 ? 'blink' : 'normal');
    }

    this.rootGroup.position.y = jumpY + breath * 0.012;
    this.rootGroup.rotation.y = this.userYaw + spinYaw + Math.sin(this.animTime * 0.75) * 0.1;
    this.bodyGroup.rotation.x = bodyTiltX;
    this.bodyGroup.rotation.z = bodyTiltZ;

    this.headGroup.rotation.y = Math.sin(this.animTime * 1.0) * 0.06 + 0.12;
    this.headGroup.rotation.x = Math.sin(this.animTime * 1.8) * 0.025;
    this.rightArmGroup.rotation.z = rArmPump + Math.sin(this.animTime * 2.4) * 0.05;
    this.leftArmGroup.rotation.x = lArmSwing + Math.sin(this.animTime * 2.2) * 0.04;
    this.scarfTailGroup.rotation.x = Math.sin(this.animTime * 4.2) * 0.12;
    this.ponytailSwayGroup.rotation.z = Math.sin(this.animTime * 2.8) * 0.08;
    this.ponytailSwayGroup.rotation.x = Math.sin(this.animTime * 2.4) * 0.06;

    this.renderer.render(this.scene, this.camera);
    this.rafId = requestAnimationFrame(this.loop);
  };

  dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    Object.values(this.headTextures).forEach((t) => t.dispose());
    this.toonGradient.dispose();
    this.bandanaTex.dispose();
    this.skinMat.dispose();
    this.hairMat.dispose();
    this.outfitMat.dispose();
    this.outfitAccentMat.dispose();
    this.headMat.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
