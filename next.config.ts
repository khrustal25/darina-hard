import type { NextConfig } from "next";

/** Имя репозитория на GitHub — сайт будет по адресу https://khrustal25.github.io/darina-hard/ */
const repoName = "darina-hard";

/** В production (сборка и Pages) пути идут с префиксом /darina-hard. В `next dev` — без префикса. */
const isProd = process.env.NODE_ENV === "production";
const basePath = isProd ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  // Статическая папка `out` — то, что умеет хостить GitHub Pages
  output: "export",
  // Сайт лежит не в корне домена, а в /darina-hard/
  basePath,
  // Папки вида /contacts/index.html лучше открываются на Pages
  trailingSlash: true,
  // Чтобы код и картинки знали префикс (next/image сам его не всегда добавляет)
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  // cacheComponents / partialPrefetching несовместимы с output: "export"
  // (нужны для серверного режима; на GitHub Pages всё уже статично)
  // На Pages нет сервера оптимизации картинок Next.js
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [75, 90],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  // redirects() на статическом экспорте не поддерживаются — старые .html-адреса убраны из конфига
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
