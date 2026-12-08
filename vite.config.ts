import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'robots.txt'],
      manifest: {
        name: 'GitaVerse — Complete Multilingual Bhagavad Gita',
        short_name: 'GitaVerse',
        description:
          'Ancient Wisdom. Infinite Understanding. Complete Bhagavad Gita with Sanskrit, transliteration, translations, and simple guides.',
        theme_color: '#18253A',
        background_color: '#FAF7F0',
        display: 'standalone',
        start_url: '/',
        icons: [
          {
            src: '/favicon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
        globPatterns: ['**/*.{js,css,svg,png,woff2}'],
        navigateFallback: null,
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'gitaverse-pages-v2',
              networkTimeoutSeconds: 4,
            },
          },
          {
            urlPattern: /\/data\/chapters-meta\.json$/,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'gitaverse-meta-v1',
            },
          },
          {
            urlPattern: /\/data\/chapters\/\d+\.json$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'gitaverse-chapters-v1',
              expiration: {
                maxEntries: 18,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
            },
          },
        ],
      },
    }),
  ],
});
