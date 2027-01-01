// Gentle automatic difficulty (platform phase 1): after 3 consecutive
// wrong answers the child gets a visual hint and the activity temporarily
// gets easier (fewer options / smaller range). Support fades gradually
// after correct answers. No negative message is ever produced here.
export type GentleState = { wrongStreak: number; correctStreak: number; supportLevel: 0 | 1 | 2 }
export const initialGentleState: GentleState = { wrongStreak: 0, correctStreak: 0, supportLevel: 0 }

export function recordGentleAnswer(state: GentleState, correct: boolean): GentleState {
  if (correct) {
    const correctStreak = state.correctStreak + 1
    // Two correct answers in a row gently restore normal difficulty.
    const supportLevel = correctStreak >= 2 && state.supportLevel > 0
      ? ((state.supportLevel - 1) as 0 | 1)
      : state.supportLevel
    return { wrongStreak: 0, correctStreak: supportLevel !== state.supportLevel ? 0 : correctStreak, supportLevel }
  }
  const wrongStreak = state.wrongStreak + 1
  const supportLevel = wrongStreak >= 3 ? 1 : state.supportLevel
  return { wrongStreak, correctStreak: 0, supportLevel: supportLevel as 0 | 1 }
}

export const hintVisible = (state: GentleState) => state.supportLevel > 0

/** Keep the correct option plus fewer distractors when support is active. */
export function gentleOptions<T>(options: T[], correct: T, state: GentleState): T[] {
  if (state.supportLevel === 0 || options.length <= 2) return options
  const wrong = options.filter((option) => option !== correct)
  const keep = [correct, ...wrong.slice(0, Math.max(1, options.length - 2))]
  return options.filter((option) => keep.includes(option))
}
