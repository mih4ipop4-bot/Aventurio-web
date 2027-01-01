import type { ActivityProgress } from './models'
import { starsForScore } from './progressPresentation'

/**
 * Explorer stars shown on the Juno home map.
 *
 * There is no separate points system: stars are derived on read from the
 * real per-profile progress records (IndexedDB `progress` table, written by
 * progressRepository.recordCompletion when an activity is finished), using
 * exactly the same rule as the parents' dashboard — starsForScore(score)
 * summed over completed activities. Nothing new is stored, so profile
 * isolation and the stored format are untouched.
 *
 * Per-island attribution follows the activityId prefixes the app already
 * writes (see progressPresentation categories). Activities that cannot be
 * attributed to an island still count toward the total, matching the
 * parents' dashboard total. The faith corner writes faith-* completions
 * (prayer said, kind deeds done), so its island earns a badge too.
 */
export type IslandId = 'adventure' | 'games' | 'learning' | 'creative' | 'stories' | 'faith'

export type ExplorerStars = {
  total: number
  completedActivities: number
  byIsland: Record<IslandId, number>
}

const islandPrefixes: Array<[IslandId, string[]]> = [
  ['adventure', ['adventure-', 'bridge-of-numbers', 'castle-enigma', 'daily-adventure-', 'eco-station', 'civic-']],
  ['games', ['mini-memory-3-4', 'forest-patterns-5-6', 'memory-match', 'pattern-sequence', 'logic-quiz', 'word-detective', 'classic-memory', 'odd-one-out', 'kids-sudoku', 'logic-scale', 'bilingual-crossword', 'caesar-cipher']],
  ['learning', ['reading-', 'math-', 'counting-', 'trace-', 'ro-letters-tracing-', 'curriculum-', 'discovery-', 'practice-', 'color-hunt', 'magic-shapes', 'number-train', 'first-letter', 'times-table', 'romania-map', 'solar-system', 'animal-sounds', 'clap-syllables', 'abacus-math', 'telling-time', 'fraction-pizza', 'states-of-matter', 'percent-quest', 'blueprint-math', 'grammar-arena', 'circuit-sandbox', 'world-capitals', 'logic-blocks']],
  ['creative', ['creative-', 'finger-paint-rainbow', 'house-from-shapes', 'spaceship-design', 'planet-poster']],
  ['stories', ['story-', 'hedgehog-leaf', 'maya-bee', 'cave-expedition', 'misinformation-detectives']],
  ['faith', ['faith-', 'who-made-sun', 'kindness-shared', 'sower-parable', 'choices-responsibility']]
]

export function islandForActivity(activityId: string): IslandId | null {
  // The word-search grid lives in Learning; the older word-detective
  // rounds stay on the games island via the prefix table below.
  if (activityId.startsWith('word-detective-grid')) return 'learning'
  for (const [island, prefixes] of islandPrefixes) {
    if (prefixes.some((prefix) => activityId.startsWith(prefix))) return island
  }
  return null
}

export function explorerStars(progress: ActivityProgress[]): ExplorerStars {
  const byIsland: Record<IslandId, number> = { adventure: 0, games: 0, learning: 0, creative: 0, stories: 0, faith: 0 }
  let total = 0
  let completedActivities = 0
  for (const item of progress) {
    if (!item.completed) continue
    completedActivities += 1
    const stars = starsForScore(item.score)
    total += stars
    const island = islandForActivity(item.activityId)
    if (island) byIsland[island] += stars
  }
  return { total, completedActivities, byIsland }
}
