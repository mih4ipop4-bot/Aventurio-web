import { describe, expect, it, vi } from 'vitest'
import { createResilientStorage } from './safeStorage'

function makeStorage() {
  const values = new Map<string, string>()
  return {
    values,
    getItem: vi.fn((key: string) => values.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => { values.set(key, value) }),
    removeItem: vi.fn((key: string) => { values.delete(key) })
  }
}

describe('resilient UI preference storage', () => {
  it('uses persistent storage when it is available', () => {
    const persistent = makeStorage()
    const storage = createResilientStorage(persistent)
    storage.setItem('prefs', '{"language":"ro"}')
    expect(storage.getItem('prefs')).toBe('{"language":"ro"}')
    storage.removeItem('prefs')
    expect(storage.getItem('prefs')).toBeNull()
  })

  it('keeps preferences available in memory when persistent writes fail', () => {
    const persistent = makeStorage()
    persistent.setItem.mockImplementation(() => { throw new DOMException('Blocked', 'SecurityError') })
    const storage = createResilientStorage(persistent)
    storage.setItem('prefs', 'memory-value')
    expect(storage.getItem('prefs')).toBe('memory-value')
  })

  it('falls back to memory when reads fail and does not leak stale values after failed removal', () => {
    const persistent = makeStorage()
    persistent.values.set('prefs', 'stale-value')
    persistent.getItem.mockImplementation(() => { throw new DOMException('Blocked', 'SecurityError') })
    persistent.removeItem.mockImplementation(() => { throw new DOMException('Blocked', 'SecurityError') })
    const storage = createResilientStorage(persistent)
    expect(storage.getItem('prefs')).toBeNull()
    storage.setItem('prefs', 'new-value')
    storage.removeItem('prefs')
    expect(storage.getItem('prefs')).toBeNull()
  })
})
