import { afterEach, describe, expect, it, vi } from 'vitest'
import { db } from './db'
import { progressRepository } from './progressRepository'
import { profileRepository } from './profileRepository'

afterEach(async () => {
  await db.progress.clear()
  await db.profiles.clear()
})

describe('local activity progress', () => {
  it('can remove an activity completion for a profile', async () => {
    await progressRepository.recordCompletion('child-1', 'adventure-observe', 100)
    await progressRepository.removeCompletion('child-1', 'adventure-observe')
    expect(await progressRepository.listForProfile('child-1')).toHaveLength(0)
  })

  it('deletes only the selected profile and its associated progress', async () => {
    const timestamp = '2026-01-01T00:00:00.000Z'
    await profileRepository.save({ id: 'child-1', name: 'David', age: 4, avatar: '🦊', createdAt: timestamp, updatedAt: timestamp })
    await profileRepository.save({ id: 'child-2', name: 'Liana', age: 7, avatar: '🐼', createdAt: timestamp, updatedAt: timestamp })
    await progressRepository.recordCompletion('child-1', 'adventure-observe', 100)
    await progressRepository.recordCompletion('child-2', 'memory-match', 80)

    await profileRepository.remove('child-1')

    expect((await profileRepository.list()).map(profile => profile.id)).toEqual(['child-2'])
    expect(await progressRepository.listForProfile('child-1')).toHaveLength(0)
    expect(await progressRepository.listForProfile('child-2')).toHaveLength(1)
  })

  it('rolls back profile deletion if associated progress cleanup fails', async () => {
    const timestamp = '2026-01-01T00:00:00.000Z'
    await profileRepository.save({ id: 'child-1', name: 'David', age: 4, avatar: '🦊', createdAt: timestamp, updatedAt: timestamp })
    await progressRepository.recordCompletion('child-1', 'adventure-observe', 100)

    const cleanup = vi.spyOn(db.progress, 'where').mockImplementationOnce(() => {
      throw new Error('simulated progress cleanup failure')
    })

    await expect(profileRepository.remove('child-1')).rejects.toThrow('simulated progress cleanup failure')
    cleanup.mockRestore()

    expect((await profileRepository.list()).map(profile => profile.id)).toEqual(['child-1'])
    expect(await progressRepository.listForProfile('child-1')).toHaveLength(1)
  })

  it('stores completed activities per child profile', async () => {
    await progressRepository.recordCompletion('child-1', 'memory-match', 100)
    const items = await progressRepository.listForProfile('child-1')
    expect(items).toHaveLength(1)
    expect(items[0].completed).toBe(true)
    expect(items[0].score).toBe(100)
    expect(await progressRepository.listForProfile('child-2')).toHaveLength(0)
  })
})
