/** Префикс репозитория на GitHub Pages, например `/darina-hard`. В локальной разработке пустая строка. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Добавляет basePath к локальным путям `/images/...`, `/videos/...`. Внешние URL не трогает. */
export function withBasePath(path?: string): string {
  if (!path) return "";
  if (/^(https?:|data:|blob:|mailto:|tel:)/i.test(path)) return path;
  if (!path.startsWith("/")) return `${basePath}/${path}`.replace(/\/{2,}/g, "/");
  if (basePath && (path === basePath || path.startsWith(`${basePath}/`))) return path;
  return `${basePath}${path}`;
}
