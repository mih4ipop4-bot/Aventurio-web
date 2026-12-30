import { afterEach, describe, expect, it } from 'vitest'
import { db } from './db'
import { progressRepository } from './progressRepository'

afterEach(async () => {
  await db.progress.clear()
})

describe('local activity progress', () => {
  it('can remove an activity completion for a profile', async () => {\n    await progressRepository.recordCompletion('child-1', 'adventure-observe', 100)\n    await progressRepository.removeCompletion('child-1', 'adventure-observe')\n    expect(await progressRepository.listForProfile('child-1')).toHaveLength(0)\n  })\n\n  it('stores completed activities per child profile', async () => {
    await progressRepository.recordCompletion('child-1', 'memory-match', 100)
    const items = await progressRepository.listForProfile('child-1')
    expect(items).toHaveLength(1)
    expect(items[0].completed).toBe(true)
    expect(items[0].score).toBe(100)
    expect(await progressRepository.listForProfile('child-2')).toHaveLength(0)
  })
})
