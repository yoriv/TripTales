const UNSPLASH_HOST = "images.unsplash.com";

/**
 * Photos are stored as plain URLs in the seed file. This adds sensible
 * Unsplash sizing params at render time and leaves local/data URLs alone.
 */
export function photoUrl(src: string, width = 900): string {
  if (!src.startsWith("http") || !src.includes(UNSPLASH_HOST)) return src;
  const separator = src.includes("?") ? "&" : "?";
  return `${src}${separator}auto=format&fit=crop&w=${width}&q=80`;
}

export function photoSrcSet(src: string): string | undefined {
  if (!src.startsWith("http") || !src.includes(UNSPLASH_HOST)) return undefined;
  return [400, 700, 1000, 1400]
    .map((width) => `${photoUrl(src, width)} ${width}w`)
    .join(", ");
}

/** Deterministic warm gradient used while a photo loads (or if it fails). */
export function fallbackGradient(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) hash = (hash * 37 + seed.charCodeAt(i)) % 360;
  const hue = (hash + 18) % 60 + 8; // amber → terracotta range
  return `linear-gradient(145deg, hsl(${hue} 55% 62%), hsl(${hue + 18} 45% 34%))`;
}
