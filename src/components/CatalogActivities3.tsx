// Third batch of catalog activities (activityCatalog.ts): bridge sequence,
// guided creative (rainbow finger paint, house from shapes), fractions,
// kids sudoku, logic scale, sower parable, cave story, castle enigma.
// Progress is recorded under the catalog id; difficulty follows the active
// age category (Gabriel 3–4, David 5–6, Liana 8+). Feedback is warm, wrong
// answers never punish and never block progress.
import { useRef, useState } from 'react'
import { useAppStore } from '../state/useAppStore'
import { playUiSound } from '../utils/sound'
import { activeAgeCategory } from '../domain/ageCategories'
import { CatalogCard, praise, tryAgain, useComplete, useEn } from './CatalogActivities'

function useSound() {
  return useAppStore((s) => s.soundEnabled)
}

/* ------------- Podul Cifrelor / Bridge of Numbers (aventuri 5–6) ------------- */

type BridgeRound = { planks: Array<number | null>; answer: number; options: number[]; descending?: boolean }
const bridgeRoundsByCategory: Record<string, BridgeRound[]> = {
  early: [
    { planks: [0, 1, null, 3, 4], answer: 2, options: [2, 5, 1] },
    { planks: [2, 3, 4, null, 6], answer: 5, options: [4, 5, 7] },
    { planks: [5, null, 7, 8, 9], answer: 6, options: [6, 4, 10] }
  ],
  preschool: [
    { planks: [7, 8, null, 10, 11], answer: 9, options: [9, 6, 12] },
    { planks: [12, null, 14, 15, 16], answer: 13, options: [11, 13, 17] },
    { planks: [20, 19, null, 17, 16], answer: 18, options: [15, 18, 21], descending: true },
    { planks: [15, 14, 13, null, 11], answer: 12, options: [12, 10, 16], descending: true }
  ],
  primary: [
    { planks: [3, 6, null, 12, 15], answer: 9, options: [8, 9, 10] },
    { planks: [20, 18, null, 14, 12], answer: 16, options: [15, 16, 17], descending: true },
    { planks: [0, 5, 10, null, 20], answer: 15, options: [12, 15, 18] },
    { planks: [18, 15, 12, null, 6], answer: 9, options: [8, 9, 11], descending: true },
    { planks: [4, 8, 12, null, 20], answer: 16, options: [14, 16, 18] }
  ]
}

