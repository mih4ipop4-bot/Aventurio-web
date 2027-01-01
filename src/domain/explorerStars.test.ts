import { describe, expect, it } from 'vitest'
import { explorerStars, islandForActivity } from './explorerStars'
import type { ActivityProgress } from './models'

const item = (activityId: string, score: number, completed = true): ActivityProgress => ({
  id: `child-1:${activityId}`, profileId: 'child-1', activityId, completed, score,
  updatedAt: '2027-01-01T00:00:00.000Z'
})

describe('explorer stars derivation', () => {
  it('uses the same starsForScore rule as the parents dashboard', () => {
    const stars = explorerStars([item('memory-match', 100), item('math-add-subtract-basic', 75), item('story-glowing-seed', 40), item('pattern-sequence', 0)])
    expect(stars.total).toBe(3 + 2 + 1 + 0)
    expect(stars.completedActivities).toBe(4)
  })

  it('attributes stars to islands by activity prefix', () => {
    const stars = explorerStars([
      item('adventure-mission-forest', 100),
      item('creative-early-collage', 100),
      item('curriculum-early-math-1', 80),
      item('story-adventure-kind-forest', 100),
      item('counting-1-10', 100)
    ])
    expect(stars.byIsland).toEqual({ adventure: 3, games: 0, learning: 5, creative: 3, stories: 3, faith: 0 })
  })

  it('attributes the three catalog activity ids to the correct islands', () => {\n    const stars = explorerStars([item('mini-memory-3-4', 100), item('forest-patterns-5-6', 70), item('ro-letters-tracing-5-6', 90)])\n    expect(stars.byIsland.games).toBe(5)\n    expect(stars.byIsland.learning).toBe(3)\n  })\n\n  it('ignores incomplete records and keeps unattributed ones in the total only', () => {
    const stars = explorerStars([item('memory-match', 100, false), item('unknown-activity', 100)])
    expect(stars.total).toBe(3)
    expect(stars.completedActivities).toBe(1)
    expect(Object.values(stars.byIsland).every((value) => value === 0)).toBe(true)
  })

  it('is zero for empty progress', () => {
    expect(explorerStars([])).toEqual({
      total: 0, completedActivities: 0,
      byIsland: { adventure: 0, games: 0, learning: 0, creative: 0, stories: 0, faith: 0 }
    })
  })

  it('maps known prefixes and leaves unknown ones unattributed', () => {
    expect(islandForActivity('word-detective-early')).toBe('games')
    expect(islandForActivity('trace-L')).toBe('learning')
    expect(islandForActivity('faith-kindness')).toBe('faith')
    expect(islandForActivity('something-else')).toBeNull()
  })
})
