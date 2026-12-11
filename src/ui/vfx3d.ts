import * as THREE from 'three';
import { CombatVfxEvent } from '../data/types';

interface ActiveVfxItem {
  obj: THREE.Object3D;
  age: number;
  duration: number;
  update: (t: number, dt: number) => void;
  dispose: () => void;
}

interface FlashLight {
  light: THREE.PointLight;
  age: number;
  duration: number;
  peakIntensity: number;
}

/**
 * Rich 3D Elemental VFX & Game-Feel Manager for PokéTactics: Kanto.
 * Renders jagged lightning bolts, beams, fire bursts, hydro splashes, ice shards,
 * X-slashes, falling meteors, healing sparkles, shield domes, dynamic arena lights,
 * and damped camera shake.
 */
export class Vfx3DManager {
  private group = new THREE.Group();
  private items: ActiveVfxItem[] = [];
  private lights: FlashLight[] = [];

  // Camera shake state
  private shakeIntensity = 0;
  readonly shakeOffset = new THREE.Vector3();

  // Shared reusable geometries (disposed only if manager destroyed)
  private sphereGeo = new THREE.SphereGeometry(1, 10, 10);
  private octaGeo = new THREE.OctahedronGeometry(1, 0);
  private coneGeo = new THREE.ConeGeometry(0.45, 1.4, 5);
  private torusGeo = new THREE.TorusGeometry(1, 0.08, 8, 28);
  private ringGeo = new THREE.RingGeometry(0.68, 1.0, 28);
  private cylGeo = new THREE.CylinderGeometry(1, 1, 1, 10, 1, true);
  private domeGeo = new THREE.SphereGeometry(1, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.65);

  constructor(scene: THREE.Scene) {
    scene.add(this.group);
  }

  triggerShake(amount: number): void {
    this.shakeIntensity = Math.min(0.42, Math.max(this.shakeIntensity, amount));
  }

  private spawnLightFlash(
    pos: THREE.Vector3,
    colorHex: string | number,
    intensity = 5,
    duration = 0.35
  ): void {
    // Cap concurrent dynamic lights to keep WebGL blazing fast
    if (this.lights.length >= 4) {
      const oldest = this.lights.shift()!;
      this.group.remove(oldest.light);
    }
    const light = new THREE.PointLight(colorHex, intensity, 9);
    light.position.set(pos.x, Math.max(1.2, pos.y + 1.0), pos.z);
    this.group.add(light);
    this.lights.push({ light, age: 0, duration, peakIntensity: intensity });
  }

  private addItem(item: ActiveVfxItem): void {
    this.group.add(item.obj);
    this.items.push(item);
  }