export function BridgeOfNumbersActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const rounds = bridgeRoundsByCategory[category.id]
  const [round, setRound] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)
  const complete = useComplete('bridge-of-numbers-5-6')
  const soundEnabled = useSound()
  const finished = round >= rounds.length
  const current = rounds[Math.min(round, rounds.length - 1)]

  function choose(option: number) {
    if (finished || busy) return
    if (option === current.answer) {
      playUiSound(soundEnabled, 'success')
      setBusy(true)
      setFeedback(praise(en))
      setTimeout(() => {
        if (round + 1 >= rounds.length) complete()
        setRound(round + 1); setFeedback(''); setBusy(false)
      }, 900)
    } else {
      playUiSound(soundEnabled, 'tap')
      setFeedback(tryAgain(en))
    }
  }

  return (
    <CatalogCard eyebrow={en ? 'ADVENTURE • AGES 5–6' : 'AVENTURĂ • 5–6 ANI'} title={en ? 'Mission: Bridge of Numbers' : 'Misiunea: Podul Cifrelor'} icon="🌉">
      <p className="learning-description">
        {finished
          ? (en ? 'The bridge is repaired! You crossed the river! 🏆' : 'Podul e reparat! Ai traversat râul! 🏆')
          : en
            ? `Repair the missing plank: which number comes ${current.descending ? 'going down' : 'going up'}? (${round + 1}/${rounds.length})`
            : `Repară scândura lipsă: ce număr urmează ${current.descending ? 'descrescător' : 'crescător'}? (${round + 1}/${rounds.length})`}
      </p>
      {!finished && (
        <>
          <div className="catalog-bridge" aria-label={en ? 'Bridge planks' : 'Scândurile podului'}>
            <span aria-hidden="true">🏞️</span>
            {current.planks.map((plank, index) => (
              <span key={index} className={`catalog-plank ${plank === null ? 'missing' : ''}`}>{plank === null ? '?' : plank}</span>
            ))}
            <span aria-hidden="true">🌳</span>
          </div>
          <div className="answer-options">
            {current.options.map((option) => (
              <button key={option} type="button" onClick={() => choose(option)}>{option}</button>
            ))}
          </div>
        </>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Pictură cu Degetul: Curcubeul (atelier 3–4) ------------- */

const rainbowBands = [
  { id: 'red', ro: 'roșu', en: 'red', hex: '#e5484d' },
  { id: 'orange', ro: 'portocaliu', en: 'orange', hex: '#f76b15' },
  { id: 'yellow', ro: 'galben', en: 'yellow', hex: '#f5b301' },
  { id: 'green', ro: 'verde', en: 'green', hex: '#46a758' },
  { id: 'blue', ro: 'albastru', en: 'blue', hex: '#3e7bfa' }
]

export function RainbowPaintActivity() {
  const en = useEn()
  const [brush, setBrush] = useState(rainbowBands[0])
  const [painted, setPainted] = useState<Record<string, string>>({})
  const [feedback, setFeedback] = useState('')
  const complete = useComplete('finger-paint-rainbow-3-4')
  const soundEnabled = useSound()
  const svgRef = useRef<SVGSVGElement>(null)
  const doneCount = Object.keys(painted).length
  const finished = doneCount >= rainbowBands.length

  function paint(bandId: string) {
    if (painted[bandId] === brush.hex) return
    playUiSound(soundEnabled, 'tap')
    const next = { ...painted, [bandId]: brush.hex }
    setPainted(next)
    if (Object.keys(next).length >= rainbowBands.length) {
      complete()
      setFeedback(en ? '🎉 What a beautiful rainbow!' : '🎉 Ce curcubeu frumos!')
    } else {
      setFeedback(en ? `${Object.keys(next).length}/5 bands painted 🌈` : `${Object.keys(next).length}/5 benzi pictate 🌈`)
    }
  }

  function save() {
    const svg = svgRef.current
    if (!svg) return
    const source = new XMLSerializer().serializeToString(svg)
    const url = URL.createObjectURL(new Blob([source], { type: 'image/svg+xml;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url; link.download = 'curcubeul-meu.svg'; link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <CatalogCard eyebrow={en ? 'CREATIVE • AGES 3–4' : 'ATELIER • 3–4 ANI'} title={en ? 'Finger Paint: Rainbow' : 'Pictură cu Degetul: Curcubeul'} icon="🌈">
      <p className="learning-description">
        {finished
          ? (en ? 'Your rainbow shines! Save it if you like. 🌈' : 'Curcubeul tău strălucește! Salvează-l dacă vrei. 🌈')
          : en ? 'Pick a big brush, then tap a band to paint it.' : 'Alege o pensulă mare, apoi atinge o bandă ca s-o pictezi.'}
      </p>
      <div className="catalog-brushes" role="group" aria-label={en ? 'Brushes' : 'Pensule'}>
        {rainbowBands.map((band) => (
          <button key={band.id} type="button" className={`catalog-brush ${brush.id === band.id ? 'selected' : ''}`}
            style={{ background: band.hex }} aria-label={en ? `Brush ${band.en}` : `Pensulă ${band.ro}`}
            aria-pressed={brush.id === band.id} onClick={() => setBrush(band)}>🖌️</button>
        ))}
      </div>
      <svg ref={svgRef} className="catalog-rainbow" viewBox="0 0 300 170" role="img" aria-label={en ? 'Rainbow to paint' : 'Curcubeu de pictat'}>
        <rect width="300" height="170" rx="16" fill="#eaf6ff" />
        {rainbowBands.map((band, index) => {
          const r = 130 - index * 22
          return (
            <path key={band.id} d={`M ${150 - r} 155 A ${r} ${r} 0 0 1 ${150 + r} 155`}
              fill="none" stroke={painted[band.id] ?? '#ffffff'} strokeWidth="20" strokeLinecap="round"
              style={{ cursor: 'pointer' }} onClick={() => paint(band.id)}>
              <title>{en ? `Band ${index + 1}` : `Banda ${index + 1}`}</title>
            </path>
          )
        })}
        <text x="18" y="162" fontSize="30">☁️</text>
        <text x="248" y="162" fontSize="30">☁️</text>
      </svg>
      <div className="catalog-band-buttons">
        {rainbowBands.map((band, index) => (
          <button key={band.id} type="button" onClick={() => paint(band.id)}>
            {en ? `Paint band ${index + 1}` : `Pictează banda ${index + 1}`}{painted[band.id] ? ' ✓' : ''}
          </button>
        ))}
      </div>
      {finished && <button type="button" className="learning-action" onClick={save}>{en ? 'Save my rainbow ↓' : 'Salvează curcubeul ↓'}</button>}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Construiește o Casă din Forme (atelier 5–6) ------------- */

const housePieces = [
  { id: 'walls', shape: '⬜', ro: 'pătratul pentru pereți', en: 'the square for the walls' },
  { id: 'roof', shape: '🔺', ro: 'triunghiul pentru acoperiș', en: 'the triangle for the roof' },
  { id: 'door', shape: '▯', ro: 'dreptunghiul pentru ușă', en: 'the rectangle for the door' },
  { id: 'window', shape: '▭', ro: 'dreptunghiul pentru fereastră', en: 'the rectangle for the window' },
  { id: 'sun', shape: '⭕', ro: 'cercul pentru soare', en: 'the circle for the sun' }
]

export function HouseFromShapesActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const pieces = category.id === 'early' ? housePieces.slice(0, 3) : housePieces
  const [placed, setPlaced] = useState<string[]>([])
  const [feedback, setFeedback] = useState('')
  const complete = useComplete('house-from-shapes-5-6')
  const soundEnabled = useSound()
  const svgRef = useRef<SVGSVGElement>(null)
  const nextPiece = pieces[placed.length]
  const finished = !nextPiece
  // Palette order is shuffled deterministically so the next piece is not first.
  const palette = [...pieces].sort((a, b) => a.id.localeCompare(b.id))

  function place(pieceId: string) {
    if (finished || placed.includes(pieceId)) return
    if (pieceId === nextPiece.id) {
      playUiSound(soundEnabled, 'success')
      const next = [...placed, pieceId]
      setPlaced(next)
      if (next.length >= pieces.length) {
        complete()
        setFeedback(en ? '🎉 Your house is ready!' : '🎉 Casa ta e gata!')
      } else setFeedback(praise(en))
    } else {
      playUiSound(soundEnabled, 'tap')
      setFeedback(en ? `Almost! First we need ${nextPiece.en}.` : `Aproape! Mai întâi ne trebuie ${nextPiece.ro}.`)
    }
  }

  function save() {
    const svg = svgRef.current
    if (!svg) return
    const source = new XMLSerializer().serializeToString(svg)
    const url = URL.createObjectURL(new Blob([source], { type: 'image/svg+xml;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url; link.download = 'casa-mea.svg'; link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <CatalogCard eyebrow={en ? 'CREATIVE • AGES 5–6' : 'ATELIER • 5–6 ANI'} title={en ? 'Build a House from Shapes' : 'Construiește o Casă din Forme'} icon="🏠">
      <p className="learning-description">
        {finished
          ? (en ? 'A square, a triangle, rectangles and a circle — a whole house! 🏠' : 'Un pătrat, un triunghi, dreptunghiuri și un cerc — o casă întreagă! 🏠')
          : en ? `Tap ${nextPiece.en} (${placed.length + 1}/${pieces.length})` : `Atinge ${nextPiece.ro} (${placed.length + 1}/${pieces.length})`}
      </p>
      <svg ref={svgRef} className="catalog-house" viewBox="0 0 300 220" role="img" aria-label={en ? 'House being built' : 'Casă în construcție'}>
        <rect width="300" height="220" rx="16" fill="#eaf6ff" />
        <rect y="185" width="300" height="35" fill="#b7e4c7" />
        {placed.includes('sun') && <circle cx="258" cy="38" r="22" fill="#ffd43b" stroke="#f5b301" strokeWidth="4" />}
        {placed.includes('walls') && <rect x="95" y="105" width="110" height="82" fill="#ffe8cc" stroke="#b08968" strokeWidth="4" />}
        {placed.includes('roof') && <polygon points="82,108 150,45 218,108" fill="#e5484d" stroke="#c23338" strokeWidth="4" />}
        {placed.includes('door') && <rect x="138" y="140" width="26" height="47" fill="#8d5a2b" stroke="#6f4518" strokeWidth="3" />}
        {placed.includes('window') && <rect x="108" y="122" width="30" height="24" fill="#a5d8ff" stroke="#3e7bfa" strokeWidth="3" />}
      </svg>
      {!finished && (
        <div className="catalog-grid">
          {palette.map((piece) => (
            <button key={piece.id} type="button" className={`catalog-tile ${placed.includes(piece.id) ? 'found' : ''}`}
              disabled={placed.includes(piece.id)} onClick={() => place(piece.id)}
              aria-label={en ? piece.en : piece.ro}>{piece.shape}{placed.includes(piece.id) ? ' ✓' : ''}</button>
          ))}
        </div>
      )}
      {finished && <button type="button" className="learning-action" onClick={save}>{en ? 'Save my house ↓' : 'Salvează casa ↓'}</button>}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Pizza Fracțiilor / Fraction Pizza (Liana 8+) ------------- */

type PizzaRound = { slices: number; shade: number; label: string; noteRo?: string; noteEn?: string }
const pizzaRounds: PizzaRound[] = [
  { slices: 2, shade: 1, label: '1/2' },
  { slices: 4, shade: 1, label: '1/4' },
  { slices: 4, shade: 3, label: '3/4' },
  { slices: 4, shade: 2, label: '2/4', noteRo: '2/4 este la fel cu 1/2 — jumătate de pizza!', noteEn: '2/4 is the same as 1/2 — half a pizza!' },
  { slices: 6, shade: 3, label: '3/6', noteRo: '3/6 este tot o jumătate!', noteEn: '3/6 is also a half!' },
  { slices: 8, shade: 6, label: '6/8', noteRo: '6/8 este la fel cu 3/4!', noteEn: '6/8 is the same as 3/4!' }
]

function wedgePath(cx: number, cy: number, r: number, start: number, end: number) {
  const p = (angle: number) => `${cx + r * Math.cos(angle)} ${cy + r * Math.sin(angle)}`
  return `M ${cx} ${cy} L ${p(start)} A ${r} ${r} 0 0 1 ${p(end)} Z`
}

export function FractionPizzaActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const rounds = category.id === 'early' ? pizzaRounds.slice(0, 2) : category.id === 'preschool' ? pizzaRounds.slice(0, 4) : pizzaRounds
  const [round, setRound] = useState(0)
  const [shaded, setShaded] = useState<number[]>([])
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)
  const complete = useComplete('fraction-pizza-7-10')
  const soundEnabled = useSound()
  const finished = round >= rounds.length
  const current = rounds[Math.min(round, rounds.length - 1)]

  function toggle(index: number) {
    if (finished || busy) return
    playUiSound(soundEnabled, 'tap')
    setShaded((currentShaded) => currentShaded.includes(index) ? currentShaded.filter((i) => i !== index) : [...currentShaded, index])
    setFeedback('')
  }

  function check() {
    if (finished || busy) return
    if (shaded.length === current.shade) {
      playUiSound(soundEnabled, 'success')
      setBusy(true)
      const note = en ? current.noteEn : current.noteRo
      setFeedback(note ? `${praise(en)} ${note}` : praise(en))
      setTimeout(() => {
        if (round + 1 >= rounds.length) complete()
        setRound(round + 1); setShaded([]); setFeedback(''); setBusy(false)
      }, 1400)
    } else {
      playUiSound(soundEnabled, 'tap')
      setFeedback(en
        ? `You shaded ${shaded.length} of ${current.slices}. ${current.label} means ${current.shade} slice${current.shade > 1 ? 's' : ''}. Try again! 💪`
        : `Ai colorat ${shaded.length} din ${current.slices}. ${current.label} înseamnă ${current.shade} ${current.shade > 1 ? 'felii' : 'felie'}. Mai încearcă! 💪`)
    }
  }

  return (
    <CatalogCard eyebrow={en ? 'FRACTIONS • AGES 8+' : 'FRACȚII • 8+ ANI'} title={en ? 'Fraction Pizza' : 'Pizza Fracțiilor'} icon="🍕">
      <p className="learning-description">
        {finished
          ? (en ? 'You mastered pizza fractions! 🍕🏆' : 'Ai stăpânit fracțiile cu pizza! 🍕🏆')
          : en
            ? `The pizza is cut into ${current.slices}. Tap slices to shade ${current.label} (${round + 1}/${rounds.length})`
            : `Pizza e tăiată în ${current.slices}. Atinge feliile ca să colorezi ${current.label} (${round + 1}/${rounds.length})`}
      </p>
      {!finished && (
        <>
          <svg className="catalog-pizza" viewBox="0 0 220 220" role="img" aria-label={en ? 'Pizza slices' : 'Feliile de pizza'}>
            {Array.from({ length: current.slices }, (_, index) => {
              const start = (index / current.slices) * Math.PI * 2 - Math.PI / 2
              const end = ((index + 1) / current.slices) * Math.PI * 2 - Math.PI / 2
              return (
                <path key={index} d={wedgePath(110, 110, 100, start, end)}
                  fill={shaded.includes(index) ? '#ffa94d' : '#ffe8cc'} stroke="#d9480f" strokeWidth="3"
                  style={{ cursor: 'pointer' }} onClick={() => toggle(index)}>
                  <title>{en ? `Slice ${index + 1}` : `Felia ${index + 1}`}</title>
                </path>
              )
            })}
          </svg>
          <div className="catalog-band-buttons">
            {Array.from({ length: current.slices }, (_, index) => (
              <button key={index} type="button" aria-pressed={shaded.includes(index)} onClick={() => toggle(index)}>
                {en ? `Slice ${index + 1}` : `Felia ${index + 1}`}{shaded.includes(index) ? ' 🍕' : ''}
              </button>
            ))}
          </div>
          <button type="button" className="learning-action" onClick={check}>{en ? 'Check ✓' : 'Verifică ✓'}</button>
        </>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Sudoku pentru Copii / Kids Sudoku (Liana 8+) ------------- */

// Deterministic puzzles: solution grids with some cells blanked (0 = blank).
const sudoku4 = {
  size: 4, symbols: ['🍎', '🍌', '🍇', '🍓'],
  solution: [0, 1, 2, 3, 2, 3, 0, 1, 1, 0, 3, 2, 3, 2, 1, 0],
  blanks: [1, 6, 9, 14, 3, 12]
}
const sudoku6 = {
  size: 6, symbols: ['1', '2', '3', '4', '5', '6'],
  solution: [
    0, 1, 2, 3, 4, 5,
    3, 4, 5, 0, 1, 2,
    1, 2, 0, 4, 5, 3,
    4, 5, 3, 1, 2, 0,
    2, 0, 1, 5, 3, 4,
    5, 3, 4, 2, 0, 1
  ],
  blanks: [0, 7, 14, 21, 28, 35, 5, 16, 27, 10, 25, 32]
}

export function KidsSudokuGame() {
  const en = useEn()
  const category = activeAgeCategory()
  const [hard, setHard] = useState(category.id === 'primary')
  const puzzle = hard ? sudoku6 : sudoku4
  const [values, setValues] = useState<Record<number, number>>({})
  const [selected, setSelected] = useState<number | null>(null)
  const [feedback, setFeedback] = useState('')
  const complete = useComplete('kids-sudoku-7-10')
  const soundEnabled = useSound()
  const filledCount = puzzle.blanks.filter((cell) => values[cell] !== undefined).length
  const finished = filledCount >= puzzle.blanks.length && puzzle.blanks.every((cell) => values[cell] === puzzle.solution[cell])

  function switchSize(nextHard: boolean) {
    setHard(nextHard); setValues({}); setSelected(null); setFeedback('')
  }

  function place(symbol: number) {
    if (selected === null || finished) return
    playUiSound(soundEnabled, 'tap')
    const next = { ...values, [selected]: symbol }
    setValues(next)
    const allFilled = puzzle.blanks.every((cell) => next[cell] !== undefined)
    if (allFilled && puzzle.blanks.every((cell) => next[cell] === puzzle.solution[cell])) {
      complete()
      setFeedback(en ? '🎉 Sudoku solved! No repeats anywhere!' : '🎉 Sudoku rezolvat! Nicio repetare nicăieri!')
    } else if (allFilled) {
      setFeedback(en ? 'All cells are full, but something repeats. Check rows and columns! 💪' : 'Toate căsuțele sunt pline, dar ceva se repetă. Verifică rândurile și coloanele! 💪')
    } else {
      setFeedback('')
    }
  }

  return (
    <CatalogCard eyebrow={en ? 'LOGIC • AGES 8+' : 'LOGICĂ • 8+ ANI'} title={en ? 'Kids Sudoku' : 'Sudoku pentru Copii'} icon="🧩">
      <p className="learning-description">
        {finished
          ? (en ? 'Bravo, logic master! 🧩🏆' : 'Bravo, maistru al logicii! 🧩🏆')
          : en
            ? `Tap an empty cell, then a ${hard ? 'number' : 'fruit'}. Each row and column needs every ${hard ? 'number' : 'fruit'} once. (${filledCount}/${puzzle.blanks.length})`
            : `Atinge o căsuță goală, apoi ${hard ? 'o cifră' : 'un fruct'}. Fiecare rând și coloană are ${hard ? 'fiecare cifră' : 'fiecare fruct'} o singură dată. (${filledCount}/${puzzle.blanks.length})`}
      </p>
      <div className="game-selector">
        <button type="button" className={!hard ? 'selected' : ''} aria-pressed={!hard} onClick={() => switchSize(false)}>🍎 4×4</button>
        <button type="button" className={hard ? 'selected' : ''} aria-pressed={hard} onClick={() => switchSize(true)}>🔢 6×6</button>
      </div>
      <div className="catalog-sudoku" style={{ gridTemplateColumns: `repeat(${puzzle.size}, minmax(0, 1fr))` }} role="grid" aria-label="Sudoku">
        {puzzle.solution.map((solution, cell) => {
          const isBlank = puzzle.blanks.includes(cell)
          const value = isBlank ? values[cell] : solution
          return (
            <button key={cell} type="button" role="gridcell"
              className={`catalog-sudoku-cell ${isBlank ? 'blank' : 'given'} ${selected === cell ? 'selected' : ''}`}
              disabled={!isBlank} aria-pressed={selected === cell}
              aria-label={`${en ? 'Cell' : 'Căsuța'} ${cell + 1}${value !== undefined ? ` ${puzzle.symbols[value]}` : ''}`}
              onClick={() => setSelected(cell)}>
              {value !== undefined ? puzzle.symbols[value] : '·'}
            </button>
          )
        })}
      </div>
      {!finished && (
        <div className="catalog-band-buttons" role="group" aria-label={en ? 'Symbols' : 'Simboluri'}>
          {puzzle.symbols.map((symbol, index) => (
            <button key={symbol} type="button" onClick={() => place(index)}>{symbol}</button>
          ))}
        </div>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Balanța Logică / Logic Scale (Liana 8+) ------------- */

type ScaleRound = { ro: string; en: string; options: number[]; answer: number; unitRo: string; unitEn: string }
const scaleRounds: ScaleRound[] = [
  { ro: '1 măr = 2 pere și 1 pară = 3 nuci. Câte nuci cântărește un măr?', en: '1 apple = 2 pears and 1 pear = 3 nuts. How many nuts does an apple weigh?', options: [5, 6, 9], answer: 6, unitRo: 'nuci', unitEn: 'nuts' },
  { ro: '1 portocală = 3 căpșune și 1 căpșună = 2 afine. Câte afine e o portocală?', en: '1 orange = 3 strawberries and 1 strawberry = 2 blueberries. How many blueberries is an orange?', options: [5, 6, 8], answer: 6, unitRo: 'afine', unitEn: 'blueberries' },
  { ro: '1 pepene = 4 mere și 1 măr = 2 pere. Câte pere e un pepene?', en: '1 melon = 4 apples and 1 apple = 2 pears. How many pears is a melon?', options: [6, 8, 10], answer: 8, unitRo: 'pere', unitEn: 'pears' },
  { ro: '2 banane = 6 căpșune. Câte căpșune e o banană?', en: '2 bananas = 6 strawberries. How many strawberries is one banana?', options: [2, 3, 4], answer: 3, unitRo: 'căpșune', unitEn: 'strawberries' },
  { ro: '1 dovleac = 3 pepeni, 1 pepene = 2 mere, 1 măr = 2 nuci. Câte nuci e un dovleac?', en: '1 pumpkin = 3 melons, 1 melon = 2 apples, 1 apple = 2 nuts. How many nuts is a pumpkin?', options: [8, 10, 12], answer: 12, unitRo: 'nuci', unitEn: 'nuts' }
]

export function LogicScaleGame() {
  const en = useEn()
  const category = activeAgeCategory()
  const rounds = category.id === 'early' ? scaleRounds.slice(0, 2) : category.id === 'preschool' ? scaleRounds.slice(0, 4) : scaleRounds
  const [round, setRound] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)
  const complete = useComplete('logic-scale-7-10')
  const soundEnabled = useSound()
  const finished = round >= rounds.length
  const current = rounds[Math.min(round, rounds.length - 1)]

  function choose(option: number) {
    if (finished || busy) return
    if (option === current.answer) {
      playUiSound(soundEnabled, 'success')
      setBusy(true)
      setFeedback(praise(en))
      setTimeout(() => {
        if (round + 1 >= rounds.length) complete()
        setRound(round + 1); setFeedback(''); setBusy(false)
      }, 900)
    } else {
      playUiSound(soundEnabled, 'tap')
      setFeedback(en ? 'Almost! Follow the chain step by step. ⚖️' : 'Aproape! Urmează lanțul pas cu pas. ⚖️')
    }
  }

  return (
    <CatalogCard eyebrow={en ? 'LOGIC • AGES 8+' : 'LOGICĂ • 8+ ANI'} title={en ? 'Logic Scale' : 'Balanța Logică'} icon="⚖️">
      <p className="learning-description">
        {finished
          ? (en ? 'The scale is balanced! Great deduction! ⚖️🏆' : 'Balanța e echilibrată! Deducție grozavă! ⚖️🏆')
          : `${en ? current.en : current.ro} (${round + 1}/${rounds.length})`}
      </p>
      {!finished && (
        <div className="answer-options">
          {current.options.map((option) => (
            <button key={option} type="button" onClick={() => choose(option)}>{option} {en ? current.unitEn : current.unitRo}</button>
          ))}
        </div>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Pilda Semănătorului (credință, Liana 8+) ------------- */

const sowerSteps = [
  { emoji: '🌱', ro: 'Un semănător a aruncat semințe. Unele au căzut pe drum, altele între spini, iar altele în pământ bun. Semințele sunt ca vorbele bune din inima noastră.', en: 'A sower scattered seeds. Some fell on the path, some among thorns, and some on good soil. The seeds are like good words in our hearts.',
    choices: [{ ro: 'Ce ajută sămânța să crească? 🌿', en: 'What helps the seed grow? 🌿', next: 1 }] },
  { emoji: '💧', ro: 'Pământul bun primește sămânța cu răbdare: o udăm, o îngrijim și așteptăm. Așa cresc și obiceiurile bune: cititul, ajutorul, sinceritatea.', en: 'Good soil receives the seed with patience: we water it, care for it and wait. Good habits grow the same way: reading, helping, honesty.',
    choices: [
      { ro: 'Ud planta în fiecare zi 💧', en: 'Water the plant every day 💧', next: 2 },
      { ro: 'O las între spini 🌵', en: 'Leave it among thorns 🌵', next: 3 }
    ] },
  { emoji: '🌻', ro: 'Planta a crescut mare și frumoasă și a făcut semințe noi pentru alții. Așa e și inima bună: crește și dăruiește mai departe.', en: 'The plant grew tall and beautiful and made new seeds for others. A good heart is like that: it grows and gives onward.',
    choices: [{ ro: 'Ce obicei bun îngrijesc eu? 💛', en: 'Which good habit do I care for? 💛', next: 4 }] },
  { emoji: '🌵', ro: 'Între spini, planta nu are loc să crească. Spinii sunt graba, supărarea și uitarea. Le putem îndepărta cu răbdare și ajutor.', en: 'Among thorns, the plant has no room to grow. The thorns are hurry, anger and forgetting. We can remove them with patience and help.',
    choices: [{ ro: 'Îndepărtez spinii cu grijă 🧤', en: 'Remove the thorns carefully 🧤', next: 2 }] },
  { emoji: '💛', ro: 'Alege un obicei bun pentru săptămâna aceasta: să citesc zilnic, să ajut pe cineva, să spun adevărul. Îngrijește-l ca pe o plantă! Sfârșit. 🌟', en: 'Choose a good habit for this week: read daily, help someone, tell the truth. Care for it like a plant! The end. 🌟' }
]

export function SowerParableActivity() {
  const en = useEn()
  const [step, setStep] = useState(0)
  const complete = useComplete('sower-parable-7-10')
  const soundEnabled = useSound()
  const current = sowerSteps[step]
  const isEnd = !current.choices?.length

  function choose(next: number) {
    playUiSound(soundEnabled, 'tap')
    setStep(next)
    if (!sowerSteps[next].choices?.length) complete()
  }

  return (
    <CatalogCard eyebrow={en ? 'FAITH • AGES 8+' : 'CREDINȚĂ • 8+ ANI'} title={en ? 'The Parable of the Sower for Children' : 'Pilda Semănătorului pe Înțelesul Copiilor'} icon="🌱">
      <div className="story-art" aria-hidden="true">{current.emoji}</div>
      <p>{en ? current.en : current.ro}</p>
      <div className="story-choices">
        {current.choices?.map((choice) => (
          <button key={choice.next + choice.ro} type="button" className="story-choice" onClick={() => choose(choice.next)}>
            {en ? choice.en : choice.ro}<span>→</span>
          </button>
        ))}
        {isEnd && <button type="button" className="learning-action" onClick={() => setStep(0)}>↻ {en ? 'Read again' : 'Citește din nou'}</button>}
      </div>
    </CatalogCard>
  )
}

/* ------------- Expediția în Peșteră (poveste, Liana 8+) ------------- */

const caveSteps = [
  { emoji: '🎒', ro: 'Echipa Aventurio pornește spre Peștera Stelelor. Ce iei în rucsac pentru întuneric și orientare?', en: 'Team Aventurio heads to the Cave of Stars. What do you pack for darkness and direction?',
    choices: [
      { ro: 'Lanternă, busolă și apă 🔦', en: 'Flashlight, compass and water 🔦', next: 1 },
      { ro: 'Doar bomboane 🍬', en: 'Only candies 🍬', next: 2 }
    ] },
  { emoji: '🔦', ro: 'Cu lanterna aprinsă, pereții strălucesc. Deasupra atârnă stalactite — formațiuni de piatră crescute încet, picătură cu picătură, mii de ani.', en: 'With the flashlight on, the walls sparkle. Above hang stalactites — stone formations grown slowly, drop by drop, over thousands of years.',
    choices: [{ ro: 'Privește stalactitele cu grijă 👀', en: 'Look at the stalactites carefully 👀', next: 3 }] },
  { emoji: '🍬', ro: 'Fără lanternă e prea întuneric și nesigur. Un explorator adevărat se pregătește întâi!', en: 'Without a flashlight it is too dark and unsafe. A real explorer prepares first!',
    choices: [{ ro: 'Înapoi după echipament 🎒', en: 'Go back for equipment 🎒', next: 0 }] },
  { emoji: '🧭', ro: 'La răscruce sunt două tuneluri. Busola arată nordul spre tunelul cu aer proaspăt, iar harta spune că ieșirea e spre nord.', en: 'At the crossroads there are two tunnels. The compass points north toward the tunnel with fresh air, and the map says the exit is north.',
    choices: [
      { ro: 'Urmează busola spre nord 🧭', en: 'Follow the compass north 🧭', next: 4 },
      { ro: 'Alege tunelul întunecat 🌑', en: 'Choose the dark tunnel 🌑', next: 5 }
    ] },
  { emoji: '🌟', ro: 'Tunelul de nord duce la o sală cu cristale strălucitoare, ca stelele! Echipa notează descoperirea și iese în siguranță, la lumină. Sfârșit. 🌟', en: 'The north tunnel leads to a hall of shining crystals, like stars! The team notes the discovery and exits safely into the light. The end. 🌟' },
  { emoji: '🌑', ro: 'Tunelul întunecat se înfundă. Fără panică: busola și harta ne arată drumul înapoi la răscruce.', en: 'The dark tunnel is a dead end. No panic: the compass and map show the way back to the crossroads.',
    choices: [{ ro: 'Înapoi la răscruce 🧭', en: 'Back to the crossroads 🧭', next: 3 }] }
]

export function CaveExpeditionStory() {
  const en = useEn()
  const [step, setStep] = useState(0)
  const complete = useComplete('cave-expedition-7-10')
  const soundEnabled = useSound()
  const current = caveSteps[step]
  const isEnd = !current.choices?.length

  function choose(next: number) {
    playUiSound(soundEnabled, 'tap')
    setStep(next)
    if (!caveSteps[next].choices?.length) complete()
  }

  return (
    <article className="story-book catalog-story" aria-label={en ? 'The Cave Expedition' : 'Expediția în Peșteră'}>
      <div className="story-art" aria-hidden="true">{current.emoji}</div>
      <span className="eyebrow">{en ? 'STORY • AGES 8+' : 'POVESTE • 8+ ANI'}</span>
      <h2>{en ? 'The Cave Expedition' : 'Expediția în Peșteră'}</h2>
      <p>{en ? current.en : current.ro}</p>
      <div className="story-choices">
        {current.choices?.map((choice) => (
          <button key={choice.next + choice.ro} type="button" className="story-choice" onClick={() => choose(choice.next)}>
            {en ? choice.en : choice.ro}<span>→</span>
          </button>
        ))}
        {isEnd && <button type="button" className="learning-action" onClick={() => setStep(0)}>↻ {en ? 'Read again' : 'Citește din nou'}</button>}
      </div>
    </article>
  )
}

/* ------------- Enigma Castelului (aventuri, Liana 8+) ------------- */

type CastleRoom = { icon: string; ro: string; en: string; optionsRo: string[]; optionsEn: string[]; answer: number }
const castleRooms: CastleRoom[] = [
  { icon: '🔢', ro: 'Camera Numerelor: cât fac 7 × 8?', en: 'Number Room: what is 7 × 8?', optionsRo: ['54', '56', '64'], optionsEn: ['54', '56', '64'], answer: 1 },
  { icon: '📖', ro: 'Camera Cuvintelor: care e antonimul lui „mare”?', en: 'Word Room: what is the opposite of "big"?', optionsRo: ['mic', 'înalt', 'greu'], optionsEn: ['small', 'tall', 'heavy'], answer: 0 },
  { icon: '🗺️', ro: 'Camera Hărților: în ce regiune istorică e Craiova?', en: 'Map Room: in which historical region is Craiova?', optionsRo: ['Moldova', 'Oltenia', 'Dobrogea'], optionsEn: ['Moldova', 'Oltenia', 'Dobrogea'], answer: 1 },
  { icon: '🧩', ro: 'Camera Logicii: ce urmează în șirul 2, 4, 8, 16, …?', en: 'Logic Room: what comes next in 2, 4, 8, 16, …?', optionsRo: ['20', '24', '32'], optionsEn: ['20', '24', '32'], answer: 2 },
  { icon: '🌍', ro: 'Camera Traducerilor: cum se spune „stea” în engleză?', en: 'Translation Room: how do you say "stea" in English?', optionsRo: ['moon', 'star', 'sun'], optionsEn: ['moon', 'star', 'sun'], answer: 1 }
]

export function CastleEnigmaActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const rooms = category.id === 'early' ? castleRooms.slice(0, 3) : castleRooms
  const [room, setRoom] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)
  const complete = useComplete('castle-enigma-7-10')
  const soundEnabled = useSound()
  const finished = room >= rooms.length
  const current = rooms[Math.min(room, rooms.length - 1)]

  function choose(index: number) {
    if (finished || busy) return
    if (index === current.answer) {
      playUiSound(soundEnabled, 'success')
      setBusy(true)
      setFeedback(en ? '🔓 The door opens!' : '🔓 Ușa se deschide!')
      setTimeout(() => {
        if (room + 1 >= rooms.length) complete()
        setRoom(room + 1); setFeedback(''); setBusy(false)
      }, 900)
    } else {
      playUiSound(soundEnabled, 'tap')
      setFeedback(en ? 'The lock rattles… try another key! 🗝️' : 'Lacătul zdrăngăne… încearcă altă cheie! 🗝️')
    }
  }

  return (
    <CatalogCard eyebrow={en ? 'ADVENTURE • AGES 8+' : 'AVENTURĂ • 8+ ANI'} title={en ? 'Mission: Castle Enigma' : 'Misiunea: Enigma Castelului'} icon="🏰">
      <p className="learning-description">
        {finished
          ? (en ? 'You solved the Castle Enigma and found the treasure of knowledge! 🏰🏆' : 'Ai rezolvat Enigma Castelului și ai găsit comoara cunoașterii! 🏰🏆')
          : `${current.icon} ${en ? current.en : current.ro} (${en ? 'room' : 'camera'} ${room + 1}/${rooms.length})`}
      </p>
      {!finished && (
        <div className="answer-options">
          {(en ? current.optionsEn : current.optionsRo).map((option, index) => (
            <button key={option} type="button" onClick={() => choose(index)}>{option}</button>
          ))}
        </div>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}
