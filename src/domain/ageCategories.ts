// Age categories for activity difficulty, aligned with the existing
// curriculum tracks (early 3–4, preschool 5–6, primary 7–10) and mapped
// to the guides: Gabriel (3) → early, David (6) → preschool,
// Liana (7–10) → primary. The chosen guide is the active category; it is
// persisted by JunoHome under GUIDE_STORAGE_KEY and read here when an
// activity mounts, so changing the guide applies on next entry.
// If no guide was ever chosen, JunoHome suggests one from the active
// profile's age (initial suggestion only, never forced afterwards).
import type { AventurioCharacter } from './characters'

export type AgeCategoryId = 'early' | 'preschool' | 'primary'
export type GuideId = AventurioCharacter['id']

export const GUIDE_STORAGE_KEY = 'aventurio-juno-guide'

export type AgeCategory = {
  id: AgeCategoryId
  guideId: GuideId
  guideName: string
  minAge: number
  maxAge: number
  labelRo: string
  labelEn: string
  params: {
    memoryPairs: number
    patternRounds: number
    patternOptions: number
    logicRounds: number
    logicOptions: number
    detectiveRounds: number
    countingMax: number
    countingGoal: number
    readingPassages: number
    readingOptions: number
    vocabularyMaxLetters: number
  }
}

export const ageCategories: AgeCategory[] = [
  {
    id: 'early', guideId: 'gabriel', guideName: 'Gabriel', minAge: 3, maxAge: 4,
    labelRo: '3–4 ani', labelEn: 'Ages 3–4',
    params: { memoryPairs: 3, patternRounds: 3, patternOptions: 2, logicRounds: 3, logicOptions: 2, detectiveRounds: 3, countingMax: 5, countingGoal: 5, readingPassages: 2, readingOptions: 2, vocabularyMaxLetters: 5 }
  },
  {
    id: 'preschool', guideId: 'david', guideName: 'David', minAge: 5, maxAge: 6,
    labelRo: '5–6 ani', labelEn: 'Ages 5–6',
    params: { memoryPairs: 4, patternRounds: 5, patternOptions: 3, logicRounds: 4, logicOptions: 3, detectiveRounds: 5, countingMax: 10, countingGoal: 10, readingPassages: 3, readingOptions: 3, vocabularyMaxLetters: 6 }
  },
  {
    id: 'primary', guideId: 'liana', guideName: 'Liana', minAge: 7, maxAge: 10,
    labelRo: '7–10 ani', labelEn: 'Ages 7–10',
    params: { memoryPairs: 6, patternRounds: 8, patternOptions: 3, logicRounds: 7, logicOptions: 3, detectiveRounds: 7, countingMax: 20, countingGoal: 10, readingPassages: 3, readingOptions: 3, vocabularyMaxLetters: 99 }
  }
]

export function categoryForGuide(guideId: GuideId): AgeCategory {
  return ageCategories.find((category) => category.guideId === guideId) ?? ageCategories[1]
}

export function categoryForAge(age: number): AgeCategory {
  if (age <= 4) return ageCategories[0]
  if (age <= 6) return ageCategories[1]
  return ageCategories[2]
}

export function guideForAge(age: number): GuideId {
  return categoryForAge(age).guideId
}

export function readGuideId(): GuideId | null {
  try {
    const saved = window.localStorage.getItem(GUIDE_STORAGE_KEY)
    if (saved === 'david' || saved === 'liana' || saved === 'gabriel') return saved
  } catch { /* storage unavailable */ }
  return null
}

/** Active category from the chosen guide; David (5–6) when none chosen yet. */
export function activeAgeCategory(): AgeCategory {
  return categoryForGuide(readGuideId() ?? 'david')
}

/** Keep the correct answer plus (count-1) distractors, preserving order. */
export function limitOptions<T>(options: T[], answer: T, count: number): T[] {
  if (options.length <= count) return options
  const kept = [answer, ...options.filter((option) => option !== answer).slice(0, count - 1)]
  return options.filter((option) => kept.includes(option))
}
