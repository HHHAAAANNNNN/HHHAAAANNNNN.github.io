/**
 * Prefix path aset publik dengan basePath (untuk deploy GitHub Pages di subpath).
 * URL absolut (http/https) dibiarkan apa adanya.
 */
export const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") || "";

export function asset(path: string): string {
  if (/^(?:https?:)?\/\//.test(path) || path.startsWith("data:")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}
