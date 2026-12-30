import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

const base = process.env.GITHUB_ACTIONS === 'true' ? '/Aventurio-web/' : '/'

export default defineConfig({
  base,
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (/\\/(react|react-dom|scheduler)\\//.test(id)) return 'vendor-react'
          if (/\\/(react-router|react-router-dom|@remix-run)\\//.test(id)) return 'vendor-router'
          if (/\\/(i18next|react-i18next)\\//.test(id)) return 'vendor-i18n'
          if (/\\/dexie\\//.test(id)) return 'vendor-storage'
          if (/\\/(zod|zustand)\\//.test(id)) return 'vendor-data'
        }
      }
    }
  },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Aventurio – Lumea Aventurilor și a Cunoașterii',
        short_name: 'Aventurio',
        description: 'O lume educațională și sigură pentru copii.',
        orientation: 'any',
        lang: 'ro',
        start_url: base,
        scope: base,
        display: 'standalone',
        background_color: '#fff8ed',
        theme_color: '#fff8ed',
        icons: [
          { src: `${base}aventurio-icon.svg`, sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
          { src: `${base}aventurio-icon.svg`, sizes: 'any', type: 'image/svg+xml', purpose: 'maskable' }
        ]
      },
      includeAssets: ['favicon.svg'],
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,webp}'],
        navigateFallback: `${base}index.html`,
        cleanupOutdatedCaches: true
      }
    })
  ]
})
