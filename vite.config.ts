import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  base: "/ProjectLife/",

  plugins: [
    react(),
    tailwindcss(),

    VitePWA({
      registerType: "prompt",

      includeAssets: ["icon.svg", "apple-touch-icon.png"],

      manifest: {
        name: "LIFE: YOUR STORY",
        short_name: "LIFE",
        description: "A cinematic life simulator. Every life is its own story.",

        theme_color: "#0a0b0e",
        background_color: "#0a0b0e",

        display: "standalone",
        orientation: "any",

        start_url: "/ProjectLife/",
        scope: "/ProjectLife/",

        categories: ["games", "entertainment"],

        icons: [
          {
            src: "icon-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "icon-512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "icon-maskable-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },

      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,woff2,mp3,ogg,glb,hdr}"],

        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,

        cleanupOutdatedCaches: true,
      },
    }),
  ],

  build: {
    chunkSizeWarningLimit: 1400,
  },

  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
  },
});