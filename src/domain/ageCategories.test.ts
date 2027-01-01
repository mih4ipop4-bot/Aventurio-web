import { beforeEach, describe, expect, it } from 'vitest'
import {
  activeAgeCategory, ageCategories, categoryForAge, categoryForGuide,
  GUIDE_STORAGE_KEY, guideForAge, limitOptions
} from './ageCategories'

beforeEach(() => localStorage.clear())

describe('age categories', () => {
  it('maps guides to curriculum bands', () => {
    expect(categoryForGuide('gabriel').id).toBe('early')
    expect(categoryForGuide('david').id).toBe('preschool')
    expect(categoryForGuide('liana').id).toBe('primary')
    expect(ageCategories.map((c) => c.labelRo)).toEqual(['3–4 ani', '5–6 ani', '7+ ani'])
  })

  it('maps profile ages to categories and guides', () => {
    expect(categoryForAge(3).id).toBe('early')
    expect(categoryForAge(6).id).toBe('preschool')
    expect(categoryForAge(9).id).toBe('primary')
    expect(guideForAge(4)).toBe('gabriel')
    expect(guideForAge(7)).toBe('liana')
    expect(categoryForAge(7).labelRo).toBe('7+ ani')
    expect(categoryForAge(10).labelEn).toBe('Ages 7+')
    expect(guideForAge(12)).toBe('liana')
  })

  it('difficulty grows with the category', () => {
    const [early, preschool, primary] = ageCategories.map((c) => c.params)
    expect(early.memoryPairs).toBe(2)
    expect(preschool.memoryPairs).toBe(4)
    expect(early.memoryPairs).toBeLessThan(preschool.memoryPairs)
    expect(preschool.memoryPairs).toBeLessThan(primary.memoryPairs)
    expect(early.patternOptions).toBe(2)
    expect(early.countingMax).toBe(5)
    expect(preschool.countingMax).toBe(10)
    expect(primary.countingMax).toBe(20)
    expect(early.detectiveRounds).toBeLessThan(primary.detectiveRounds)
    expect(early.vocabularyMaxLetters).toBeLessThan(primary.vocabularyMaxLetters)
  })

  it('active category follows the persisted guide, David by default', () => {
    expect(activeAgeCategory().id).toBe('preschool')
    localStorage.setItem(GUIDE_STORAGE_KEY, 'gabriel')
    expect(activeAgeCategory().id).toBe('early')
    localStorage.setItem(GUIDE_STORAGE_KEY, 'liana')
    expect(activeAgeCategory().id).toBe('primary')
  })

  it('limitOptions keeps the answer', () => {
    expect(limitOptions(['a', 'b', 'c'], 'c', 2)).toEqual(['a', 'c'])
    expect(limitOptions([1, 2], 2, 3)).toEqual([1, 2])
  })
})
