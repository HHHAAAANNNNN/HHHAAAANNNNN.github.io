/**
 * Prefix path aset publik dengan basePath (untuk deploy GitHub Pages di subpath).
 * URL absolut (http/https) dibiarkan apa adanya. Path yang ditulis panel CMS
 * (mis. `public/images/works/foto.png`) dipetakan ke URL publik tanpa `public/`.
 */
export const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/$/, "") || "";

export function asset(path: string): string {
  const raw = String(path ?? "").trim();
  if (!raw) return "";
  if (/^(?:https?:)?\/\//i.test(raw) || raw.startsWith("data:")) {
    return raw;
  }
  const clean = raw
    .replace(/^(?:\.\/|\/)+/, "")
    .replace(/^public\//, "");
  return `${basePath}/${clean}`;
}
