// First batch of catalog activities (activityCatalog.ts), implemented on
// existing mechanics: tap-to-answer cards like Counting/Math, memory deck
// like MemoryMatchGame. Progress is recorded under the catalog id so stars
// derive through the existing rule; difficulty follows the active age
// category (Gabriel 3–4, David 5–6, Liana 8+). Feedback is warm, wrong
// answers never punish and never block progress.
import { useEffect, useMemo, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAppStore } from '../state/useAppStore'
import { progressRepository } from '../data/progressRepository'
import { playUiSound } from '../utils/sound'
import { activeAgeCategory } from '../domain/ageCategories'
import { GentleHint, useGentleDifficulty } from './useGentleDifficulty'

export function useEn() {
  const { i18n } = useTranslation()
  return i18n.resolvedLanguage?.startsWith('en') ?? false
}

/** Record completion once per mount, under the catalog activity id. */
export function useComplete(activityId: string) {
  const activeProfileId = useAppStore((s) => s.activeProfileId)
  const done = useRef(false)
  return (score = 100) => {
    if (done.current) return
    done.current = true
    if (activeProfileId) void progressRepository.recordCompletion(activeProfileId, activityId, score)
  }
}

export function CatalogCard({ eyebrow, title, icon, children }: { eyebrow: string; title: string; icon: string; children: React.ReactNode }) {
  return (
    <section className="learning-card catalog-card" aria-label={title}>
      <div className="learning-card-heading">
        <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
        <span className="learning-icon">{icon}</span>
      </div>
      {children}
    </section>
  )
}

export const praise = (en: boolean) => (en ? '🎉 Well done!' : '🎉 Bravo!')
export const tryAgain = (en: boolean) => (en ? 'Almost! Try another one. 💪' : 'Aproape! Mai încearcă o dată. 💪')

/* ---------------- Vânătoarea de Culori / Color Hunt (3–4) ---------------- */

type ColorItem = { emoji: string; color: string }
const colorRounds: Array<{ color: string; ro: string; en: string; hex: string; items: ColorItem[] }> = [
  { color: 'red', ro: 'roșii', en: 'red', hex: '#e5484d', items: [
    { emoji: '🍎', color: 'red' }, { emoji: '🍌', color: 'yellow' }, { emoji: '🍓', color: 'red' },
    { emoji: '🫐', color: 'blue' }, { emoji: '🍒', color: 'red' }, { emoji: '🍐', color: 'green' },
    { emoji: '🚙', color: 'blue' }, { emoji: '🌻', color: 'yellow' } ] },
  { color: 'blue', ro: 'albastre', en: 'blue', hex: '#3e7bfa', items: [
    { emoji: '🦋', color: 'blue' }, { emoji: '🍎', color: 'red' }, { emoji: '🐳', color: 'blue' },
    { emoji: '🍋', color: 'yellow' }, { emoji: '🧢', color: 'blue' }, { emoji: '🥦', color: 'green' },
    { emoji: '🍓', color: 'red' }, { emoji: '🌼', color: 'yellow' } ] },
  { color: 'yellow', ro: 'galbene', en: 'yellow', hex: '#f5b301', items: [
    { emoji: '🍋', color: 'yellow' }, { emoji: '🍇', color: 'purple' }, { emoji: '🌻', color: 'yellow' },
    { emoji: '🍏', color: 'green' }, { emoji: '⭐', color: 'yellow' }, { emoji: '🍒', color: 'red' },
    { emoji: '🦋', color: 'blue' }, { emoji: '🍌', color: 'yellow' } ] },
  { color: 'green', ro: 'verzi', en: 'green', hex: '#46a758', items: [
    { emoji: '🥦', color: 'green' }, { emoji: '🍎', color: 'red' }, { emoji: '🐸', color: 'green' },
    { emoji: '🍋', color: 'yellow' }, { emoji: '🍐', color: 'green' }, { emoji: '🫐', color: 'blue' },
    { emoji: '🍓', color: 'red' }, { emoji: '🌻', color: 'yellow' } ] }
]

