import { useEffect, useMemo, useState } from 'react'
import { useAppStore } from '../state/useAppStore'
import { progressRepository } from '../data/progressRepository'
import { createMemoryDeck, isMatchingPair, type MemoryCard } from '../domain/activity'

const pairs = [
  { id: 'sun', face: '☀️' },
  { id: 'star', face: '⭐' },
  { id: 'rainbow', face: '🌈' },
  { id: 'flower', face: '🌼' },
  { id: 'heart', face: '💜' },
  { id: 'rocket', face: '🚀' }
]

export function MemoryMatchGame() {
  const deck = useMemo(() => createMemoryDeck(pairs), [])
  const [selected, setSelected] = useState<MemoryCard[]>([])
  const [matched, setMatched] = useState<string[]>([])
  const [moves, setMoves] = useState(0)
  const complete = matched.length === pairs.length
  const activeProfileId = useAppStore((state) => state.activeProfileId)

  useEffect(() => {
    if (complete && activeProfileId) void progressRepository.recordCompletion(activeProfileId, 'memory-match', 100)
  }, [complete, activeProfileId])

  function choose(card: MemoryCard) {
    if (matched.includes(card.pairId) || selected.some((item) => item.id === card.id)) return
    if (selected.length === 2) {
      setSelected([card])
      return
    }
    const next = [...selected, card]
    setSelected(next)
    if (next.length === 2) {
      setMoves((count) => count + 1)
      if (isMatchingPair(next[0], next[1])) {
        setMatched((current) => [...current, card.pairId])
        setSelected([])
      }
    }
  }

  function restart() {
    setSelected([])
    setMatched([])
    setMoves(0)
  }

  return <section className="memory-game" aria-label="Joc de memorie">
    <div className="game-toolbar"><div><span className="eyebrow">JOC DE ANTRENAMENT</span><h2>Găsește perechile!</h2></div><div className="move-counter"><strong>{moves}</strong><span>mutări</span></div></div>
    <p className="game-instructions">Atinge două cartonașe și descoperă imaginile identice.</p>
    <div className="memory-grid">
      {deck.map((card) => {
        const revealed = matched.includes(card.pairId) || selected.some((item) => item.id === card.id)
        return <button key={card.id} type="button" className={`memory-card ${revealed ? 'revealed' : ''} ${matched.includes(card.pairId) ? 'matched' : ''}`} onClick={() => choose(card)} aria-label={revealed ? `Imagine ${card.face}` : 'Descoperă cartonașul'} aria-pressed={revealed} disabled={matched.includes(card.pairId)}>
          <span>{revealed ? card.face : '✦'}</span>
        </button>
      })}
    </div>
    <div className="game-footer">
      <span aria-live="polite">{complete ? '🎉 Minunat! Ai găsit toate perechile!' : `Perechi găsite: ${matched.length} din ${pairs.length}`}</span>
      <button type="button" className="restart-button" onClick={restart}>↻ Reia jocul</button>
    </div>
  </section>
}
