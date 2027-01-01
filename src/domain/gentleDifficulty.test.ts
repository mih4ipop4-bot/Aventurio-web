import { describe, expect, it } from 'vitest'
import { gentleOptions, hintVisible, initialGentleState, recordGentleAnswer, type GentleState } from './gentleDifficulty'

describe('gentle automatic difficulty', () => {
  it('shows a hint and eases options after 3 consecutive mistakes', () => {
    let state = initialGentleState
    state = recordGentleAnswer(state, false)
    state = recordGentleAnswer(state, false)
    expect(hintVisible(state)).toBe(false)
    state = recordGentleAnswer(state, false)
    expect(hintVisible(state)).toBe(true)
    expect(gentleOptions([1, 2, 3, 4], 2, state)).toEqual([1, 2, 3])
  })
  it('fades support gradually after correct answers', () => {
    let state: GentleState = { wrongStreak: 3, correctStreak: 0, supportLevel: 1 }
    state = recordGentleAnswer(state, true)
    expect(hintVisible(state)).toBe(true)
    state = recordGentleAnswer(state, true)
    expect(hintVisible(state)).toBe(false)
    expect(gentleOptions([1, 2, 3], 2, state)).toEqual([1, 2, 3])
  })
  it('a correct answer resets the mistake streak', () => {
    let state = recordGentleAnswer(recordGentleAnswer(initialGentleState, false), false)
    state = recordGentleAnswer(state, true)
    state = recordGentleAnswer(recordGentleAnswer(state, false), false)
    expect(hintVisible(state)).toBe(false)
  })
})
