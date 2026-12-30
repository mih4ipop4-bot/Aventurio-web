import { describe, expect, it } from 'vitest'
import { createMemoryDeck, isActivityAvailable, isMatchingPair, type ActivityDefinition } from './activity'

describe('shared activity engine', () => {
  it('creates two distinct cards for every memory pair', () => {
    const deck = createMemoryDeck([{ id: 'moon', face: '🌙' }, { id: 'sun', face: '☀️' }])
    expect(deck).toHaveLength(4)
    expect(deck[0].id).not.toBe(deck[1].id)
    expect(isMatchingPair(deck[0], deck[1])).toBe(true)
    expect(isMatchingPair(deck[0], deck[2])).toBe(false)
  })

  it('filters activities by their supported age range', () => {
    const activity: ActivityDefinition = { id: 'memory-1', kind: 'memory', title: 'Memory', description: 'Pairs', minAge: 3, maxAge: 6, estimatedMinutes: 5 }
    expect(isActivityAvailable(activity, 3)).toBe(true)
    expect(isActivityAvailable(activity, 7)).toBe(false)
    expect(isActivityAvailable(activity, 3.5)).toBe(false)
  })
})
