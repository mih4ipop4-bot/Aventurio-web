import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Aventurio – Lumea Aventurilor și a Cunoașterii',
        short_name: 'Aventurio',
        description: 'O lume educațională și sigură pentru copii.',
        lang: 'ro',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        background_color: '#fff8ed',
        theme_color: '#fff8ed',
        icons: []
      }
    })
  ]
})
