import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: false, // use existing public/manifest.json
      workbox: {
        // Precache only small static assets; large JS data chunks (some > 6 MB) are
        // excluded here and handled at runtime to avoid Workbox's 2 MiB precache limit.
        globPatterns: ["**/*.{css,html,ico,png,svg}"],
        // Data images (public/data) are served directly, never precached
        globIgnores: ["data/**"],
        navigateFallback: "index.html",
        navigateFallbackDenylist: [/^\/api\//, /^\/data\//],
        runtimeCaching: [
          {
            // JS chunks: serve from cache, refresh in background on each visit
            urlPattern: /\/assets\/.+\.js$/,
            handler: "StaleWhileRevalidate",
            options: {
              cacheName: "js-chunks-cache",
              expiration: {
                maxEntries: 60,
                maxAgeSeconds: 7 * 24 * 60 * 60,
              },
            },
          },
          {
            // External images (idol/DVD cover art): serve from cache for 30 days
            urlPattern: /^https:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i,
            handler: "CacheFirst",
            options: {
              cacheName: "images-cache",
              expiration: {
                maxEntries: 500,
                maxAgeSeconds: 30 * 24 * 60 * 60,
              },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  build: {
    outDir: "build",
    chunkSizeWarningLimit: 700,
  },
  define: {
    SC_DISABLE_SPEEDY: false,
  },
});
