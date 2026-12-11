/**
 * Pluggable Anime Video Cut-In Registry.
 * Supports:
 * 1) Static clips dropped into public/cutins/<key>.mp4 or .webm
 * 2) Runtime clips uploaded directly by the user via the browser "Clipes" manager (Object URLs)
 */

const runtimeClipUrls = new Map<string, string>();
const staticAvailabilityCache = new Map<string, string | null>();

export function registerRuntimeClip(key: string, file: File): string {
  const prev = runtimeClipUrls.get(key);
  if (prev) URL.revokeObjectURL(prev);
  const url = URL.createObjectURL(file);
  runtimeClipUrls.set(key, url);
  return url;
}

export function getRuntimeClipKeys(): string[] {
  return Array.from(runtimeClipUrls.keys());
}

export function removeRuntimeClip(key: string): void {
  const prev = runtimeClipUrls.get(key);
  if (prev) URL.revokeObjectURL(prev);
  runtimeClipUrls.delete(key);
}

/**
 * Resolves a playable video URL for a cut-in key (e.g. 'evo-charmander-2' or 'ult-pikachu').
 * Returns null if no custom video clip exists yet (triggering the retro GBA + Anime fallback animation).
 */
export async function resolveCutInVideoUrl(key: string): Promise<string | null> {
  const runtime = runtimeClipUrls.get(key);
  if (runtime) return runtime;

  if (staticAvailabilityCache.has(key)) {
    return staticAvailabilityCache.get(key) ?? null;
  }

  for (const ext of ['mp4', 'webm']) {
    const candidate = `/cutins/${key}.${ext}`;
    try {
      const res = await fetch(candidate, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.startsWith('video/')) {
        staticAvailabilityCache.set(key, candidate);
        return candidate;
      }
    } catch {
      // Ignore network errors and fall back cleanly
    }
  }

  staticAvailabilityCache.set(key, null);
  return null;
}
