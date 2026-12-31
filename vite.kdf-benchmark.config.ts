import { defineConfig } from 'vite'

export default defineConfig({
  root: 'tools/kdf-benchmark',
  base: './',
  server: { host: '0.0.0.0' },
  build: {
    outDir: '../../.kdf-benchmark-dist',
    emptyOutDir: true,
    sourcemap: false
  }
})
