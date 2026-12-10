/**
 * Prefix root-relative public asset paths with Astro's configured BASE_URL
 * so assets resolve cleanly both at root (/) and under GitHub Pages subpaths (/swarm-site).
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}
