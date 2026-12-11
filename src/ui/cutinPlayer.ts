import { resolveCutInVideoUrl } from '../data/cutins';
import { CutInEvent, CutInMode } from '../data/types';
import { getGbaSpriteUrl } from './sprites';

/**
 * Renders both:
 * 1) Evolution Cutscenes (centered dramatic overlay with .mp4/.webm video OR retro GBA flash evolution animation)
 * 2) Ultimate Cut-Ins (non-blocking diagonal anime banner with .mp4/.webm video OR speed-line portrait cut-in)
 */
export class CutInPlayer {
  mode: CutInMode = 'all';
  private seenKeys = new Set<string>();
  private evoRoot: HTMLElement;
  private ultRoot: HTMLElement;
  private evoTimer: number | null = null;
  private ultTimer: number | null = null;
  private evoQueue: CutInEvent[] = [];
  private evoPlaying = false;
  private lastUltAt = 0;

  constructor(container: HTMLElement) {
    this.evoRoot = document.createElement('div');
    this.evoRoot.className = 'cutin-evo-layer';
    this.ultRoot = document.createElement('div');
    this.ultRoot.className = 'cutin-ult-layer';
    container.appendChild(this.evoRoot);
    container.appendChild(this.ultRoot);
  }

  resetMatchSeen(): void {
    this.seenKeys.clear();
  }

  private shouldPlay(ev: CutInEvent): boolean {
    if (this.mode === 'off') return false;
    if (this.mode === 'highlights') {
      if (ev.kind === 'evolution') return true;
      return ev.stars >= 3 || ev.subtitle.includes('Lendário') || ev.subtitle.includes('Mítico');
    }
    if (this.mode === 'first_only') {
      if (this.seenKeys.has(ev.videoKey)) return false;
      this.seenKeys.add(ev.videoKey);
      return true;
    }
    return true;
  }

  trigger(ev: CutInEvent): void {
    if (!this.shouldPlay(ev)) return;

    if (ev.kind === 'evolution') {
      this.evoQueue.push(ev);
      if (!this.evoPlaying) {
        this.playNextEvolution();
      }
      return;
    }

    // Throttle overlapping ultimate banners so combat stays crisp
    const now = performance.now();
    if (now - this.lastUltAt < 1850) return;
    this.lastUltAt = now;
    void this.playUltimateBanner(ev);
  }

  private async playNextEvolution(): Promise<void> {
    const ev = this.evoQueue.shift();
    if (!ev) {
      this.evoPlaying = false;
      return;
    }
    this.evoPlaying = true;
    const videoUrl = await resolveCutInVideoUrl(ev.videoKey);

    this.evoRoot.innerHTML = '';
    const card = document.createElement('div');
    card.className = 'evo-cutscene-card';
    card.style.setProperty('--accent', ev.accentColor);

    const dismiss = () => {
      if (this.evoTimer) {
        window.clearTimeout(this.evoTimer);
        this.evoTimer = null;
      }
      this.evoRoot.innerHTML = '';
      this.evoRoot.classList.remove('active');
      this.playNextEvolution();
    };

    card.addEventListener('click', dismiss);

    if (videoUrl) {
      card.innerHTML = `
        <div class="evo-badge">${ev.title}</div>
        <div class="evo-video-frame">
          <video class="evo-video" src="${videoUrl}" autoplay playsinline muted></video>
        </div>
        <div class="evo-caption">
          <span class="evo-sub">${ev.subtitle}</span>
          <span class="evo-skip">Clique para pular</span>
        </div>
      `;
      const vid = card.querySelector('video');
      if (vid) {
        vid.onended = () => dismiss();
      }
      this.evoTimer = window.setTimeout(dismiss, 4500);
    } else {
      const fromUrl = getGbaSpriteUrl(ev.fromDexId ?? ev.dexId, false);
      const toUrl = getGbaSpriteUrl(ev.dexId, Boolean(ev.shiny));
      card.innerHTML = `
        <div class="evo-speedlines"></div>
        <div class="evo-badge">${ev.title}</div>
        <div class="evo-stage-box">
          <img class="evo-sprite evo-sprite-old" src="${fromUrl}" alt="${ev.fromName ?? ''}" />
          <div class="evo-flash-ring"></div>
          <img class="evo-sprite evo-sprite-new" src="${toUrl}" alt="${ev.pokemonName}" />
        </div>
        <div class="evo-caption">
          <span class="evo-sub">${ev.subtitle}</span>
          <span class="evo-hint">Dica: adicione <code>${ev.videoKey}.mp4</code> em Clipes para ver a cena do anime!</span>
        </div>
      `;
      this.evoTimer = window.setTimeout(dismiss, 2700);
    }

    this.evoRoot.appendChild(card);
    this.evoRoot.classList.add('active');
  }

  private async playUltimateBanner(ev: CutInEvent): Promise<void> {
    const videoUrl = await resolveCutInVideoUrl(ev.videoKey);

    if (this.ultTimer) {
      window.clearTimeout(this.ultTimer);
      this.ultTimer = null;
    }

    this.ultRoot.innerHTML = '';
    const banner = document.createElement('div');
    banner.className = 'ult-cutin-banner';
    banner.style.setProperty('--accent', ev.accentColor);

    if (videoUrl) {
      banner.innerHTML = `
        <div class="ult-video-wrap">
          <video class="ult-video" src="${videoUrl}" autoplay playsinline muted></video>
        </div>
        <div class="ult-text-block">
          <div class="ult-move-name">${ev.title}!</div>
          <div class="ult-poke-sub">${ev.subtitle}</div>
        </div>
      `;
    } else {
      const spriteUrl = getGbaSpriteUrl(ev.dexId, Boolean(ev.shiny));
      banner.innerHTML = `
        <div class="ult-speedlines"></div>
        <div class="ult-portrait-wrap">
          <img class="ult-portrait" src="${spriteUrl}" alt="${ev.pokemonName}" />
        </div>
        <div class="ult-text-block">
          <div class="ult-move-name">${ev.title}!</div>
          <div class="ult-poke-sub">${ev.subtitle}</div>
        </div>
      `;
    }

    this.ultRoot.appendChild(banner);
    this.ultTimer = window.setTimeout(() => {
      this.ultRoot.innerHTML = '';
    }, 2000);
  }
}
