import { SfxKind } from '../engine/combat';

/**
 * Lightweight retro GBA-style Web Audio API synthesizer.
 * Zero external audio files needed.
 */
class RetroAudio {
  private ctx: AudioContext | null = null;
  muted = false;
  private lastHitAt = 0;

  private ensureContext(): AudioContext | null {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType = 'square',
    gainVal = 0.06,
    delay = 0,
    endFreq?: number
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  play(kind: SfxKind): void {
    if (this.muted) return;

    switch (kind) {
      case 'click':
        this.tone(520, 0.05, 'square', 0.04, 0, 680);
        break;
      case 'buy':
        this.tone(587, 0.07, 'square', 0.05, 0);
        this.tone(880, 0.11, 'square', 0.05, 0.06);
        break;
      case 'sell':
        this.tone(660, 0.06, 'triangle', 0.06, 0);
        this.tone(440, 0.1, 'triangle', 0.06, 0.05);
        break;
      case 'reroll':
        this.tone(330, 0.05, 'square', 0.04, 0);
        this.tone(440, 0.05, 'square', 0.04, 0.04);
        this.tone(554, 0.07, 'square', 0.04, 0.08);
        break;
      case 'pokeball':
        this.tone(420, 0.08, 'triangle', 0.07, 0, 620);
        this.tone(620, 0.09, 'triangle', 0.07, 0.12, 840);
        this.tone(988, 0.16, 'square', 0.05, 0.24);
        break;
      case 'loot_pokeball':
        // Comum: toque leve e simpático de 2 notas
        this.tone(523.25, 0.08, 'triangle', 0.06, 0);
        this.tone(783.99, 0.14, 'triangle', 0.065, 0.08);
        break;
      case 'loot_greatball': {
        // Incomum: arpejo ascendente cristalino de 3 notas
        const notes = [587.33, 739.99, 880, 1174.66];
        notes.forEach((n, i) => {
          this.tone(n, i === 3 ? 0.24 : 0.08, 'triangle', 0.065, i * 0.065);
        });
        break;
      }
      case 'loot_ultraball': {
        // Raro/Épico: fanfarra dourada encorpada com harmonia
        const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
        notes.forEach((n, i) => {
          this.tone(n, i === 4 ? 0.34 : 0.09, 'square', 0.048, i * 0.07);
          this.tone(n * 0.5, i === 4 ? 0.36 : 0.09, 'triangle', 0.055, i * 0.07);
        });
        break;
      }
      case 'loot_masterball': {
        // LENDÁRIO: fanfarra grandiosa multi-vozes + cascata cintilante para Master Ball!
        // Base grave épica
        this.tone(196, 0.55, 'sawtooth', 0.045, 0, 261.63);
        this.tone(261.63, 0.65, 'triangle', 0.07, 0.22);
        // Acorde heroico ascendente
        const main = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51, 1567.98];
        main.forEach((n, i) => {
          const isFinal = i === main.length - 1;
          this.tone(n, isFinal ? 0.55 : 0.1, 'square', isFinal ? 0.055 : 0.048, i * 0.075);
          this.tone(n * 1.5, isFinal ? 0.52 : 0.08, 'sine', 0.042, i * 0.075 + 0.02);
        });
        // Cintilação aguda de item lendário
        this.tone(2093, 0.22, 'sine', 0.045, 0.52);
        this.tone(2637, 0.35, 'sine', 0.04, 0.62);
        break;
      }
      case 'loot_shiny_charm': {
        // ULTRARRARO: cascata prismática cristalina de Amuleto Shiny!
        const shimmer = [880, 1174.66, 1396.91, 1760, 2093, 2349.32, 2793.83];
        shimmer.forEach((n, i) => {
          this.tone(n, i === shimmer.length - 1 ? 0.55 : 0.14, 'sine', 0.052, i * 0.065);
          this.tone(n * 0.5, i === shimmer.length - 1 ? 0.5 : 0.12, 'triangle', 0.042, i * 0.065 + 0.015);
        });
        break;
      }
      case 'shiny_sparkle': {
        // Clássico brilho cintilante de Pokémon Shiny!
        const notes = [1046.5, 1318.5, 1567.98, 2093, 2637, 3135.96];
        notes.forEach((n, i) => {
          this.tone(n, i === notes.length - 1 ? 0.36 : 0.09, 'sine', 0.05, i * 0.055);
        });
        break;
      }
      case 'level_up': {
        // Clássico jingle ascendente de Level Up estilo Pokémon GBA!
        const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
        notes.forEach((n, i) => {
          const isLast = i === notes.length - 1;
          this.tone(n, isLast ? 0.42 : 0.085, 'square', isLast ? 0.062 : 0.052, i * 0.07);
          this.tone(n * 0.5, isLast ? 0.4 : 0.085, 'triangle', 0.055, i * 0.07);
        });
        this.tone(1567.98, 0.32, 'sine', 0.045, 0.34);
        break;
      }
      case 'evolve': {
        // Classic upbeat GBA evolution fanfare arpeggio
        const notes = [523, 659, 784, 659, 784, 1046];
        notes.forEach((n, i) => {
          this.tone(n, i === notes.length - 1 ? 0.35 : 0.09, 'square', 0.06, i * 0.085);
        });
        break;
      }
      case 'hit': {
        const now = performance.now();
        if (now - this.lastHitAt < 90) return;
        this.lastHitAt = now;
        this.tone(210, 0.055, 'sawtooth', 0.03, 0, 95);
        break;
      }
      case 'skill':
        this.tone(480, 0.12, 'sawtooth', 0.05, 0, 960);
        this.tone(720, 0.16, 'square', 0.04, 0.08, 360);
        break;
      case 'victory': {
        const notes = [523, 659, 784, 1046];
        notes.forEach((n, i) => {
          this.tone(n, i === 3 ? 0.32 : 0.1, 'square', 0.055, i * 0.1);
        });
        break;
      }
      case 'defeat':
        this.tone(392, 0.14, 'sawtooth', 0.05, 0);
        this.tone(330, 0.14, 'sawtooth', 0.05, 0.14);
        this.tone(262, 0.3, 'sawtooth', 0.05, 0.28);
        break;
    }
  }
}

export const retroAudio = new RetroAudio();
