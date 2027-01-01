import { describe, expect, it } from 'vitest'
import { activityCatalog } from './activityCatalog'

const ageGroups = ['3-4', '5-6', '7-10', '11-12']
const modules = ['learning', 'games', 'adventures', 'stories', 'creative', 'faith']
const statuses = ['existing', 'partial', 'new']
const guides = ['gabriel', 'david', 'liana']
const sections = ['/invatare', '/jocuri', '/aventuri', '/povesti', '/atelier', '/credinta']

describe('activityCatalog', () => {
  it('has unique ids and complete bilingual text', () => {
    const ids = activityCatalog.map((a) => a.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const a of activityCatalog) {
      expect(a.title.ro.trim().length).toBeGreaterThan(0)
      expect(a.title.en.trim().length).toBeGreaterThan(0)
      expect(a.objective.ro.trim().length).toBeGreaterThan(0)
      expect(a.objective.en.trim().length).toBeGreaterThan(0)
      expect(a.mechanic.trim().length).toBeGreaterThan(0)
      expect(a.starsReward).toBe(3)
      expect(a.estimatedMinutes).toBeGreaterThan(0)
      expect(a.offlineReady).toBe(true)
    }
  })

  it('uses only valid age groups, modules, statuses, guides and sections', () => {
    for (const a of activityCatalog) {
      expect(ageGroups).toContain(a.ageGroup)
      expect(modules).toContain(a.module)
      expect(statuses).toContain(a.status)
      expect(guides).toContain(a.guide)
      expect(sections).toContain(a.section)
    }
  })

  it('maps guides to tracks: Gabriel 3–4, David 5–6, Liana 8+ (7–10 and 11–12)', () => {
    for (const a of activityCatalog) {
      if (a.ageGroup === '3-4') expect(a.guide).toBe('gabriel')
      if (a.ageGroup === '5-6') expect(a.guide).toBe('david')
      if (a.ageGroup === '7-10' || a.ageGroup === '11-12') expect(a.guide).toBe('liana')
    }
  })

  it('counts activities per track and module', () => {
    const byAge = Object.fromEntries(ageGroups.map((g) => [g, activityCatalog.filter((a) => a.ageGroup === g).length]))
    expect(byAge).toEqual({ '3-4': 12, '5-6': 14, '7-10': 17, '11-12': 15 })
    const byModule = Object.fromEntries(modules.map((m) => [m, activityCatalog.filter((a) => a.module === m).length]))
    expect(byModule).toEqual({ learning: 22, games: 8, adventures: 16, stories: 4, creative: 4, faith: 4 })
    expect(activityCatalog).toHaveLength(58)
  })
})