export function ColorHuntActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const itemCount = category.id === 'early' ? 6 : 8
  const [round, setRound] = useState(0)
  const [found, setFound] = useState<number[]>([])
  const [feedback, setFeedback] = useState('')
  const complete = useComplete('color-hunt-3-4')
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const current = colorRounds[round % colorRounds.length]
  const items = current.items.slice(0, itemCount)
  const targetCount = items.filter((item) => item.color === current.color).length
  const finished = round >= colorRounds.length

  function tap(index: number) {
    if (finished || found.includes(index)) return
    if (items[index].color === current.color) {
      playUiSound(soundEnabled, 'success')
      const next = [...found, index]
      setFound(next)
      if (next.length >= targetCount) {
        if (round + 1 >= colorRounds.length) { complete(); setRound(round + 1); setFeedback(praise(en)) }
        else { setFeedback(praise(en)); setTimeout(() => { setRound(round + 1); setFound([]); setFeedback('') }, 900) }
      } else setFeedback(en ? 'Yes! Keep looking 👀' : 'Da! Mai caută 👀')
    } else {
      playUiSound(soundEnabled, 'tap')
      setFeedback(tryAgain(en))
    }
  }

  return (
    <CatalogCard eyebrow={en ? 'COLORS • AGES 3–4' : 'CULORI • 3–4 ANI'} title={en ? 'Color Hunt' : 'Vânătoarea de Culori'} icon="🎨">
      <p className="learning-description">
        {finished
          ? (en ? 'You found all the colors! 🌈' : 'Ai găsit toate culorile! 🌈')
          : en ? `Tap all the ${current.en} objects (${found.length}/${targetCount})` : `Atinge toate obiectele ${current.ro} (${found.length}/${targetCount})`}
      </p>
      {!finished && (
        <div className="catalog-grid">
          {items.map((item, index) => (
            <button key={index} type="button" className={`catalog-tile ${found.includes(index) ? 'found' : ''}`}
              style={found.includes(index) ? { borderColor: current.hex, background: `${current.hex}22` } : undefined}
              onClick={() => tap(index)} aria-label={`${item.emoji} ${item.color}`} aria-pressed={found.includes(index)}>
              {item.emoji}{found.includes(index) ? ' ✓' : ''}
            </button>
          ))}
        </div>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ---------------- Formele Fermecate / Magic Shapes (3–4) ---------------- */

const shapes = [
  { id: 'circle', glyph: '●', ro: 'cercul', en: 'the circle' },
  { id: 'square', glyph: '■', ro: 'pătratul', en: 'the square' },
  { id: 'triangle', glyph: '▲', ro: 'triunghiul', en: 'the triangle' },
  { id: 'star', glyph: '★', ro: 'steaua', en: 'the star' }
]
const shapeOrder = ['circle', 'triangle', 'square', 'star']

export function MagicShapesActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const optionCount = category.id === 'early' ? 3 : 4
  const [round, setRound] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [locked, setLocked] = useState(false)
  const complete = useComplete('magic-shapes-3-4')
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const finished = round >= shapeOrder.length
  const target = shapes.find((shape) => shape.id === shapeOrder[round % shapeOrder.length])!
  const options = useMemo(() => {
    const others = shapes.filter((shape) => shape.id !== target.id).slice(0, optionCount - 1)
    const all = [target, ...others]
    return all.sort((a, b) => (a.id.charCodeAt(0) + round) % 3 - (b.id.charCodeAt(0) + round) % 3)
  }, [target, optionCount, round])

  function choose(id: string) {
    if (finished || locked) return
    if (id === target.id) {
      playUiSound(soundEnabled, 'success')
      if (round + 1 >= shapeOrder.length) { complete(); setRound(round + 1); setFeedback(praise(en)) }
      else { setFeedback(praise(en)); setLocked(true); setTimeout(() => { setRound(round + 1); setFeedback(''); setLocked(false) }, 800) }
    } else {
      playUiSound(soundEnabled, 'tap')
      setFeedback(tryAgain(en))
    }
  }

  return (
    <CatalogCard eyebrow={en ? 'SHAPES • AGES 3–4' : 'FORME • 3–4 ANI'} title={en ? 'Magic Shapes' : 'Formele Fermecate'} icon="🔷">
      <p className="learning-description">
        {finished
          ? (en ? 'All shapes found their home! ✨' : 'Toate formele și-au găsit casa! ✨')
          : en ? `Tap ${target.en} to put it in its outline:` : `Atinge ${target.ro} ca să-l pui în contur:`}
      </p>
      {!finished && (
        <>
          <div className="catalog-outline" aria-hidden="true">{target.glyph}</div>
          <div className="catalog-grid">
            {options.map((shape) => (
              <button key={shape.id} type="button" className="catalog-tile shape-tile" onClick={() => choose(shape.id)}
                aria-label={en ? shape.en : shape.ro}>{shape.glyph}</button>
            ))}
          </div>
        </>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ---------------- Trenulețul Cifrelor / Number Train (3–4) ---------------- */

export function NumberTrainActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const counts = category.id === 'early' ? [3, 1, 5, 2, 4] : category.id === 'preschool' ? [4, 7, 2, 9, 5, 10] : [8, 3, 10, 6, 9, 4, 7]
  const [round, setRound] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [locked, setLocked] = useState(false)
  const complete = useComplete('number-train-3-4')
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const finished = round >= counts.length
  const count = counts[round % counts.length]
  const options = [...new Set([count, count + 1, Math.max(1, count - 1)])].sort((a, b) => a - b)

  function choose(value: number) {
    if (finished || locked) return
    if (value === count) {
      playUiSound(soundEnabled, 'success')
      if (round + 1 >= counts.length) { complete(); setRound(round + 1); setFeedback(praise(en)) }
      else { setFeedback(praise(en)); setLocked(true); setTimeout(() => { setRound(round + 1); setFeedback(''); setLocked(false) }, 800) }
    } else {
      playUiSound(soundEnabled, 'tap')
      setFeedback(en ? 'Count the fruit once more 🍎' : 'Numără fructele încă o dată 🍎')
    }
  }

  return (
    <CatalogCard eyebrow={en ? 'NUMBERS 1–10 • AGES 3–4' : 'CIFRE 1–10 • 3–4 ANI'} title={en ? 'Number Train' : 'Trenulețul Cifrelor'} icon="🚂">
      <p className="learning-description">
        {finished
          ? (en ? 'The train is ready to go! 🚂💨' : 'Trenulețul e gata de drum! 🚂💨')
          : en ? 'Count the fruit in the wagon and tap its number:' : 'Numără fructele din vagon și atinge cifra potrivită:'}
      </p>
      {!finished && (
        <>
          <div className="catalog-train" aria-label={en ? `${count} fruit` : `${count} fructe`}>
            <span className="catalog-loco">🚂</span>
            <span className="catalog-wagon">{'🍎'.repeat(count)}</span>
          </div>
          <div className="answer-options">
            {options.map((option) => (
              <button key={option} type="button" onClick={() => choose(option)}>{option}</button>
            ))}
          </div>
        </>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ---------------- Cu ce literă începe? / First Letter (5–6) ---------------- */

const firstLetterWords = {
  ro: [
    { emoji: '🍎', word: 'măr', options: ['M', 'P', 'S'] },
    { emoji: '🐶', word: 'câine', options: ['C', 'B', 'T'] },
    { emoji: '☀️', word: 'soare', options: ['S', 'M', 'L'] },
    { emoji: '🐱', word: 'pisică', options: ['P', 'C', 'R'] },
    { emoji: '🌙', word: 'lună', options: ['L', 'N', 'S'] },
    { emoji: '🚗', word: 'mașină', options: ['M', 'A', 'V'] }
  ],
  en: [
    { emoji: '🍎', word: 'apple', options: ['A', 'B', 'S'] },
    { emoji: '🐶', word: 'dog', options: ['D', 'C', 'T'] },
    { emoji: '☀️', word: 'sun', options: ['S', 'M', 'L'] },
    { emoji: '🐱', word: 'cat', options: ['C', 'P', 'R'] },
    { emoji: '🌙', word: 'moon', options: ['M', 'N', 'S'] },
    { emoji: '🚗', word: 'car', options: ['C', 'A', 'V'] }
  ]
}

export function FirstLetterActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const words = en ? firstLetterWords.en : firstLetterWords.ro
  const rounds = category.id === 'early' ? 4 : words.length
  const optionCount = category.id === 'early' ? 2 : 3
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [locked, setLocked] = useState(false)
  const complete = useComplete('first-letter-5-6')
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const finished = round >= rounds
  const current = words[round % words.length]
  const answer = current.options[0]
  const options = current.options.slice(0, optionCount).sort()

  function choose(letter: string) {
    if (finished || locked) return
    const right = letter === answer
    playUiSound(soundEnabled, right ? 'success' : 'tap')
    const nextScore = score + (right ? 1 : 0)
    if (right) setScore(nextScore)
    setFeedback(right ? praise(en) : (en ? `It starts with ${answer}. Keep going!` : `Începe cu ${answer}. Continuă!`))
    if (round + 1 >= rounds) { complete(Math.round((nextScore / rounds) * 100)); setRound(round + 1) }
    else setLocked(true); setTimeout(() => { setRound(round + 1); setFeedback(''); setLocked(false) }, 900)
  }

  return (
    <CatalogCard eyebrow={en ? 'LETTERS • AGES 5–6' : 'LITERE • 5–6 ANI'} title={en ? 'First Letter Match' : 'Cu ce literă începe?'} icon="🔤">
      <p className="learning-description">
        {finished
          ? (en ? `You knew ${score} of ${rounds} letters! 🌟` : `Ai știut ${score} din ${rounds} litere! 🌟`)
          : en ? 'Which letter does this word start with?' : 'Cu ce literă începe cuvântul?'}
      </p>
      {!finished && (
        <>
          <div className="catalog-word"><span className="catalog-word-emoji">{current.emoji}</span><strong>_ {current.word.slice(1)}</strong></div>
          <div className="answer-options">
            {options.map((letter) => (
              <button key={letter} type="button" onClick={() => choose(letter)}>{letter}</button>
            ))}
          </div>
        </>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ---------------- Memorie bilingvă / Bilingual Memory (5–6) ---------------- */

const bilingualPairs = [
  { id: 'dog', emoji: '🐶', ro: 'Câine', en: 'Dog' },
  { id: 'sun', emoji: '☀️', ro: 'Soare', en: 'Sun' },
  { id: 'apple', emoji: '🍎', ro: 'Măr', en: 'Apple' },
  { id: 'cat', emoji: '🐱', ro: 'Pisică', en: 'Cat' },
  { id: 'moon', emoji: '🌙', ro: 'Lună', en: 'Moon' },
  { id: 'flower', emoji: '🌼', ro: 'Floare', en: 'Flower' }
]

type BilingualCard = { key: string; pairId: string; label: string }

export function BilingualMemoryGame() {
  const en = useEn()
  const pairCount = activeAgeCategory().params.memoryPairs
  const deck = useMemo<BilingualCard[]>(() => {
    const cards = bilingualPairs.slice(0, pairCount).flatMap((pair) => [
      { key: `${pair.id}-ro`, pairId: pair.id, label: `${pair.emoji} ${pair.ro}` },
      { key: `${pair.id}-en`, pairId: pair.id, label: `${pair.emoji} ${pair.en}` }
    ])
    // Deterministic interleave so RO and EN cards are not neighbours.
    return cards.sort((a, b) => (a.key.charCodeAt(0) * 7 + a.key.length) % 5 - (b.key.charCodeAt(0) * 7 + b.key.length) % 5)
  }, [pairCount])
  const [selected, setSelected] = useState<BilingualCard[]>([])
  const [matched, setMatched] = useState<string[]>([])
  const [moves, setMoves] = useState(0)
  const complete = useComplete('classic-memory-bilingual-5-6')
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const finished = matched.length === pairCount

  useEffect(() => { if (finished) complete() }, [finished, complete])

  function choose(card: BilingualCard) {
    if (matched.includes(card.pairId) || selected.some((item) => item.key === card.key)) return
    if (selected.length === 2) { setSelected([card]); return }
    const next = [...selected, card]
    setSelected(next)
    if (next.length === 2) {
      setMoves((count) => count + 1)
      if (next[0].pairId === next[1].pairId) {
        playUiSound(soundEnabled, 'success')
        setMatched((current) => [...current, card.pairId])
        setSelected([])
      }
    }
  }

  return (
    <section className="memory-game" aria-label={en ? 'Bilingual memory' : 'Memorie bilingvă'}>
      <div className="game-toolbar">
        <div><span className="eyebrow">{en ? 'MEMORY • RO ↔ EN' : 'MEMORIE • RO ↔ EN'}</span><h2>{en ? 'Bilingual Memory' : 'Memorie bilingvă'}</h2></div>
        <div className="move-counter"><strong>{moves}</strong><span>{en ? 'moves' : 'mutări'}</span></div>
      </div>
      <p className="game-instructions">{en ? 'Match each Romanian word with its English twin!' : 'Potrivește fiecare cuvânt românesc cu perechea lui în engleză!'}</p>
      <div className="memory-grid">
        {deck.map((card) => {
          const revealed = matched.includes(card.pairId) || selected.some((item) => item.key === card.key)
          return (
            <button key={card.key} type="button" className={`memory-card bilingual-card ${revealed ? 'revealed' : ''} ${matched.includes(card.pairId) ? 'matched' : ''}`}
              onClick={() => choose(card)} aria-label={revealed ? card.label : (en ? 'Hidden card' : 'Carte ascunsă')}
              aria-pressed={revealed} disabled={matched.includes(card.pairId)}>
              <span>{revealed ? card.label : '✦'}</span>
            </button>
          )
        })}
      </div>
      <div className="game-footer">
        <span aria-live="polite">{finished ? `🎉 ${en ? 'All pairs found!' : 'Toate perechile găsite!'}` : (en ? `Pairs found: ${matched.length}/${pairCount}` : `Perechi găsite: ${matched.length}/${pairCount}`)}</span>
        <button type="button" className="restart-button" onClick={() => { setSelected([]); setMatched([]); setMoves(0) }}>↻ {en ? 'Restart' : 'Din nou'}</button>
      </div>
    </section>
  )
}

/* ---------------- Provocarea Înmulțirii / Times Table (Liana 8+) ---------------- */

export function TimesTableActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const tables = category.id === 'early' ? [2, 5] : category.id === 'preschool' ? [2, 3, 4, 5] : [2, 3, 4, 5, 6, 7, 8, 9, 10]
  const questions = useMemo(() => Array.from({ length: 10 }, (_, i) => {
    const a = tables[i % tables.length]
    const b = ((i * 3) % 9) + 2
    return { a, b, answer: a * b }
  }), [tables])
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [timerOn, setTimerOn] = useState(false)
  const [seconds, setSeconds] = useState(0)
  const [locked, setLocked] = useState(false)
  const complete = useComplete('times-table-7-10')
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const noTimer = useAppStore((s) => s.noTimer)
  const gentle = useGentleDifficulty()
  const finished = round >= questions.length
  const current = questions[round % questions.length]
  const allOptions = [...new Set([current.answer, current.answer + current.a, Math.max(1, current.answer - current.a)])].sort((x, y) => x - y)
  const options = gentle.options(allOptions, current.answer)

  useEffect(() => {
    if (!timerOn || noTimer || finished) return
    const id = setInterval(() => setSeconds((value) => value + 1), 1000)
    return () => clearInterval(id)
  }, [timerOn, noTimer, finished])

  function choose(value: number) {
    if (finished || locked) return
    const right = value === current.answer
    gentle.record(right)
    playUiSound(soundEnabled, right ? 'success' : 'tap')
    const nextScore = score + (right ? 1 : 0)
    if (right) setScore(nextScore)
    setFeedback(right ? praise(en) : (en ? `${current.a} × ${current.b} = ${current.answer}. Next one!` : `${current.a} × ${current.b} = ${current.answer}. Următoarea!`))
    if (round + 1 >= questions.length) { complete(Math.round((nextScore / questions.length) * 100)); setRound(round + 1) }
    else setLocked(true); setTimeout(() => { setRound(round + 1); setFeedback(''); setLocked(false) }, 900)
  }

  return (
    <CatalogCard eyebrow={en ? 'MATH • TIMES TABLES' : 'MATEMATICĂ • TABLA ÎNMULȚIRII'} title={en ? 'Times Table Sprint' : 'Provocarea Înmulțirii'} icon="✖️">
      <p className="learning-description">
        {finished
          ? (en ? `You solved ${score} of ${questions.length}! ⭐` : `Ai rezolvat ${score} din ${questions.length}! ⭐`)
          : `${en ? 'Question' : 'Întrebarea'} ${round + 1}/${questions.length} • ${en ? 'Correct' : 'Corecte'}: ${score}`}
      </p>
      {!noTimer && (<label className="catalog-timer">
        <input type="checkbox" checked={timerOn} onChange={(event) => { setTimerOn(event.target.checked); setSeconds(0) }} />
        {en ? `Optional timer${timerOn ? ` — ${seconds}s` : ''} (no stress!)` : `Cronometru opțional${timerOn ? ` — ${seconds}s` : ''} (fără stres!)`}
      </label>)}
      {!finished && (
        <>
          <div className="catalog-equation">{current.a} × {current.b} = ?</div>
          <div className="answer-options">
            {options.map((option) => (
              <button key={option} type="button" onClick={() => choose(option)}>{option}</button>
            ))}
          </div>
        </>
      )}
      {gentle.hint && !finished && <GentleHint en={en} />}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ---------------- Harta României / Romania Explorer (Liana 8+) ---------------- */

const romaniaQuestions = [
  { city: 'Craiova', region: 'Oltenia', options: ['Oltenia', 'Moldova', 'Banat'] },
  { city: 'Iași', region: 'Moldova', options: ['Moldova', 'Oltenia', 'Dobrogea'] },
  { city: 'Cluj-Napoca', region: 'Transilvania', options: ['Transilvania', 'Muntenia', 'Crișana'] },
  { city: 'București', region: 'Muntenia', options: ['Muntenia', 'Maramureș', 'Banat'] },
  { city: 'Constanța', region: 'Dobrogea', options: ['Dobrogea', 'Moldova', 'Oltenia'] },
  { city: 'Timișoara', region: 'Banat', options: ['Banat', 'Transilvania', 'Dobrogea'] },
  { city: 'Oradea', region: 'Crișana', options: ['Crișana', 'Muntenia', 'Moldova'] },
  { city: 'Baia Mare', region: 'Maramureș', options: ['Maramureș', 'Oltenia', 'Banat'] }
]

export function RomaniaMapActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const rounds = category.id === 'early' ? 4 : category.id === 'preschool' ? 6 : romaniaQuestions.length
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [locked, setLocked] = useState(false)
  const complete = useComplete('romania-map-7-10')
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const finished = round >= rounds
  const current = romaniaQuestions[round % romaniaQuestions.length]
  const options = [...current.options].sort()

  function choose(region: string) {
    if (finished || locked) return
    const right = region === current.region
    playUiSound(soundEnabled, right ? 'success' : 'tap')
    const nextScore = score + (right ? 1 : 0)
    if (right) setScore(nextScore)
    setFeedback(right ? praise(en) : (en ? `${current.city} is in ${current.region}.` : `${current.city} este în ${current.region}.`))
    if (round + 1 >= rounds) { complete(Math.round((nextScore / rounds) * 100)); setRound(round + 1) }
    else setLocked(true); setTimeout(() => { setRound(round + 1); setFeedback(''); setLocked(false) }, 1000)
  }

  return (
    <CatalogCard eyebrow={en ? 'GEOGRAPHY • ROMANIA' : 'GEOGRAFIE • ROMÂNIA'} title={en ? 'Romania Explorer' : 'Harta României'} icon="🗺️">
      <p className="learning-description">
        {finished
          ? (en ? `You knew ${score} of ${rounds} regions! 🇷🇴` : `Ai știut ${score} din ${rounds} regiuni! 🇷🇴`)
          : en ? `In which historical region is ${current.city}?` : `În ce regiune istorică se află orașul ${current.city}?`}
      </p>
      {!finished && (
        <div className="answer-options">
          {options.map((region) => (
            <button key={region} type="button" onClick={() => choose(region)}>{region}</button>
          ))}
        </div>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ---------------- Sistemul Solar / Solar System (Liana 8+) ---------------- */

const planets = [
  { id: 'mercury', ro: 'Mercur', en: 'Mercury', factRo: 'Mercur este cea mai apropiată planetă de Soare.', factEn: 'Mercury is the closest planet to the Sun.' },
  { id: 'venus', ro: 'Venus', en: 'Venus', factRo: 'Venus este cea mai fierbinte planetă.', factEn: 'Venus is the hottest planet.' },
  { id: 'earth', ro: 'Pământ', en: 'Earth', factRo: 'Pământul este casa noastră albastră.', factEn: 'Earth is our blue home.' },
  { id: 'mars', ro: 'Marte', en: 'Mars', factRo: 'Marte este numită planeta roșie.', factEn: 'Mars is called the red planet.' },
  { id: 'jupiter', ro: 'Jupiter', en: 'Jupiter', factRo: 'Jupiter este cea mai mare planetă.', factEn: 'Jupiter is the largest planet.' },
  { id: 'saturn', ro: 'Saturn', en: 'Saturn', factRo: 'Saturn are inele strălucitoare.', factEn: 'Saturn has shining rings.' },
  { id: 'uranus', ro: 'Uranus', en: 'Uranus', factRo: 'Uranus se rotește pe o parte.', factEn: 'Uranus spins on its side.' },
  { id: 'neptune', ro: 'Neptun', en: 'Neptune', factRo: 'Neptun este cea mai îndepărtată planetă.', factEn: 'Neptune is the farthest planet.' }
]

export function SolarSystemActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const total = category.id === 'early' ? 4 : category.id === 'preschool' ? 6 : planets.length
  const [placed, setPlaced] = useState<string[]>([])
  const [feedback, setFeedback] = useState('')
  const complete = useComplete('solar-system-7-10')
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const finished = placed.length >= total
  const shuffled = useMemo(
    () => planets.slice(0, total).slice().sort((a, b) => (a.id.charCodeAt(0) * 3) % 7 - (b.id.charCodeAt(0) * 3) % 7),
    [total]
  )

  function choose(id: string) {
    if (finished || placed.includes(id)) return
    const expected = planets[placed.length]
    if (id === expected.id) {
      playUiSound(soundEnabled, 'success')
      const next = [...placed, id]
      setPlaced(next)
      setFeedback(en ? expected.factEn : expected.factRo)
      if (next.length >= total) complete()
    } else {
      playUiSound(soundEnabled, 'tap')
      setFeedback(en ? `Not yet — think which planet comes after ${placed.length ? planets[placed.length - 1].en : 'the Sun'} ☀️` : `Încă nu — gândește-te ce planetă vine după ${placed.length ? planets[placed.length - 1].ro : 'Soare'} ☀️`)
    }
  }

  return (
    <CatalogCard eyebrow={en ? 'SCIENCE • SPACE' : 'ȘTIINȚE • SPAȚIU'} title={en ? 'Solar System Builder' : 'Sistemul Solar'} icon="🪐">
      <p className="learning-description">
        {finished
          ? (en ? 'The solar system is complete! 🚀' : 'Sistemul solar e complet! 🚀')
          : en ? 'Tap the planets in order, starting from the Sun:' : 'Atinge planetele în ordine, începând de la Soare:'}
      </p>
      <div className="catalog-orbit" aria-live="polite">
        <span>☀️</span>
        {placed.map((id) => <span key={id} className="catalog-placed">🪐 {en ? planets.find((p) => p.id === id)!.en : planets.find((p) => p.id === id)!.ro}</span>)}
      </div>
      {!finished && (
        <div className="catalog-grid">
          {shuffled.filter((planet) => !placed.includes(planet.id)).map((planet) => (
            <button key={planet.id} type="button" className="catalog-tile planet-tile" onClick={() => choose(planet.id)}>
              🪐 {en ? planet.en : planet.ro}
            </button>
          ))}
        </div>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}
