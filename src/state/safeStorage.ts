type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

export function createResilientStorage(persistent?: StorageLike) {
  const memory = new Map<string, string | null>()

  return {
    getItem(key: string): string | null {
      if (memory.has(key)) return memory.get(key) ?? null
      try {
        return persistent?.getItem(key) ?? null
      } catch {
        return null
      }
    },
    setItem(key: string, value: string): void {
      memory.set(key, value)
      try {
        persistent?.setItem(key, value)
      } catch {
        // Keep this tab usable when browser storage is unavailable or full.
      }
    },
    removeItem(key: string): void {
      memory.set(key, null)
      try {
        persistent?.removeItem(key)
      } catch {
        // The in-memory tombstone prevents stale persistent data resurfacing.
      }
    }
  }
}

export function getResilientAppStorage() {
  let persistent: Storage | undefined
  try {
    persistent = globalThis.localStorage
  } catch {
    persistent = undefined
  }
  return createResilientStorage(persistent)
}
