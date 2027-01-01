import { beforeEach, describe, expect, it } from 'vitest'
import {
  dailyAdventure, diplomaSvg, effectiveLimitMinutes, islandGlow, passportBadges,
  readAdventureDays, recordAdventureDay, sudokuSheetSvg, tracingSheetSvg,
  weeklyRecommendations
} from './platformPhase2'
import type { ActivityProgress, AppSettings } from './models'

const item = (activityId: string, score: number): ActivityProgress => ({
  id: `child-1:${activityId}`, profileId: 'child-1', activityId,
  completed: true, score, updatedAt: '2027-01-01T00:00:00.000Z'
})

beforeEach(() => localStorage.clear())

describe('daily adventure', () => {
  it('is deterministic for the same day and category, and rotates across days', () => {
    const a = dailyAdventure(new Date(2027, 0, 1), 'preschool')
    const b = dailyAdventure(new Date(2027, 0, 1, 23, 59), 'preschool')
    expect(a).toEqual(b)
    expect(a.dayKey).toBe('2027-01-01')
    const prompts = new Set(
      Array.from({ length: 14 }, (_, i) => dailyAdventure(new Date(2027, 0, 1 + i), 'preschool').language.prompt.ro)
    )
    expect(prompts.size).toBeGreaterThan(1)
  })

  it('adapts pools to the age category', () => {
    const early = dailyAdventure(new Date(2027, 0, 1), 'early')
    const primary = dailyAdventure(new Date(2027, 0, 1), 'primary')
    expect(early.language.prompt.ro).not.toBe(primary.language.prompt.ro)
    expect(early.curiosity.ro).toBeTruthy()
    expect(primary.curiosity.en).toBeTruthy()
  })

  it('adventure days accumulate and never reset', () => {
    recordAdventureDay('child-1', '2027-01-01')
    recordAdventureDay('child-1', '2027-01-01')
    recordAdventureDay('child-1', '2027-01-05')
    expect(readAdventureDays('child-1')).toEqual(['2027-01-01', '2027-01-05'])
    expect(readAdventureDays('child-2')).toEqual([])
  })
})

describe('passport badges', () => {
  it('earns badges from real progress and shows progress toward locked ones', () => {
    const badges = passportBadges([
      item('solar-system-7-10', 100), item('spaceship-design-7-10', 90),
      item('faith-prayer', 100), item('faith-kindness', 100),
      item('daily-adventure-2027-01-01', 100)
    ])
    const byId = Object.fromEntries(badges.map((badge) => [badge.id, badge]))
    expect(byId['space-explorer'].earned).toBe(true)
    expect(byId['kind-heart'].earned).toBe(true)
    expect(byId['daily-explorer'].earned).toBe(false)
    expect(byId['daily-explorer'].current).toBe(1)
    expect(byId['star-collector'].current).toBe(15)
    expect(badges.every((badge) => badge.title.ro && badge.title.en)).toBe(true)
  })

  it('is all locked with empty progress', () => {
    expect(passportBadges([]).every((badge) => !badge.earned && badge.current === 0)).toBe(true)
  })

  it('island glow grows with stars', () => {
    expect(islandGlow(0)).toBe(0)
    expect(islandGlow(3)).toBe(1)
    expect(islandGlow(6)).toBe(2)
    expect(islandGlow(20)).toBe(3)
  })
})

describe('weekly recommendations', () => {
  it('summarises strengths, practice areas and untouched islands locally', () => {
    const weekly = weeklyRecommendations([
      item('math-add-subtract-basic', 100), item('times-table-7-10', 90),
      item('logic-quiz-basic', 40)
    ], 'ro')
    expect(weekly.totalActivities).toBe(3)
    expect(weekly.excelled?.category).toBe('Învățare')
    expect(weekly.needsPractice).not.toBeNull()
    expect(weekly.untouchedIslands).toContain('faith')
    expect(weekly.untouchedIslands).not.toContain('learning')
  })

  it('handles empty progress', () => {
    const weekly = weeklyRecommendations([], 'en')
    expect(weekly.excelled).toBeNull()
    expect(weekly.totalStars).toBe(0)
    expect(weekly.untouchedIslands).toHaveLength(6)
  })
})

describe('printable sheets', () => {
  it('diploma carries the child name and stars, escaped', () => {
    const svg = diplomaSvg('Ana <b>', 42, 'ro')
    expect(svg).toContain('Diploma Exploratorului')
    expect(svg).toContain('Ana &lt;b&gt;')
    expect(svg).toContain('42 stele')
    expect(diplomaSvg('Ana', 42, 'en')).toContain('Explorer Diploma')
  })

  it('tracing and sudoku sheets are valid standalone SVG', () => {
    expect(tracingSheetSvg('ro')).toContain('Ș')
    const sudoku = sudokuSheetSvg('ro')
    expect(sudoku.startsWith('<svg')).toBe(true)
    expect(sudoku).toContain('🍎')
  })
})

describe('school/weekend limits', () => {
  const base: AppSettings = {
    language: 'ro', soundEnabled: true, voiceEnabled: true,
    reducedMotion: false, dailyLimitMinutes: 60
  }
  it('falls back to the daily limit when not configured', () => {
    expect(effectiveLimitMinutes(base, new Date(2027, 0, 1))).toBe(60) // Friday
    expect(effectiveLimitMinutes(base, new Date(2027, 0, 2))).toBe(60) // Saturday
  })
  it('uses school value Mon–Fri and weekend value Sat–Sun', () => {
    const settings = { ...base, schoolDayLimitMinutes: 30, weekendLimitMinutes: 90 }
    expect(effectiveLimitMinutes(settings, new Date(2027, 0, 1))).toBe(30)
    expect(effectiveLimitMinutes(settings, new Date(2027, 0, 2))).toBe(90)
    expect(effectiveLimitMinutes(settings, new Date(2027, 0, 3))).toBe(90)
    expect(effectiveLimitMinutes(settings, new Date(2027, 0, 4))).toBe(30)
  })
})
