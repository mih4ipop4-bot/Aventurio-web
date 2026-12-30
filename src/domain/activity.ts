export type ActivityKind = 'memory' | 'quiz' | 'tracing'

export type ActivityDefinition = {
  id: string
  kind: ActivityKind
  title: string
  description: string
  minAge: number
  maxAge: number
  estimatedMinutes: number
}

export type MemoryCard = {
  id: string
  pairId: string
  face: string
}

export function createMemoryDeck(pairs: ReadonlyArray<{ id: string; face: string }>): MemoryCard[] {
  return pairs.flatMap((pair) => [
    { id: pair.id + '-a', pairId: pair.id, face: pair.face },
    { id: pair.id + '-b', pairId: pair.id, face: pair.face }
  ])
}

export function isMatchingPair(first: MemoryCard, second: MemoryCard): boolean {
  return first.id !== second.id && first.pairId === second.pairId
}

export function isActivityAvailable(activity: ActivityDefinition, age: number): boolean {
  return Number.isInteger(age) && age >= activity.minAge && age <= activity.maxAge
}