  private spawnParticles(
    origin: THREE.Vector3,
    count: number,
    color: string | number,
    opts: {
      speed?: number;
      upBias?: number;
      gravity?: number;
      size?: number;
      duration?: number;
      octa?: boolean;
    } = {}
  ): void {
    const speed = opts.speed ?? 3.5;
    const upBias = opts.upBias ?? 2.4;
    const gravity = opts.gravity ?? 7.5;
    const size = opts.size ?? 0.14;
    const duration = opts.duration ?? 0.55;

    const holder = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const parts: { mesh: THREE.Mesh; vel: THREE.Vector3; spin: THREE.Vector3 }[] = [];
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(opts.octa ? this.octaGeo : this.sphereGeo, mat);
      const scale = size * (0.65 + Math.random() * 0.75);
      mesh.scale.setScalar(scale);
      mesh.position.copy(origin);
      holder.add(mesh);

      const angle = Math.random() * Math.PI * 2;
      const spd = speed * (0.4 + Math.random() * 0.85);
      parts.push({
        mesh,
        vel: new THREE.Vector3(
          Math.cos(angle) * spd,
          upBias * (0.5 + Math.random() * 0.9),
          Math.sin(angle) * spd
        ),
        spin: new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6),
      });
    }

    this.addItem({
      obj: holder,
      age: 0,
      duration,
      update: (t, dt) => {
        mat.opacity = Math.max(0, 1 - t * t);
        for (const p of parts) {
          p.vel.y -= gravity * dt;
          p.mesh.position.addScaledVector(p.vel, dt);
          if (p.mesh.position.y < 0.25) {
            p.mesh.position.y = 0.25;
            p.vel.y *= -0.35;
          }
          p.mesh.rotation.x += p.spin.x * dt;
          p.mesh.rotation.y += p.spin.y * dt;
          const shrink = Math.max(0.1, 1 - t * 0.75);
          p.mesh.scale.setScalar(size * shrink);
        }
      },
      dispose: () => {
        mat.dispose();
      },
    });
  }

  private spawnShockwave(
    center: THREE.Vector3,
    color: string | number,
    maxRadius: number,
    duration = 0.48,
    y = 0.34
  ): void {
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(this.ringGeo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(center.x, y, center.z);
    mesh.scale.setScalar(0.2);

    this.addItem({
      obj: mesh,
      age: 0,
      duration,
      update: (t) => {
        const ease = 1 - Math.pow(1 - t, 3);
        const s = 0.25 + ease * maxRadius;
        mesh.scale.set(s, s, 1);
        mat.opacity = Math.max(0, (1 - t) * 0.92);
      },
      dispose: () => {
        mat.dispose();
      },
    });
  }

  private spawnLightningBolt(
    start: THREE.Vector3,
    end: THREE.Vector3,
    color: string | number,
    duration = 0.36
  ): void {
    const group = new THREE.Group();
    const disposables: { dispose: () => void }[] = [];

    const makeBoltLine = (
      a: THREE.Vector3,
      b: THREE.Vector3,
      segments: number,
      jitter: number,
      col: string | number
    ) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= segments; i++) {
        const frac = i / segments;
        const p = new THREE.Vector3().lerpVectors(a, b, frac);
        if (i > 0 && i < segments) {
          p.x += (Math.random() - 0.5) * jitter;
          p.y += (Math.random() - 0.5) * jitter * 0.7;
          p.z += (Math.random() - 0.5) * jitter;
        }
        pts.push(p);
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: col,
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending,
      });
      disposables.push(geo, mat);
      return { line: new THREE.Line(geo, mat), mat };
    };

    const mainBolt = makeBoltLine(start, end, 9, 0.55, color);
    const coreBolt = makeBoltLine(start, end, 9, 0.32, 0xffffff);
    group.add(mainBolt.line, coreBolt.line);

    // Add glowing tube-like core flashes at midpoint
    const mid = new THREE.Vector3().lerpVectors(start, end, 0.5);
    const branchEnd = mid.clone().add(new THREE.Vector3((Math.random() - 0.5) * 1.4, -0.5, (Math.random() - 0.5) * 1.4));
    const branch = makeBoltLine(mid, branchEnd, 4, 0.3, color);
    group.add(branch.line);

    this.addItem({
      obj: group,
      age: 0,
      duration,
      update: (t) => {
        const flicker = Math.random() > 0.25 ? 1 : 0.4;
        const op = Math.max(0, (1 - t) * flicker);
        mainBolt.mat.opacity = op;
        coreBolt.mat.opacity = op;
        branch.mat.opacity = op * 0.8;
      },
      dispose: () => {
        for (const d of disposables) d.dispose();
      },
    });
  }

  private spawnBeam(
    start: THREE.Vector3,
    end: THREE.Vector3,
    color: string | number,
    radius = 0.22,
    duration = 0.5
  ): void {
    const dir = new THREE.Vector3().subVectors(end, start);
    const len = Math.max(0.2, dir.length());
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);

    const group = new THREE.Group();
    group.position.copy(mid);
    group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());

    const outerMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const outer = new THREE.Mesh(this.cylGeo, outerMat);
    outer.scale.set(radius, len, radius);
    const inner = new THREE.Mesh(this.cylGeo, innerMat);
    inner.scale.set(radius * 0.45, len, radius * 0.45);
    group.add(outer, inner);

    this.addItem({
      obj: group,
      age: 0,
      duration,
      update: (t) => {
        const pulse = Math.sin(t * Math.PI);
        const w = radius * (0.5 + pulse * 0.9);
        outer.scale.set(w, len, w);
        inner.scale.set(w * 0.45, len, w * 0.45);
        outerMat.opacity = Math.max(0, (1 - t) * 0.85);
        innerMat.opacity = Math.max(0, 1 - t);
      },
      dispose: () => {
        outerMat.dispose();
        innerMat.dispose();
      },
    });
  }

  private spawnSlashX(
    target: THREE.Vector3,
    color: string | number,
    doubleCross: boolean,
    duration = 0.34
  ): void {
    const group = new THREE.Group();
    group.position.set(target.x, 1.05, target.z);

    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const bladeGeo = new THREE.PlaneGeometry(1.75, 0.22);
    const b1 = new THREE.Mesh(bladeGeo, mat);
    b1.rotation.z = Math.PI / 4;
    b1.rotation.x = -0.3;
    group.add(b1);

    let b2: THREE.Mesh | null = null;
    if (doubleCross) {
      b2 = new THREE.Mesh(bladeGeo, mat);
      b2.rotation.z = -Math.PI / 4;
      b2.rotation.x = -0.3;
      group.add(b2);
    }

    this.addItem({
      obj: group,
      age: 0,
      duration,
      update: (t) => {
        const scale = 0.45 + Math.sin(Math.min(1, t * 1.4) * (Math.PI / 2)) * 0.95;
        b1.scale.set(scale, 1.15 - t * 0.7, 1);
        if (b2) b2.scale.set(scale, 1.15 - t * 0.7, 1);
        mat.opacity = Math.max(0, 1 - t * t);
      },
      dispose: () => {
        bladeGeo.dispose();
        mat.dispose();
      },
    });
  }

  private spawnOrbProjectile(
    from: THREE.Vector3,
    to: THREE.Vector3,
    color: string | number,
    size = 0.16,
    duration = 0.24
  ): void {
    const group = new THREE.Group();
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const haloMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const core = new THREE.Mesh(this.sphereGeo, coreMat);
    core.scale.setScalar(size * 0.65);
    const halo = new THREE.Mesh(this.sphereGeo, haloMat);
    halo.scale.setScalar(size * 1.45);
    group.add(core, halo);

    let impacted = false;
    this.addItem({
      obj: group,
      age: 0,
      duration,
      update: (t) => {
        const cur = new THREE.Vector3().lerpVectors(from, to, t);
        cur.y = 0.95 + Math.sin(t * Math.PI) * 0.45;
        group.position.copy(cur);
        if (t > 0.92 && !impacted) {
          impacted = true;
          this.spawnParticles(
            new THREE.Vector3(to.x, 0.9, to.z),
            6,
            color,
            { speed: 2.2, upBias: 1.5, size: 0.09, duration: 0.28 }
          );
        }
      },
      dispose: () => {
        coreMat.dispose();
        haloMat.dispose();
      },
    });
  }

  consumeEvents(
    queue: CombatVfxEvent[],
    gridFloatToWorld: (row: number, col: number) => THREE.Vector3
  ): void {
    while (queue.length > 0) {
      const ev = queue.shift()!;
      const from = gridFloatToWorld(ev.fromY, ev.fromX);
      const to = gridFloatToWorld(ev.toY, ev.toX);
      const fromAir = new THREE.Vector3(from.x, 1.0, from.z);
      const toAir = new THREE.Vector3(to.x, 1.0, to.z);
      const rad = (ev.radius ?? 1.2) * 1.15;
      const intensity = ev.intensity ?? 1;

      switch (ev.style) {
        case 'melee_slash':
          this.spawnSlashX(to, ev.color, false, 0.24);
          this.spawnParticles(toAir, 6, ev.color, { speed: 2.6, upBias: 1.8, size: 0.09, duration: 0.28 });
          break;

        case 'impact_punch':
          this.spawnShockwave(to, '#fef08a', 0.82, 0.26, 0.85);
          this.spawnParticles(toAir, 8, ev.color, { speed: 3.4, upBias: 2.0, size: 0.1, duration: 0.26, octa: true });
          break;

        case 'ranged_orb':
          this.spawnOrbProjectile(from, to, ev.color, 0.16, 0.22);
          break;

        case 'poison_dart':
          this.spawnPoisonDart(fromAir, toAir, ev.color, intensity >= 1.2 ? 0.24 : 0.18);
          break;

        case 'electric_orb':
          this.spawnElectricOrb(fromAir, toAir, '#facc15', 0.23);
          break;

        case 'electric_laser': {
          const laserRad = intensity >= 1.2 ? 0.26 : 0.13;
          this.spawnBeam(fromAir, toAir, '#fde047', laserRad, intensity >= 1.2 ? 0.44 : 0.24);
          this.spawnLightningBolt(fromAir, toAir, '#67e8f9', 0.28);
          this.spawnParticles(toAir, intensity >= 1.2 ? 12 : 6, '#fef08a', { speed: 4.0, upBias: 2.4, size: 0.1, duration: 0.32, octa: true });
          if (intensity >= 1.2) {
            this.spawnShockwave(to, '#facc15', rad * 0.95, 0.4);
            this.spawnLightFlash(to, '#fde047', 6.5, 0.36);
            this.triggerShake(0.14);
          }
          break;
        }

        case 'sky_thunder': {
          const skyTop = new THREE.Vector3(to.x, 9.2, to.z);
          this.spawnBeam(skyTop, to, '#fde047', 0.42, 0.56);
          this.spawnLightningBolt(skyTop, toAir, '#ffffff', 0.46);
          this.spawnLightningBolt(new THREE.Vector3(to.x + 0.6, 8.8, to.z - 0.5), toAir, '#facc15', 0.42);
          this.spawnShockwave(to, '#facc15', rad * 1.35, 0.55);
          this.spawnShockwave(to, '#67e8f9', rad * 0.85, 0.42, 0.45);
          this.spawnParticles(toAir, 18, '#fef08a', { speed: 5.2, upBias: 4.0, size: 0.13, duration: 0.5, octa: true });
          this.spawnLightFlash(to, '#facc15', 9, 0.48);
          this.triggerShake(0.24);
          break;
        }

        case 'static_pulse': {
          this.spawnStaticPulse(from, '#facc15', intensity >= 1.2 ? rad * 1.1 : 0.85);
          this.spawnParticles(toAir, intensity >= 1.2 ? 12 : 6, '#fde047', { speed: 3.4, upBias: 2.4, size: 0.1, duration: 0.36, octa: true });
          if (intensity >= 1.2) {
            this.spawnLightFlash(from, '#facc15', 5.5, 0.34);
          }
          break;
        }

        case 'fire_orb':
          this.spawnOrbProjectile(from, to, '#f97316', 0.19, 0.22);
          this.spawnParticles(fromAir, 4, '#fde047', { speed: 1.4, upBias: 2.2, gravity: 1.5, size: 0.08, duration: 0.25 });
          break;

        case 'flamethrower': {
          this.spawnFlamethrower(fromAir, toAir, rad);
          this.spawnShockwave(to, '#f97316', rad * 1.15, 0.52);
          this.spawnParticles(toAir, 18, '#fb923c', { speed: 3.6, upBias: 4.0, gravity: 3.0, size: 0.16, duration: 0.6 });
          this.spawnLightFlash(to, '#f97316', 7, 0.48);
          this.triggerShake(0.12);
          break;
        }

        case 'bubble_stream': {
          const isSkill = intensity >= 1.2;
          this.spawnBubbleStream(fromAir, toAir, isSkill ? 12 : 6, isSkill ? 0.42 : 0.28);
          if (isSkill) {
            this.spawnShockwave(to, '#38bdf8', rad * 1.0, 0.46);
            this.spawnLightFlash(to, '#38bdf8', 5, 0.36);
          }
          break;
        }

        case 'leaf_blade':
          this.spawnLeafBlade(fromAir, toAir, '#4ade80', 0.24);
          break;

        case 'pollen_bloom':
          this.spawnParticles(new THREE.Vector3(from.x, 0.6, from.z), 16, '#bef264', { speed: 2.8, upBias: 3.8, gravity: -0.6, size: 0.13, duration: 0.72, octa: true });
          this.spawnShockwave(from, '#4ade80', rad * 1.1, 0.56);
          this.spawnOrbProjectile(from, to, '#a3e635', 0.18, 0.24);
          this.spawnLightFlash(from, '#4ade80', 5, 0.42);
          break;

        case 'psychic_orb':
          this.spawnPsychicOrb(fromAir, toAir, ev.color, 0.25);
          break;

        case 'shadow_orb':
          this.spawnShadowOrb(fromAir, toAir, 0.26);
          break;

        case 'lightning': {
          this.spawnLightningBolt(fromAir, toAir, ev.color, 0.36);
          if (intensity >= 1.3) {
            const sky = new THREE.Vector3(to.x, 7.2, to.z);
            this.spawnLightningBolt(sky, toAir, '#fef08a', 0.42);
            this.triggerShake(0.14 * intensity);
          }
          this.spawnShockwave(to, ev.color, rad * 0.9, 0.38);
          this.spawnParticles(toAir, 12, '#fef08a', { speed: 4.5, upBias: 3.0, size: 0.1, duration: 0.4, octa: true });
          this.spawnLightFlash(to, '#facc15', 6 * intensity, 0.32);
          break;
        }

        case 'fire_burst': {
          this.spawnOrbProjectile(from, to, '#f97316', 0.26, 0.2);
          this.spawnShockwave(to, '#f97316', rad * 1.2, 0.52);
          this.spawnShockwave(to, '#fde047', rad * 0.75, 0.4, 0.42);
          this.spawnParticles(toAir, 18, '#fb923c', { speed: 3.8, upBias: 4.2, gravity: 3.5, size: 0.16, duration: 0.6 });
          this.spawnLightFlash(to, '#f97316', 7 * intensity, 0.45);
          this.triggerShake(0.12 * intensity);
          break;
        }

        case 'water_splash': {
          this.spawnBeam(fromAir, toAir, '#38bdf8', 0.22, 0.42);
          this.spawnShockwave(to, '#38bdf8', rad * 1.15, 0.5);
          this.spawnShockwave(to, '#bae6fd', rad * 0.7, 0.38, 0.4);
          this.spawnParticles(toAir, 16, '#7dd3fc', { speed: 3.8, upBias: 4.0, gravity: 9.5, size: 0.14, duration: 0.55 });
          this.spawnLightFlash(to, '#38bdf8', 5.5, 0.38);
          break;
        }

        case 'ice_shard': {
          this.spawnIceShard(fromAir, toAir, 0.22);
          break;
        }

        case 'icicle_barrage': {
          // Fan of 4 crystalline icicle spears + icy shockwave (Shellder -> Cloyster!)
          for (let i = 0; i < 4; i++) {
            const offset = new THREE.Vector3(
              (i - 1.5) * 0.36,
              (i % 2) * 0.24,
              ((i % 2) - 0.5) * 0.28
            );
            this.spawnIceShard(fromAir.clone().add(offset.clone().multiplyScalar(0.45)), toAir.clone().add(offset), 0.24 + i * 0.045);
          }
          this.spawnShockwave(to, '#06b6d4', rad * 1.15, 0.52);
          this.spawnParticles(toAir, 14, '#bae6fd', { speed: 4.0, upBias: 2.8, gravity: 6.5, size: 0.14, duration: 0.55, octa: true });
          this.spawnLightFlash(to, '#67e8f9', 5.5, 0.38);
          this.triggerShake(0.11);
          break;
        }

        case 'frost_barrier': {
          // Signature Gelo Synergy activation: crystalline ice dome + orbiting frost gems!
          this.spawnShieldDome(from, '#67e8f9');
          this.spawnShockwave(from, '#a5f3fc', 1.15, 0.62);
          this.spawnParticles(new THREE.Vector3(from.x, 0.9, from.z), 10, '#e0f2fe', {
            speed: 2.2,
            upBias: 2.4,
            gravity: 1.5,
            size: 0.12,
            duration: 0.65,
            octa: true,
          });
          break;
        }

        case 'bug_swarm': {
          // Signature Inseto basic / skill / synergy swarm of lime-gold bioluminescent darts!
          const isSelfAura = from.distanceTo(to) < 0.25;
          if (isSelfAura) {
            this.spawnShockwave(from, '#84cc16', 1.1, 0.58);
            this.spawnParticles(new THREE.Vector3(from.x, 0.75, from.z), 12, '#bef264', {
              speed: 2.6,
              upBias: 3.1,
              gravity: -0.4,
              size: 0.1,
              duration: 0.62,
              octa: true,
            });
          } else {
            this.spawnBugSwarmVolley(fromAir, toAir, ev.color || '#84cc16', intensity >= 1.2 ? 5 : 3);
            if (intensity >= 1.2) {
              this.spawnShockwave(to, '#a3e635', rad * 1.1, 0.48);
              this.spawnLightFlash(to, '#84cc16', 5, 0.35);
            }
          }
          break;
        }

        case 'earth_spike': {
          // Signature Terra Synergy & Rhyhorn/Rhydon seismic drill spikes!
          const isSelfAura = from.distanceTo(to) < 0.25;
          this.spawnRockSpikes(to, isSelfAura ? 0.75 : rad * 1.05);
          this.spawnShockwave(to, '#ca8a04', isSelfAura ? 1.1 : rad * 1.25, 0.54);
          this.spawnParticles(toAir, isSelfAura ? 10 : 16, '#fde047', {
            speed: 3.5,
            upBias: 4.4,
            gravity: 10.5,
            size: 0.15,
            duration: 0.55,
            octa: true,
          });
          if (!isSelfAura) {
            this.spawnLightFlash(to, '#f59e0b', 5.5, 0.36);
            this.triggerShake(0.18 * intensity);
          }
          break;
        }

        case 'phoenix_blessing': {
          // Signature Moltres Rebirth Flame: warm rising golden-crimson ember waves & ally aura!
          this.spawnShockwave(from, '#fb7185', rad * 1.35, 0.68);
          this.spawnShockwave(from, '#fde047', rad * 0.95, 0.56, 0.55);
          this.spawnParticles(new THREE.Vector3(from.x, 0.6, from.z), 22, '#fda4af', {
            speed: 3.4,
            upBias: 5.2,
            gravity: -1.4,
            size: 0.15,
            duration: 0.82,
            octa: true,
          });
          this.spawnParticles(new THREE.Vector3(from.x, 0.8, from.z), 14, '#fef08a', {
            speed: 2.6,
            upBias: 4.6,
            gravity: -1.0,
            size: 0.12,
            duration: 0.76,
            octa: true,
          });
          this.spawnOrbProjectile(from, to, '#fb7185', 0.25, 0.24);
          this.spawnLightFlash(from, '#fb7185', 7.5, 0.55);
          this.triggerShake(0.14);
          break;
        }

        case 'ice_storm': {
          this.spawnShockwave(to, '#67e8f9', rad * 1.35, 0.65);
          this.spawnParticles(
            new THREE.Vector3(to.x, 2.4, to.z),
            20,
            '#a5f3fc',
            { speed: 4.4, upBias: 1.5, gravity: 5.5, size: 0.18, duration: 0.75, octa: true }
          );
          this.spawnLightFlash(to, '#67e8f9', 6.5, 0.5);
          this.triggerShake(0.15);
          break;
        }

        case 'solar_beam': {
          this.spawnBeam(fromAir, toAir, '#4ade80', 0.3, 0.55);
          this.spawnShockwave(to, '#86efac', rad * 1.1, 0.52);
          this.spawnParticles(toAir, 14, '#bbf7d0', { speed: 3.2, upBias: 3.4, gravity: 3.0, size: 0.14, duration: 0.55 });
          this.spawnLightFlash(to, '#4ade80', 6.5, 0.45);
          this.triggerShake(0.1);
          break;
        }

        case 'vine_snare': {
          this.spawnVineSnare(to, rad, intensity);
          this.spawnShockwave(to, '#22c55e', rad * 1.25, 0.62);
          this.spawnShockwave(to, '#86efac', rad * 0.85, 0.48, 0.42);
          this.spawnParticles(toAir, 18, '#4ade80', { speed: 3.4, upBias: 4.2, gravity: 4.5, size: 0.15, duration: 0.7, octa: true });
          this.spawnLightFlash(to, '#22c55e', 6.5 * Math.min(1.5, intensity), 0.55);
          this.triggerShake(0.13);
          break;
        }

        case 'psychic_wave': {
          this.spawnBeam(fromAir, toAir, '#ec4899', 0.2, 0.38);
          this.spawnShockwave(to, '#ec4899', rad * 1.2, 0.52);
          this.spawnShockwave(to, '#c084fc', rad * 0.85, 0.44, 0.65);
          this.spawnParticles(toAir, 14, '#f472b6', { speed: 2.8, upBias: 3.6, gravity: 1.5, size: 0.15, duration: 0.6, octa: true });
          this.spawnLightFlash(to, '#ec4899', 6 * intensity, 0.45);
          if (intensity >= 1.5) this.triggerShake(0.16);
          break;
        }

        case 'shadow_blast': {
          this.spawnOrbProjectile(from, to, '#7e22ce', 0.3, 0.22);
          this.spawnShockwave(to, '#a855f7', rad * 1.2, 0.55);
          this.spawnParticles(toAir, 16, '#c084fc', { speed: 3.4, upBias: 3.2, gravity: 2.0, size: 0.16, duration: 0.58 });
          this.spawnLightFlash(to, '#9333ea', 6, 0.45);
          this.triggerShake(0.11);
          break;
        }

        case 'rock_quake': {
          this.spawnRockSpikes(to, rad);
          this.spawnShockwave(to, '#d97706', rad * 1.25, 0.55);
          this.spawnParticles(toAir, 14, '#fbbf24', { speed: 3.8, upBias: 4.5, gravity: 11, size: 0.16, duration: 0.55, octa: true });
          this.spawnLightFlash(to, '#f59e0b', 5.5, 0.38);
          this.triggerShake(0.22 * intensity);
          break;
        }

        case 'cross_slash': {
          this.spawnSlashX(to, ev.color, true, 0.38);
          this.spawnParticles(toAir, 12, ev.color, { speed: 4.2, upBias: 2.4, size: 0.12, duration: 0.38, octa: true });
          this.spawnLightFlash(to, ev.color, 5, 0.28);
          this.triggerShake(0.12);
          break;
        }

        case 'meteor': {
          this.spawnMeteor(to, ev.color, rad);
          break;
        }

        case 'poison_burst': {
          this.spawnOrbProjectile(from, to, '#a855f7', 0.22, 0.22);
          this.spawnShockwave(to, '#9333ea', rad * 0.95, 0.48);
          this.spawnParticles(toAir, 12, '#c084fc', { speed: 2.5, upBias: 3.6, gravity: 2.5, size: 0.15, duration: 0.55 });
          this.spawnLightFlash(to, '#a855f7', 4.5, 0.35);
          break;
        }

        case 'poison_tick': {
          this.spawnParticles(
            new THREE.Vector3(to.x, 0.72, to.z),
            6,
            '#c084fc',
            { speed: 1.25, upBias: 2.8, gravity: -0.9, size: 0.11, duration: 0.5 }
          );
          this.spawnShockwave(to, '#a855f7', 0.52, 0.34, 0.36);
          break;
        }

        case 'walk_dust': {
          this.spawnParticles(
            new THREE.Vector3(from.x, 0.32, from.z),
            3,
            '#cbd5e1',
            { speed: 1.1, upBias: 0.95, gravity: 2.4, size: 0.065, duration: 0.26 }
          );
          break;
        }

        case 'heal_sparkle': {
          this.spawnParticles(
            new THREE.Vector3(to.x, 0.45, to.z),
            9,
            '#4ade80',
            { speed: 1.4, upBias: 3.4, gravity: -0.8, size: 0.11, duration: 0.65, octa: true }
          );
          this.spawnShockwave(to, '#4ade80', 0.95, 0.42);
          break;
        }

        case 'shield_dome': {
          this.spawnShieldDome(to, ev.color);
          break;
        }

        case 'crit_spark': {
          this.spawnSlashX(to, '#fde047', true, 0.25);
          this.spawnParticles(toAir, 10, '#facc15', { speed: 4.8, upBias: 3.0, size: 0.12, duration: 0.32, octa: true });
          this.triggerShake(0.09);
          break;
        }
      }
    }
  }

  private spawnBubbleStream(
    start: THREE.Vector3,
    end: THREE.Vector3,
    count: number,
    duration: number
  ): void {
    const holder = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x0284c7,
      emissiveIntensity: 0.65,
      roughness: 0.15,
      metalness: 0.1,
      transparent: true,
      opacity: 0.78,
    });

    const bubbles: {
      mesh: THREE.Mesh;
      delay: number;
      wobble: number;
      sideOffset: number;
      baseScale: number;
    }[] = [];

    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(this.sphereGeo, mat);
      const baseScale = 0.1 + Math.random() * 0.12;
      mesh.scale.setScalar(baseScale);
      holder.add(mesh);
      bubbles.push({
        mesh,
        delay: (i / count) * 0.38,
        wobble: Math.random() * Math.PI * 2,
        sideOffset: (Math.random() - 0.5) * 0.55,
        baseScale,
      });
    }

    let popped = false;
    this.addItem({
      obj: holder,
      age: 0,
      duration,
      update: (t) => {
        for (const b of bubbles) {
          const lt = Math.max(0, Math.min(1, (t - b.delay) / (1 - b.delay)));
          const p = new THREE.Vector3().lerpVectors(start, end, lt);
          p.y += Math.sin(lt * Math.PI) * 0.55 + Math.sin(lt * 10 + b.wobble) * 0.12;
          p.x += Math.cos(lt * 7 + b.wobble) * b.sideOffset * (1 - lt * 0.5);
          b.mesh.position.copy(p);
          const popScale = lt > 0.88 ? b.baseScale * (1.45 - (lt - 0.88) * 6) : b.baseScale;
          b.mesh.scale.setScalar(Math.max(0.01, popScale));
        }
        mat.opacity = Math.max(0, 0.82 * (1 - Math.max(0, (t - 0.75) * 4)));
        if (t > 0.85 && !popped) {
          popped = true;
          this.spawnParticles(end, 8, '#bae6fd', { speed: 2.6, upBias: 2.2, gravity: 7.5, size: 0.08, duration: 0.28 });
        }
      },
      dispose: () => {
        mat.dispose();
      },
    });
  }

  private spawnElectricOrb(
    start: THREE.Vector3,
    end: THREE.Vector3,
    color: string,
    duration: number
  ): void {
    const group = new THREE.Group();
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const ringMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const core = new THREE.Mesh(this.sphereGeo, coreMat);
    core.scale.setScalar(0.14);
    const r1 = new THREE.Mesh(this.torusGeo, ringMat);
    r1.scale.setScalar(0.24);
    const r2 = new THREE.Mesh(this.torusGeo, ringMat);
    r2.scale.setScalar(0.24);
    r2.rotation.x = Math.PI / 2;
    group.add(core, r1, r2);

    let hit = false;
    this.addItem({
      obj: group,
      age: 0,
      duration,
      update: (t, dt) => {
        group.position.lerpVectors(start, end, t);
        group.position.y += Math.sin(t * Math.PI) * 0.22;
        r1.rotation.x += dt * 16;
        r1.rotation.y += dt * 12;
        r2.rotation.z += dt * 18;
        if (t > 0.9 && !hit) {
          hit = true;
          this.spawnParticles(end, 7, '#fde047', { speed: 3.4, upBias: 2.2, size: 0.09, duration: 0.26, octa: true });
        }
      },
      dispose: () => {
        coreMat.dispose();
        ringMat.dispose();
      },
    });
  }

  private spawnStaticPulse(center: THREE.Vector3, color: string, maxRadius: number): void {
    const group = new THREE.Group();
    group.position.set(center.x, 0.72, center.z);

    const sphereMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const torusMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const sphere = new THREE.Mesh(this.sphereGeo, sphereMat);
    const ring = new THREE.Mesh(this.torusGeo, torusMat);
    ring.rotation.x = Math.PI / 2;
    group.add(sphere, ring);

    this.addItem({
      obj: group,
      age: 0,
      duration: 0.36,
      update: (t) => {
        const ease = 1 - Math.pow(1 - t, 3);
        const s = 0.25 + ease * maxRadius;
        sphere.scale.setScalar(s * 0.85);
        ring.scale.setScalar(s * 1.1);
        sphereMat.opacity = Math.max(0, (1 - t) * 0.55);
        torusMat.opacity = Math.max(0, 1 - t);
      },
      dispose: () => {
        sphereMat.dispose();
        torusMat.dispose();
      },
    });
  }

  private spawnFlamethrower(start: THREE.Vector3, end: THREE.Vector3, radius: number): void {
    const group = new THREE.Group();
    const puffs: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial; delay: number; spread: THREE.Vector3 }[] = [];
    const count = 13;

    for (let i = 0; i < count; i++) {
      const isHotCore = i % 3 === 0;
      const mat = new THREE.MeshBasicMaterial({
        color: isHotCore ? 0xfef08a : i % 2 === 0 ? 0xf97316 : 0xef4444,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(this.sphereGeo, mat);
      mesh.scale.setScalar(0.12);
      group.add(mesh);
      puffs.push({
        mesh,
        mat,
        delay: (i / count) * 0.45,
        spread: new THREE.Vector3(
          (Math.random() - 0.5) * radius * 0.65,
          (Math.random() - 0.2) * 0.45,
          (Math.random() - 0.5) * radius * 0.65
        ),
      });
    }

    this.addItem({
      obj: group,
      age: 0,
      duration: 0.56,
      update: (t) => {
        for (const p of puffs) {
          const lt = Math.max(0, Math.min(1, (t - p.delay) / (1 - p.delay)));
          const pos = new THREE.Vector3().lerpVectors(start, end, lt);
          pos.addScaledVector(p.spread, lt);
          p.mesh.position.copy(pos);
          const s = 0.14 + lt * 0.42;
          p.mesh.scale.setScalar(s);
          p.mat.opacity = Math.max(0, Math.sin(lt * Math.PI) * 0.92);
        }
      },
      dispose: () => {
        for (const p of puffs) p.mat.dispose();
      },
    });
  }

  private spawnLeafBlade(
    start: THREE.Vector3,
    end: THREE.Vector3,
    color: string,
    duration: number
  ): void {
    const geo = new THREE.OctahedronGeometry(0.24, 0);
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const leaf = new THREE.Mesh(geo, mat);
    leaf.scale.set(1.3, 0.22, 0.65);

    let hit = false;
    this.addItem({
      obj: leaf,
      age: 0,
      duration,
      update: (t, dt) => {
        leaf.position.lerpVectors(start, end, t);
        leaf.position.y += Math.sin(t * Math.PI) * 0.28;
        leaf.rotation.y += dt * 22;
        if (t > 0.9 && !hit) {
          hit = true;
          this.spawnParticles(end, 6, '#86efac', { speed: 2.4, upBias: 2.0, size: 0.09, duration: 0.25, octa: true });
        }
      },
      dispose: () => {
        geo.dispose();
        mat.dispose();
      },
    });
  }

  private spawnPsychicOrb(
    start: THREE.Vector3,
    end: THREE.Vector3,
    color: string,
    duration: number
  ): void {
    const group = new THREE.Group();
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xfce7f3 });
    const ringMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const core = new THREE.Mesh(this.sphereGeo, coreMat);
    core.scale.setScalar(0.15);
    const ring = new THREE.Mesh(this.torusGeo, ringMat);
    ring.scale.setScalar(0.28);
    ring.rotation.x = Math.PI / 3;
    group.add(core, ring);

    this.addItem({
      obj: group,
      age: 0,
      duration,
      update: (t, dt) => {
        group.position.lerpVectors(start, end, t);
        group.position.y += Math.sin(t * Math.PI) * 0.3;
        ring.rotation.z += dt * 14;
      },
      dispose: () => {
        coreMat.dispose();
        ringMat.dispose();
      },
    });
  }

  private spawnShadowOrb(start: THREE.Vector3, end: THREE.Vector3, duration: number): void {
    const group = new THREE.Group();
    const coreMat = new THREE.MeshBasicMaterial({ color: 0x1e1b4b });
    const auraMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const core = new THREE.Mesh(this.sphereGeo, coreMat);
    core.scale.setScalar(0.16);
    const aura = new THREE.Mesh(this.sphereGeo, auraMat);
    aura.scale.setScalar(0.28);
    group.add(core, aura);

    this.addItem({
      obj: group,
      age: 0,
      duration,
      update: (t) => {
        group.position.lerpVectors(start, end, t);
        group.position.y += Math.sin(t * Math.PI) * 0.35;
        const flicker = 0.25 + Math.sin(t * 24) * 0.05;
        aura.scale.setScalar(flicker);
      },
      dispose: () => {
        coreMat.dispose();
        auraMat.dispose();
      },
    });
  }

  private spawnPoisonDart(
    start: THREE.Vector3,
    end: THREE.Vector3,
    color: string,
    duration = 0.2
  ): void {
    const group = new THREE.Group();
    const dir = new THREE.Vector3().subVectors(end, start).normalize();

    const dartGeo = new THREE.ConeGeometry(0.11, 0.72, 6);
    const dartMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coreGeo = new THREE.ConeGeometry(0.055, 0.55, 6);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xf5d0fe });

    const outer = new THREE.Mesh(dartGeo, dartMat);
    const inner = new THREE.Mesh(coreGeo, coreMat);
    group.add(outer, inner);
    group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

    let hit = false;
    this.addItem({
      obj: group,
      age: 0,
      duration,
      update: (t) => {
        group.position.lerpVectors(start, end, t);
        if (t >= 0.9 && !hit) {
          hit = true;
          this.spawnParticles(end, 7, '#c084fc', {
            speed: 2.8,
            upBias: 1.8,
            size: 0.08,
            duration: 0.26,
            octa: true,
          });
        }
      },
      dispose: () => {
        dartGeo.dispose();
        dartMat.dispose();
        coreGeo.dispose();
        coreMat.dispose();
      },
    });
  }

  private spawnVineSnare(
    center: THREE.Vector3,
    radius: number,
    intensity = 1
  ): void {
    const group = new THREE.Group();
    const vineMat = new THREE.MeshStandardMaterial({
      color: 0x15803d,
      emissive: 0x22c55e,
      emissiveIntensity: 0.55,
      roughness: 0.6,
      transparent: true,
      opacity: 1,
    });
    const thornMat = new THREE.MeshBasicMaterial({
      color: 0x86efac,
      transparent: true,
      opacity: 0.95,
    });

    const vineCount = intensity >= 1.8 ? 14 : 9;
    const vineGeo = new THREE.CylinderGeometry(0.05, 0.13, 1.55, 6);
    const thornGeo = new THREE.ConeGeometry(0.09, 0.34, 4);

    const stalks: { holder: THREE.Group; baseAngle: number; dist: number; tilt: number }[] = [];

    for (let i = 0; i < vineCount; i++) {
      const holder = new THREE.Group();
      const angle = (i / vineCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
      const dist = radius * (0.28 + (i % 3) * 0.28);

      const stalk = new THREE.Mesh(vineGeo, vineMat);
      stalk.position.y = 0.72;
      holder.add(stalk);

      // Attach sharp thorny barbs along each vine
      for (let b = 0; b < 3; b++) {
        const thorn = new THREE.Mesh(thornGeo, thornMat);
        thorn.position.set(0.09 * (b % 2 === 0 ? 1 : -1), 0.35 + b * 0.38, 0);
        thorn.rotation.z = b % 2 === 0 ? -0.9 : 0.9;
        holder.add(thorn);
      }

      holder.position.set(center.x + Math.cos(angle) * dist, -1.2, center.z + Math.sin(angle) * dist);
      // Curve vines slightly inward like a thorny trap grasping enemies!
      holder.rotation.y = -angle;
      const tilt = 0.25 + Math.random() * 0.22;
      holder.rotation.z = tilt;

      group.add(holder);
      stalks.push({ holder, baseAngle: angle, dist, tilt });
    }

    this.addItem({
      obj: group,
      age: 0,
      duration: 1.35,
      update: (t) => {
        // Fast eruption from ground (0..0.2), hold gripping (0.2..0.72), retract/fade (0.72..1.0)
        let emerge = 1;
        if (t < 0.2) {
          emerge = 1 - Math.pow(1 - t / 0.2, 3);
        } else if (t > 0.72) {
          emerge = Math.max(0, 1 - (t - 0.72) / 0.28);
        }

        for (let i = 0; i < stalks.length; i++) {
          const s = stalks[i];
          s.holder.position.y = -1.15 + emerge * 1.32;
          // Subtle menacing sway of the thorny vines
          s.holder.rotation.z = s.tilt + Math.sin(t * 14 + i) * 0.08;
        }
        const op = t > 0.72 ? emerge : 1;
        vineMat.opacity = op;
        thornMat.opacity = op;
      },
      dispose: () => {
        vineGeo.dispose();
        thornGeo.dispose();
        vineMat.dispose();
        thornMat.dispose();
      },
    });
  }

  private spawnRockSpikes(center: THREE.Vector3, radius: number): void {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: 0xb45309,
      emissive: 0x78350f,
      emissiveIntensity: 0.4,
      roughness: 0.85,
      transparent: true,
      opacity: 1,
    });

    const spikes: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const dist = radius * 0.55;
      const spike = new THREE.Mesh(this.coneGeo, mat);
      spike.position.set(center.x + Math.cos(a) * dist, -0.3, center.z + Math.sin(a) * dist);
      spike.rotation.z = (Math.random() - 0.5) * 0.35;
      spike.rotation.x = (Math.random() - 0.5) * 0.35;
      group.add(spike);
      spikes.push(spike);
    }

    this.addItem({
      obj: group,
      age: 0,
      duration: 0.58,
      update: (t) => {
        const lift = t < 0.25 ? t / 0.25 : 1 - (t - 0.25) / 0.75;
        for (const s of spikes) {
          s.position.y = -0.3 + lift * 0.95;
        }
        mat.opacity = Math.max(0, 1 - Math.max(0, (t - 0.5) * 2));
      },
      dispose: () => {
        mat.dispose();
      },
    });
  }

  private spawnMeteor(target: THREE.Vector3, color: string, radius: number): void {
    const start = new THREE.Vector3(target.x - 2.8, 7.8, target.z - 2.2);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: color,
      emissiveIntensity: 2.0,
      roughness: 0.3,
    });
    const rock = new THREE.Mesh(this.octaGeo, mat);
    rock.scale.setScalar(0.62);
    rock.position.copy(start);

    let exploded = false;
    this.addItem({
      obj: rock,
      age: 0,
      duration: 0.42,
      update: (t, dt) => {
        const ease = t * t;
        rock.position.lerpVectors(start, new THREE.Vector3(target.x, 0.4, target.z), ease);
        rock.rotation.x += dt * 9;
        rock.rotation.y += dt * 7;

        if (t >= 0.92 && !exploded) {
          exploded = true;
          this.spawnShockwave(target, color, radius * 1.45, 0.6);
          this.spawnShockwave(target, '#fde047', radius * 0.9, 0.45, 0.45);
          this.spawnParticles(
            new THREE.Vector3(target.x, 0.8, target.z),
            22,
            color,
            { speed: 5.2, upBias: 4.8, gravity: 7.5, size: 0.18, duration: 0.65, octa: true }
          );
          this.spawnLightFlash(target, color, 9, 0.5);
          this.triggerShake(0.32);
        }
      },
      dispose: () => {
        mat.dispose();
      },
    });
  }

  private spawnIceShard(start: THREE.Vector3, end: THREE.Vector3, duration = 0.22): void {
    const dir = new THREE.Vector3().subVectors(end, start).normalize();
    const mat = new THREE.MeshBasicMaterial({
      color: 0xa5f3fc,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const group = new THREE.Group();
    const outer = new THREE.Mesh(this.coneGeo, mat);
    outer.scale.set(0.28, 0.65, 0.28);
    const core = new THREE.Mesh(this.octaGeo, coreMat);
    core.scale.set(0.14, 0.38, 0.14);
    group.add(outer, core);
    group.position.copy(start);
    group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

    let hitSpawned = false;
    this.addItem({
      obj: group,
      age: 0,
      duration,
      update: (t, dt) => {
        group.position.lerpVectors(start, end, t);
        group.rotateY(dt * 12);
        if (t >= 0.9 && !hitSpawned) {
          hitSpawned = true;
          this.spawnParticles(end, 6, '#bae6fd', {
            speed: 3.1,
            upBias: 2.0,
            gravity: 6.5,
            size: 0.09,
            duration: 0.28,
            octa: true,
          });
        }
      },
      dispose: () => {
        mat.dispose();
        coreMat.dispose();
      },
    });
  }

  private spawnBugSwarmVolley(
    start: THREE.Vector3,
    end: THREE.Vector3,
    color: string,
    count = 4
  ): void {
    const holder = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const bugs: { mesh: THREE.Mesh; phase: number; spread: number }[] = [];
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(this.octaGeo, mat);
      m.scale.set(0.1, 0.14, 0.1);
      m.position.copy(start);
      holder.add(m);
      bugs.push({
        mesh: m,
        phase: (i / count) * Math.PI * 2,
        spread: 0.28 + (i % 2) * 0.18,
      });
    }
    let burstDone = false;
    this.addItem({
      obj: holder,
      age: 0,
      duration: 0.28,
      update: (t) => {
        const arc = Math.sin(t * Math.PI);
        for (const b of bugs) {
          b.mesh.position.lerpVectors(start, end, t);
          b.mesh.position.x += Math.cos(t * 14 + b.phase) * b.spread * arc;
          b.mesh.position.y += Math.sin(t * 14 + b.phase) * b.spread * 0.65 * arc + 0.18 * arc;
          b.mesh.position.z += Math.sin(t * 11 + b.phase) * b.spread * 0.5 * arc;
          b.mesh.rotation.y += 0.35;
        }
        if (t >= 0.88 && !burstDone) {
          burstDone = true;
          this.spawnParticles(end, 8, '#bef264', {
            speed: 3.0,
            upBias: 2.2,
            gravity: 3.0,
            size: 0.09,
            duration: 0.32,
            octa: true,
          });
        }
      },
      dispose: () => {
        mat.dispose();
      },
    });
  }

  private spawnShieldDome(center: THREE.Vector3, color: string): void {
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.55,
      wireframe: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const dome = new THREE.Mesh(this.domeGeo, mat);
    dome.position.set(center.x, 0.25, center.z);
    dome.scale.setScalar(0.3);

    this.addItem({
      obj: dome,
      age: 0,
      duration: 0.62,
      update: (t) => {
        const s = 0.4 + Math.sin(Math.min(1, t * 1.4) * (Math.PI / 2)) * 0.68;
        dome.scale.setScalar(s);
        dome.rotation.y += 0.08;
        mat.opacity = Math.max(0, (1 - t) * 0.58);
      },
      dispose: () => {
        mat.dispose();
      },
    });
  }

  update(dt: number): void {
    // Update VFX items
    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i];
      it.age += dt;
      const t = Math.min(1, it.age / it.duration);
      it.update(t, dt);
      if (it.age >= it.duration) {
        this.group.remove(it.obj);
        it.dispose();
        this.items.splice(i, 1);
      }
    }

    // Update dynamic flash lights
    for (let i = this.lights.length - 1; i >= 0; i--) {
      const fl = this.lights[i];
      fl.age += dt;
      const t = Math.min(1, fl.age / fl.duration);
      fl.light.intensity = fl.peakIntensity * Math.max(0, 1 - t * t);
      if (fl.age >= fl.duration) {
        this.group.remove(fl.light);
        this.lights.splice(i, 1);
      }
    }

    // Damped camera shake
    if (this.shakeIntensity > 0.002) {
      this.shakeOffset.set(
        (Math.random() - 0.5) * this.shakeIntensity,
        (Math.random() - 0.5) * this.shakeIntensity * 0.7,
        (Math.random() - 0.5) * this.shakeIntensity * 0.5
      );
      this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 1.35);
    } else {
      this.shakeIntensity = 0;
      this.shakeOffset.set(0, 0, 0);
    }
  }

  clear(): void {
    for (const it of this.items) {
      this.group.remove(it.obj);
      it.dispose();
    }
    this.items = [];
    for (const fl of this.lights) {
      this.group.remove(fl.light);
    }
    this.lights = [];
    this.shakeIntensity = 0;
    this.shakeOffset.set(0, 0, 0);
  }
}
