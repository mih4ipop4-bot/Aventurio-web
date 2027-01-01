import { describe, expect, it } from 'vitest'
import { characterPaths, pathForGuide, pathProgress } from './characterPaths'
import { activityCatalog } from '../content/activityCatalog'
import type { ActivityProgress } from './models'

const item = (activityId: string): ActivityProgress => ({
  id: `child-1:${activityId}`, profileId: 'child-1', activityId,
  completed: true, score: 100, updatedAt: '2027-01-01T00:00:00.000Z'
})

describe('character paths', () => {
  it('has one distinct path per guide with 6–8 missions in chapters', () => {
    expect(characterPaths.map((path) => path.guideId).sort()).toEqual(['david', 'gabriel', 'liana'])
    for (const path of characterPaths) {
      const missions = path.chapters.flatMap((chapter) => chapter.missions)
      expect(missions.length).toBeGreaterThanOrEqual(6)
      expect(missions.length).toBeLessThanOrEqual(8)
      expect(path.chapters.length).toBeGreaterThanOrEqual(2)
    }
    expect(pathForGuide('gabriel').title.ro).toBe('Prima mea aventură')
    expect(pathForGuide('david').title.ro).toBe('Descoperitorul')
    expect(pathForGuide('liana').title.ro).toBe('Căutătoarea de cunoaștere')
  })

  it('every mission points at a real catalog activity of that guide, with RO/EN dialogue and objective', () => {
    const byId = new Map(activityCatalog.map((activity) => [activity.id, activity]))
    for (const path of characterPaths) {
      expect(path.dialogueIntro.ro).toBeTruthy()
      expect(path.dialogueIntro.en).toBeTruthy()
      expect(path.dialogueFinale.ro).toBeTruthy()
      expect(path.dialogueFinale.en).toBeTruthy()
      for (const chapter of path.chapters) {
        expect(chapter.dialogueEnd.ro).toBeTruthy()
        expect(chapter.dialogueEnd.en).toBeTruthy()
        for (const mission of chapter.missions) {
          const activity = byId.get(mission.activityId)
          expect(activity, mission.activityId).toBeTruthy()
          expect(activity?.guide).toBe(path.guideId)
          expect(activity?.section).toBe(mission.section)
          expect(mission.objective.ro).toBeTruthy()
          expect(mission.objective.en).toBeTruthy()
          expect(mission.dialogueBefore.ro).toBeTruthy()
          expect(mission.dialogueBefore.en).toBeTruthy()
        }
      }
    }
  })

  it('Gabriel speaks in very short warm sentences', () => {
    const gabriel = pathForGuide('gabriel')
    const lines = [
      gabriel.dialogueIntro.ro,
      ...gabriel.chapters.flatMap((chapter) => [
        chapter.dialogueEnd.ro,
        ...chapter.missions.map((mission) => mission.dialogueBefore.ro)
      ])
    ]
    for (const line of lines) {
      for (const sentence of line.split(/[.!?]/).filter(Boolean)) {
        expect(sentence.trim().split(/\s+/).length).toBeLessThanOrEqual(8)
      }
    }
  })

  it('progress ticks missions from real records, highlights the next one, never invents without a profile', () => {
    const david = pathForGuide('david')
    const empty = pathProgress(david, null)
    expect(empty.done).toBe(0)
    expect(empty.nextIndex).toBe(0)
    expect(empty.states[0]).toBe('next')

    const partial = pathProgress(david, [item('first-letter-5-6'), item('clap-syllables-5-6')])
    expect(partial.done).toBe(2)
    expect(partial.states.slice(0, 3)).toEqual(['done', 'done', 'next'])
    expect(partial.chaptersDone).toEqual([false, false])
    expect(partial.complete).toBe(false)

    const chapterOne = pathProgress(david, [
      item('first-letter-5-6'), item('clap-syllables-5-6'),
      item('bridge-of-numbers-5-6'), item('abacus-math-5-6')
    ])
    expect(chapterOne.chaptersDone).toEqual([true, false])

    const all = david.chapters.flatMap((chapter) => chapter.missions).map((mission) => item(mission.activityId))
    const complete = pathProgress(david, all)
    expect(complete.complete).toBe(true)
    expect(complete.nextIndex).toBe(-1)
    expect(complete.states.every((state) => state === 'done')).toBe(true)
  })

  it('out-of-order completion still counts and the next mission is the first unfinished', () => {
    const liana = pathForGuide('liana')
    const state = pathProgress(liana, [item('percent-quest-11-12')])
    expect(state.done).toBe(1)
    expect(state.nextIndex).toBe(0)
    expect(state.states[3]).toBe('done')
  })
})
