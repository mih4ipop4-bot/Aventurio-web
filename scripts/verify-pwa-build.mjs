import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'

const base = process.env.GITHUB_ACTIONS === 'true' ? '/Aventurio-web/' : '/'
const manifest = JSON.parse(await readFile('dist/manifest.webmanifest', 'utf8'))
const serviceWorker = await readFile('dist/sw.js', 'utf8')
assert.ok(serviceWorker.length > 0, 'Production build must include a service worker')

assert.equal(manifest.start_url, base, 'PWA start_url must match the deployment base')
assert.equal(manifest.scope, base, 'PWA scope must match the deployment base')
assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2, 'PWA must provide regular and maskable icons')
for (const icon of manifest.icons) {
  assert.ok(icon.src.startsWith(base), `Icon path must start with ${base}: ${icon.src}`)
  assert.ok(!icon.src.startsWith('//'), `Icon path must be a same-origin path: ${icon.src}`)
}
assert.ok(manifest.icons.some(icon => icon.purpose?.includes('maskable')), 'PWA must include a maskable icon')
console.log(`PWA manifest verified for base path: ${base}`)
