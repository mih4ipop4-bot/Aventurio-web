// Fifth catalog batch: the whole 11–12 track (Maieștrii Aventurii,
// guide Liana 8+). Progress is recorded under the catalog id; difficulty
// follows the active age category (Gabriel 3–4 gets a gentle short
// variant where it makes sense, David 5–6 a medium one, Liana 8+ the
// full track). Feedback is warm, wrong answers never punish.
import { useRef, useState } from 'react'
import { useAppStore } from '../state/useAppStore'
import { playUiSound } from '../utils/sound'
import { activeAgeCategory, limitOptions } from '../domain/ageCategories'
import { CatalogCard, praise, tryAgain, useComplete, useEn } from './CatalogActivities'

function useSound() {
  return useAppStore((s) => s.soundEnabled)
}

/** Round count by category: Gabriel short, David medium, Liana full. */
function useRounds(full: number) {
  const category = activeAgeCategory()
  return category.id === 'early' ? Math.min(2, full) : category.id === 'preschool' ? Math.min(4, full) : full
}

type QuizRound = { qRo: string; qEn: string; optionsRo: string[]; optionsEn: string[]; answer: number }

/** Shared warm quiz flow: wrong answers retry, score softens with mistakes. */
function QuizFlow({ rounds, activityId, doneRo, doneEn, visual }: {
  rounds: QuizRound[]; activityId: string; doneRo: string; doneEn: string
  visual?: (round: number) => React.ReactNode
}) {
  const en = useEn()
  const count = useRounds(rounds.length)
  const [round, setRound] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)
  const complete = useComplete(activityId)
  const soundEnabled = useSound()
  const finished = round >= count
  const current = rounds[Math.min(round, count - 1)]

  function choose(option: number) {
    if (finished || busy) return
    if (option === current.answer) {
      playUiSound(soundEnabled, 'success')
      setBusy(true); setFeedback(praise(en))
      setTimeout(() => {
        if (round + 1 >= count) complete(Math.max(60, 100 - mistakes * 10))
        setRound(round + 1); setFeedback(''); setBusy(false)
      }, 900)
    } else {
      playUiSound(soundEnabled, 'tap')
      setMistakes(mistakes + 1); setFeedback(tryAgain(en))
    }
  }

  if (finished) return <p className="learning-description">{en ? doneEn : doneRo}</p>
  return (
    <>
      <p className="learning-description">
        {en ? `Round ${round + 1}/${count}. ` : `Runda ${round + 1}/${count}. `}
        <strong>{en ? current.qEn : current.qRo}</strong>
      </p>
      {visual?.(round)}
      <div className="answer-options">
        {limitOptions(
          (en ? current.optionsEn : current.optionsRo).map((_, index) => index),
          current.answer,
          activeAgeCategory().id === 'early' ? 2 : activeAgeCategory().id === 'preschool' ? 3 : 99,
        ).map((index) => (
          <button key={index} type="button" onClick={() => choose(index)}>{(en ? current.optionsEn : current.optionsRo)[index]}</button>
        ))}
      </div>
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </>
  )
}

/* ------------- Calculatorul de Procente / Percent Quest ------------- */

const percentRounds: QuizRound[] = [
  { qRo: 'Un rucsac costă 120 lei și are 25% reducere. Cât plătești?', qEn: 'A backpack costs 120 lei with 25% off. How much do you pay?', optionsRo: ['90 lei', '95 lei', '100 lei'], optionsEn: ['90 lei', '95 lei', '100 lei'], answer: 0 },
  { qRo: 'Cât este 10% din 80?', qEn: 'What is 10% of 80?', optionsRo: ['8', '10', '18'], optionsEn: ['8', '10', '18'], answer: 0 },
  { qRo: 'O carte de 50 lei are 50% reducere. Cât plătești?', qEn: 'A 50 lei book is 50% off. How much do you pay?', optionsRo: ['40 lei', '25 lei', '5 lei'], optionsEn: ['40 lei', '25 lei', '5 lei'], answer: 1 },
  { qRo: 'Cât este 20% din 150?', qEn: 'What is 20% of 150?', optionsRo: ['20', '25', '30'], optionsEn: ['20', '25', '30'], answer: 2 },
  { qRo: 'Pantofi de 200 lei, reducere 30%. Cât economisești?', qEn: 'Shoes cost 200 lei, 30% off. How much do you save?', optionsRo: ['30 lei', '60 lei', '140 lei'], optionsEn: ['30 lei', '60 lei', '140 lei'], answer: 1 },
  { qRo: 'Ai citit 75% dintr-o carte de 200 de pagini. Câte pagini ai citit?', qEn: 'You read 75% of a 200-page book. How many pages is that?', optionsRo: ['125', '150', '175'], optionsEn: ['125', '150', '175'], answer: 1 }
]

export function PercentQuestActivity() {
  const en = useEn()
  return (
    <CatalogCard eyebrow={en ? 'MATH • AGES 8+' : 'MATEMATICĂ • 8+ ANI'} title={en ? 'Percent Quest' : 'Calculatorul de Procente & Reduceri'} icon="🏷️">
      <QuizFlow rounds={percentRounds} activityId="percent-quest-11-12"
        doneRo="Ai stăpânit procentele și reducerile, maestre al cumpărăturilor! 🏆"
        doneEn="You mastered percents and discounts, shopping master! 🏆" />
    </CatalogCard>
  )
}

/* ------------- Arhitectul: Arie și Perimetru / Blueprint Math ------------- */

const blueprintRounds: Array<QuizRound & { w: number; h: number }> = [
  { w: 4, h: 3, qRo: 'Grădina are 4 m lungime și 3 m lățime. Care este aria (suprafața)?', qEn: 'The garden is 4 m long and 3 m wide. What is its area?', optionsRo: ['7 m²', '12 m²', '14 m²'], optionsEn: ['7 m²', '12 m²', '14 m²'], answer: 1 },
  { w: 4, h: 3, qRo: 'Aceeași grădină 4×3 m: cât gard îți trebuie de jur împrejur (perimetrul)?', qEn: 'Same 4×3 m garden: how much fence goes around it (perimeter)?', optionsRo: ['12 m', '14 m', '24 m'], optionsEn: ['12 m', '14 m', '24 m'], answer: 1 },
  { w: 5, h: 5, qRo: 'Un pătrat de joacă are latura de 5 m. Care este aria?', qEn: 'A square playground has sides of 5 m. What is its area?', optionsRo: ['20 m²', '25 m²', '10 m²'], optionsEn: ['20 m²', '25 m²', '10 m²'], answer: 1 },
  { w: 6, h: 2, qRo: 'O alee dreptunghiulară 6×2 m: care este perimetrul?', qEn: 'A rectangular path is 6×2 m: what is its perimeter?', optionsRo: ['12 m', '16 m', '8 m'], optionsEn: ['12 m', '16 m', '8 m'], answer: 1 },
  { w: 7, h: 4, qRo: 'Grădina mare are 7×4 m. Care este aria?', qEn: 'The big garden is 7×4 m. What is its area?', optionsRo: ['22 m²', '28 m²', '11 m²'], optionsEn: ['22 m²', '28 m²', '11 m²'], answer: 1 },
  { w: 7, h: 4, qRo: 'Și perimetrul grădinii de 7×4 m?', qEn: 'And the perimeter of the 7×4 m garden?', optionsRo: ['22 m', '28 m', '18 m'], optionsEn: ['22 m', '28 m', '18 m'], answer: 0 }
]

export function BlueprintMathActivity() {
  const en = useEn()
  return (
    <CatalogCard eyebrow={en ? 'MATH • AGES 8+' : 'MATEMATICĂ • 8+ ANI'} title={en ? 'Blueprint Math: Area and Perimeter' : 'Arhitectul: Arie și Perimetru'} icon="📐">
      <QuizFlow rounds={blueprintRounds} activityId="blueprint-math-11-12"
        doneRo="Grădina e măsurată perfect, arhitectule! 🏆"
        doneEn="The garden is measured perfectly, architect! 🏆"
        visual={(round) => {
          const { w, h } = blueprintRounds[Math.min(round, blueprintRounds.length - 1)]
          return (
            <svg className="catalog-blueprint" viewBox="0 0 300 190" role="img"
              aria-label={en ? `Garden ${w} by ${h} meters` : `Grădină de ${w} pe ${h} metri`}>
              <rect width="300" height="190" rx="14" fill="#eaf4ff" />
              {Array.from({ length: h }, (_, r) => Array.from({ length: w }, (_, c) => (
                <rect key={`${r}-${c}`} x={70 + c * 24} y={30 + r * 24} width="22" height="22" rx="3"
                  fill="#b7e1a8" stroke="#46a758" strokeWidth="1.5" />
              )))}
              <text x={70 + (w * 24) / 2} y="22" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#274b73">{w} m</text>
              <text x="58" y={42 + (h * 24) / 2} textAnchor="middle" fontSize="14" fontWeight="bold" fill="#274b73">{h} m</text>
              <text x="150" y="182" textAnchor="middle" fontSize="13" fill="#274b73">🌻 {en ? 'each square = 1 m²' : 'fiecare pătrat = 1 m²'}</text>
            </svg>
          )
        }} />
    </CatalogCard>
  )
}

/* ------------- Gramatica în Acțiune / Grammar Arena ------------- */

const grammarRounds: QuizRound[] = [
  { qRo: 'În propoziția „Fata citește o carte”, ce parte de vorbire este „citește”?', qEn: 'In “The girl reads a book”, what part of speech is “reads”?', optionsRo: ['Substantiv', 'Verb', 'Adjectiv'], optionsEn: ['Noun', 'Verb', 'Adjective'], answer: 1 },
  { qRo: 'Ce parte de vorbire este „frumoasă” în „floare frumoasă”?', qEn: 'What part of speech is “beautiful” in “beautiful flower”?', optionsRo: ['Adjectiv', 'Pronume', 'Verb'], optionsEn: ['Adjective', 'Pronoun', 'Verb'], answer: 0 },
  { qRo: 'Alege forma corectă: „Yesterday I ___ football.”', qEn: 'Choose the correct form: “Yesterday I ___ football.”', optionsRo: ['play', 'played', 'am playing'], optionsEn: ['play', 'played', 'am playing'], answer: 1 },
  { qRo: 'Ce parte de vorbire este „ea” în „Ea aleargă”?', qEn: 'What part of speech is “she” in “She runs”?', optionsRo: ['Substantiv', 'Adjectiv', 'Pronume'], optionsEn: ['Noun', 'Adjective', 'Pronoun'], answer: 2 },
  { qRo: 'Alege forma corectă: „Look! It ___ now.”', qEn: 'Choose the correct form: “Look! It ___ now.”', optionsRo: ['rains', 'rained', 'is raining'], optionsEn: ['rains', 'rained', 'is raining'], answer: 2 },
  { qRo: 'În „Câinele mare doarme”, ce parte de vorbire este „câinele”?', qEn: 'In “The big dog sleeps”, what part of speech is “dog”?', optionsRo: ['Verb', 'Substantiv', 'Pronume'], optionsEn: ['Verb', 'Noun', 'Pronoun'], answer: 1 }
]

export function GrammarArenaActivity() {
  const en = useEn()
  return (
    <CatalogCard eyebrow={en ? 'LANGUAGE • AGES 8+' : 'LIMBĂ • 8+ ANI'} title={en ? 'Grammar Arena' : 'Gramatica în Acțiune'} icon="🏟️">
      <QuizFlow rounds={grammarRounds} activityId="grammar-arena-11-12"
        doneRo="Campion al gramaticii, în română și engleză! 🏆"
        doneEn="Grammar champion, in Romanian and English! 🏆" />
    </CatalogCard>
  )
}

/* ------------- Circuitul Electric Simplu / Circuit Sandbox ------------- */

export function CircuitSandboxActivity() {
  const en = useEn()
  const [battery, setBattery] = useState(false)
  const [wire, setWire] = useState(false)
  const [switchOn, setSwitchOn] = useState(false)
  const [material, setMaterial] = useState<'none' | 'copper' | 'wood'>('none')
  const [feedback, setFeedback] = useState('')
  const complete = useComplete('circuit-sandbox-11-12')
  const soundEnabled = useSound()
  const lit = battery && wire && switchOn && material === 'copper'
  const closed = battery && wire && switchOn && material !== 'none'

  function toggle(setter: (v: boolean) => void, value: boolean) {
    playUiSound(soundEnabled, 'tap')
    setter(!value)
    setFeedback('')
  }
  function chooseMaterial(next: 'copper' | 'wood') {
    playUiSound(soundEnabled, next === 'copper' ? 'success' : 'tap')
    setMaterial(next)
    if (battery && wire && switchOn && next === 'copper') {
      complete()
      setFeedback(en ? '💡 The bulb lights up! The circuit is closed and copper conducts electricity.' : '💡 Becul s-a aprins! Circuitul e închis, iar cuprul conduce electricitatea.')
    } else if (next === 'wood') {
      setFeedback(en ? 'Wood is an insulator — electricity cannot pass. Try copper! 🪵' : 'Lemnul este izolator — electricitatea nu trece. Încearcă cuprul! 🪵')
    } else {
      setFeedback(en ? 'Copper conducts! Now close the whole circuit. 🔌' : 'Cuprul conduce! Acum închide tot circuitul. 🔌')
    }
  }

  const part = (on: boolean, labelRo: string, labelEn: string, icon: string, onClick: () => void) => (
    <button type="button" className={`catalog-tile ${on ? 'catalog-tile-on' : ''}`} aria-pressed={on} onClick={onClick}>
      {icon} {en ? labelEn : labelRo} {on ? '✓' : ''}
    </button>
  )

  return (
    <CatalogCard eyebrow={en ? 'SCIENCE • AGES 8+' : 'ȘTIINȚE • 8+ ANI'} title={en ? 'Circuit Sandbox' : 'Circuitul Electric Simplu'} icon="🔌">
      <p className="learning-description">
        {en
          ? 'Build the circuit: battery + wires + switch ON + a conducting material. Make the bulb shine!'
          : 'Construiește circuitul: baterie + fire + întrerupător PORNIT + un material conductor. Aprinde becul!'}
      </p>
      <div className="catalog-lab" aria-label={en ? (lit ? 'Bulb is lit' : 'Bulb is off') : (lit ? 'Becul este aprins' : 'Becul este stins')}>
        <span className="catalog-lab-icon">{lit ? '💡' : '🔦'}</span>
        <strong>{lit
          ? (en ? 'Closed circuit — the bulb shines!' : 'Circuit închis — becul strălucește!')
          : closed
            ? (en ? 'Closed, but the material blocks the current.' : 'Închis, dar materialul blochează curentul.')
            : (en ? 'Open circuit — no light yet.' : 'Circuit deschis — încă nu e lumină.')}</strong>
      </div>
      <div className="catalog-grid">
        {part(battery, 'Baterie', 'Battery', '🔋', () => toggle(setBattery, battery))}
        {part(wire, 'Fire', 'Wires', '〰️', () => toggle(setWire, wire))}
        {part(switchOn, 'Întrerupător pornit', 'Switch ON', '🎚️', () => toggle(setSwitchOn, switchOn))}
      </div>
      <p className="learning-description">{en ? 'Bridge the gap with a material:' : 'Acoperă golul cu un material:'}</p>
      <div className="answer-options">
        <button type="button" aria-pressed={material === 'copper'} onClick={() => chooseMaterial('copper')}>
          {en ? 'Copper wire' : 'Fir de cupru'} {material === 'copper' ? '✓' : ''}
        </button>
        <button type="button" aria-pressed={material === 'wood'} onClick={() => chooseMaterial('wood')}>
          {en ? 'Wooden stick' : 'Bețișor de lemn'} {material === 'wood' ? '✓' : ''}
        </button>
      </div>
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Continentele și Capitalele / World Capitals ------------- */

type CapitalRound = { countryRo: string; countryEn: string; continentRo: string; continentEn: string; flag: string; optionsRo: string[]; optionsEn: string[]; answer: number }
const capitalRounds: CapitalRound[] = [
  { countryRo: 'România', countryEn: 'Romania', continentRo: 'Europa', continentEn: 'Europe', flag: '🇷🇴', optionsRo: ['București', 'Budapesta', 'Sofia'], optionsEn: ['Bucharest', 'Budapest', 'Sofia'], answer: 0 },
  { countryRo: 'Franța', countryEn: 'France', continentRo: 'Europa', continentEn: 'Europe', flag: '🇫🇷', optionsRo: ['Londra', 'Paris', 'Roma'], optionsEn: ['London', 'Paris', 'Rome'], answer: 1 },
  { countryRo: 'Japonia', countryEn: 'Japan', continentRo: 'Asia', continentEn: 'Asia', flag: '🇯🇵', optionsRo: ['Beijing', 'Seul', 'Tokyo'], optionsEn: ['Beijing', 'Seoul', 'Tokyo'], answer: 2 },
  { countryRo: 'Egipt', countryEn: 'Egypt', continentRo: 'Africa', continentEn: 'Africa', flag: '🇪🇬', optionsRo: ['Cairo', 'Nairobi', 'Tunis'], optionsEn: ['Cairo', 'Nairobi', 'Tunis'], answer: 0 },
  { countryRo: 'Brazilia', countryEn: 'Brazil', continentRo: 'America de Sud', continentEn: 'South America', flag: '🇧🇷', optionsRo: ['Lima', 'Brasília', 'Bogotá'], optionsEn: ['Lima', 'Brasília', 'Bogotá'], answer: 1 },
  { countryRo: 'Australia', countryEn: 'Australia', continentRo: 'Oceania', continentEn: 'Oceania', flag: '🇦🇺', optionsRo: ['Sydney', 'Perth', 'Canberra'], optionsEn: ['Sydney', 'Perth', 'Canberra'], answer: 2 }
]

export function WorldCapitalsActivity() {
  const en = useEn()
  const count = useRounds(capitalRounds.length)
  const [round, setRound] = useState(0)
  const [hints, setHints] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)
  const complete = useComplete('world-capitals-11-12')
  const soundEnabled = useSound()
  const finished = round >= count
  const current = capitalRounds[Math.min(round, count - 1)]
  const capital = (en ? current.optionsEn : current.optionsRo)[current.answer]

  function choose(option: number) {
    if (finished || busy) return
    if (option === current.answer) {
      playUiSound(soundEnabled, 'success')
      setBusy(true); setFeedback(praise(en))
      setTimeout(() => {
        if (round + 1 >= count) complete(Math.max(60, 100 - mistakes * 10))
        setRound(round + 1); setHints(0); setFeedback(''); setBusy(false)
      }, 900)
    } else {
      playUiSound(soundEnabled, 'tap')
      setMistakes(mistakes + 1); setFeedback(tryAgain(en))
    }
  }

  return (
    <CatalogCard eyebrow={en ? 'GEOGRAPHY • AGES 8+' : 'GEOGRAFIE • 8+ ANI'} title={en ? 'World Capitals Challenge' : 'Continentele și Capitalele'} icon="🌍">
      {finished ? (
        <p className="learning-description">{en ? 'You travelled the world capitals like a true explorer! 🏆' : 'Ai călătorit prin capitalele lumii ca un adevărat explorator! 🏆'}</p>
      ) : (
        <>
          <p className="learning-description">
            {en
              ? `Round ${round + 1}/${count}. What is the capital of ${current.countryEn}? Ask for hints if you need them!`
              : `Runda ${round + 1}/${count}. Care este capitala țării ${current.countryRo}? Cere indicii dacă ai nevoie!`}
          </p>
          <div className="catalog-word-chips" aria-label={en ? 'Hints' : 'Indicii'}>
            {hints >= 1 && <span className="catalog-placed">🌐 {en ? current.continentEn : current.continentRo}</span>}
            {hints >= 2 && <span className="catalog-placed">{current.flag} {en ? 'flag' : 'steag'}</span>}
            {hints >= 3 && <span className="catalog-placed">🔤 {en ? `starts with “${capital[0]}”` : `începe cu „${capital[0]}”`}</span>}
          </div>
          {hints < 3 && (
            <button type="button" className="learning-action" onClick={() => { playUiSound(soundEnabled, 'tap'); setHints(hints + 1) }}>
              {en ? '💡 Give me a hint' : '💡 Dă-mi un indiciu'}
            </button>
          )}
          <div className="answer-options">
            {limitOptions(
              (en ? current.optionsEn : current.optionsRo).map((_, index) => index),
              current.answer,
              activeAgeCategory().id === 'early' ? 2 : activeAgeCategory().id === 'preschool' ? 3 : 99,
            ).map((index) => (
              <button key={index} type="button" onClick={() => choose(index)}>{(en ? current.optionsEn : current.optionsRo)[index]}</button>
            ))}
          </div>
        </>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Algoritmi fără Cod / Logic Blocks ------------- */

type Block = 'forward' | 'left' | 'right' | 'repeat'
const blockInfo: Record<Block, { icon: string; ro: string; en: string }> = {
  forward: { icon: '⬆️', ro: 'ÎNAINTE', en: 'FORWARD' },
  left: { icon: '↩️', ro: 'STÂNGA', en: 'LEFT' },
  right: { icon: '↪️', ro: 'DREAPTA', en: 'RIGHT' },
  repeat: { icon: '🔁', ro: 'REPETĂ ×3', en: 'REPEAT ×3' }
}
// Grid 5x5, robot starts bottom-left facing up; star at top-right area.
const ROBOT_START = { x: 0, y: 4, dir: 0 } // dir 0=up 1=right 2=down 3=left
const ROBOT_STAR = { x: 4, y: 0 }
const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]]

export function LogicBlocksActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const [program, setProgram] = useState<Block[]>([])
  const [robot, setRobot] = useState(ROBOT_START)
  const [feedback, setFeedback] = useState('')
  const [solved, setSolved] = useState(false)
  const complete = useComplete('logic-blocks-11-12')
  const soundEnabled = useSound()
  const maxBlocks = category.id === 'early' ? 10 : 14

  function add(block: Block) {
    if (solved || program.length >= maxBlocks) return
    playUiSound(soundEnabled, 'tap')
    setProgram([...program, block]); setFeedback('')
  }
  function run() {
    if (solved || program.length === 0) return
    // Expand REPEAT ×3: repeats the previous block two more times.
    const steps: Block[] = []
    for (const block of program) {
      if (block === 'repeat') {
        const prev = steps[steps.length - 1]
        if (prev) steps.push(prev, prev)
      } else steps.push(block)
    }
    let { x, y, dir } = ROBOT_START
    for (const step of steps) {
      if (step === 'left') dir = (dir + 3) % 4
      else if (step === 'right') dir = (dir + 1) % 4
      else if (step === 'forward') {
        x = Math.max(0, Math.min(4, x + DIRS[dir][0]))
        y = Math.max(0, Math.min(4, y + DIRS[dir][1]))
      }
    }
    setRobot({ x, y, dir })
    if (x === ROBOT_STAR.x && y === ROBOT_STAR.y) {
      playUiSound(soundEnabled, 'success')
      setSolved(true); complete()
      setFeedback(en ? '🤖⭐ The robot reached the star! Your algorithm works!' : '🤖⭐ Robotul a ajuns la stea! Algoritmul tău funcționează!')
    } else {
      playUiSound(soundEnabled, 'tap')
      setFeedback(en
        ? 'The robot stopped before the star. Adjust the blocks and run again! 🛠️'
        : 'Robotul s-a oprit înainte de stea. Ajustează blocurile și rulează din nou! 🛠️')
    }
  }
  function reset() {
    setProgram([]); setRobot(ROBOT_START); setFeedback('')
  }

  return (
    <CatalogCard eyebrow={en ? 'LOGIC • AGES 8+' : 'LOGICĂ • 8+ ANI'} title={en ? 'Logic Blocks' : 'Algoritmi fără Cod'} icon="🤖">
      <p className="learning-description">
        {en
          ? 'Guide the robot 🤖 to the star ⭐. Add blocks, then press RUN. REPEAT ×3 repeats the block before it.'
          : 'Ghidează robotul 🤖 spre stea ⭐. Adaugă blocuri, apoi apasă RULEAZĂ. REPETĂ ×3 repetă blocul dinainte.'}
      </p>
      <div className="catalog-robot-grid" role="grid" aria-label={en ? 'Robot grid' : 'Grila robotului'}>
        {Array.from({ length: 25 }, (_, i) => {
          const x = i % 5; const y = Math.floor(i / 5)
          const isRobot = robot.x === x && robot.y === y
          const isStar = ROBOT_STAR.x === x && ROBOT_STAR.y === y
          return (
            <span key={i} role="gridcell" className="catalog-robot-cell"
              aria-label={isRobot ? (en ? 'robot' : 'robot') : isStar ? (en ? 'star' : 'stea') : undefined}>
              {isRobot ? '🤖' : isStar ? '⭐' : '·'}
            </span>
          )
        })}
      </div>
      <div className="catalog-word-chips" aria-label={en ? 'Your program' : 'Programul tău'}>
        {program.length === 0
          ? <span className="catalog-placed">{en ? 'No blocks yet' : 'Niciun bloc încă'}</span>
          : program.map((block, i) => (
            <span key={i} className="catalog-placed">{blockInfo[block].icon} {en ? blockInfo[block].en : blockInfo[block].ro}</span>
          ))}
      </div>
      <div className="catalog-grid">
        {(Object.keys(blockInfo) as Block[]).map((block) => (
          <button key={block} type="button" className="catalog-tile" onClick={() => add(block)}>
            {blockInfo[block].icon} {en ? blockInfo[block].en : blockInfo[block].ro}
          </button>
        ))}
      </div>
      <div className="answer-options">
        <button type="button" className="learning-action" onClick={run} disabled={program.length === 0 || solved}>
          {en ? '▶ RUN' : '▶ RULEAZĂ'}
        </button>
        <button type="button" onClick={reset} disabled={solved}>{en ? '↺ Clear' : '↺ Șterge'}</button>
      </div>
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Stația Ecologică 2040 / Eco Station 2040 (aventuri) ------------- */

type EcoChoice = { ro: string; en: string; energy: number; water: number; recycle: number; noteRo: string; noteEn: string }
type EcoDecision = { qRo: string; qEn: string; choices: EcoChoice[] }
const ecoDecisions: EcoDecision[] = [
  { qRo: 'Stația are nevoie de energie. Ce alegi?', qEn: 'The station needs energy. What do you choose?', choices: [
    { ro: '☀️ Panouri solare', en: '☀️ Solar panels', energy: 3, water: 0, recycle: 0, noteRo: 'Soarele ne dă energie curată!', noteEn: 'The sun gives us clean energy!' },
    { ro: '🔥 Generator pe cărbune', en: '🔥 Coal generator', energy: 2, water: -1, recycle: -1, noteRo: 'Energie, dar aerul și apa suferă.', noteEn: 'Energy, but air and water suffer.' } ] },
  { qRo: 'Apa curată se termină. Ce faci?', qEn: 'Clean water is running low. What do you do?', choices: [
    { ro: '💧 Filtrez și refolosesc apa', en: '💧 Filter and reuse water', energy: -1, water: 3, recycle: 1, noteRo: 'Apa refolosită salvează stația!', noteEn: 'Reused water saves the station!' },
    { ro: '🚰 Las robinetele deschise', en: '🚰 Leave taps running', energy: 0, water: -2, recycle: 0, noteRo: 'Apa se risipește repede…', noteEn: 'Water is wasted quickly…' } ] },
  { qRo: 'Gunoiul s-a adunat. Cum îl gestionezi?', qEn: 'Trash has piled up. How do you handle it?', choices: [
    { ro: '♻️ Sortez și reciclez', en: '♻️ Sort and recycle', energy: 0, water: 1, recycle: 3, noteRo: 'Reciclarea transformă gunoiul în resurse!', noteEn: 'Recycling turns trash into resources!' },
    { ro: '🗑️ Arunc totul în ocean', en: '🗑️ Throw it all in the ocean', energy: 0, water: -2, recycle: -2, noteRo: 'Oceanul și peștii suferă…', noteEn: 'The ocean and the fish suffer…' } ] },
  { qRo: 'Vine o furtună. Cum te pregătești?', qEn: 'A storm is coming. How do you prepare?', choices: [
    { ro: '🌧️ Adun apa de ploaie în rezervoare', en: '🌧️ Collect rainwater in tanks', energy: 0, water: 3, recycle: 0, noteRo: 'Ploaia devine apă curată pentru mai târziu!', noteEn: 'Rain becomes clean water for later!' },
    { ro: '🙈 Ignor furtuna', en: '🙈 Ignore the storm', energy: -1, water: -1, recycle: 0, noteRo: 'Furtuna strică panourile neprotejate…', noteEn: 'The storm damages unprotected panels…' } ] },
  { qRo: 'Ultima decizie: grădina stației. Ce plantezi?', qEn: 'Last decision: the station garden. What do you plant?', choices: [
    { ro: '🌳 Copaci și legume', en: '🌳 Trees and vegetables', energy: 1, water: 1, recycle: 2, noteRo: 'Grădina dă hrană, umbră și aer curat!', noteEn: 'The garden gives food, shade and clean air!' },
    { ro: '🏭 O fabrică de plastic', en: '🏭 A plastic factory', energy: 2, water: -2, recycle: -2, noteRo: 'Mult plastic, multă poluare…', noteEn: 'Lots of plastic, lots of pollution…' } ] }
]

export function EcoStationActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const count = category.id === 'early' ? 3 : ecoDecisions.length
  const [step, setStep] = useState(0)
  const [meters, setMeters] = useState({ energy: 3, water: 3, recycle: 3 })
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)
  const complete = useComplete('eco-station-2040-11-12')
  const soundEnabled = useSound()
  const finished = step >= count
  const current = ecoDecisions[Math.min(step, count - 1)]
  const total = meters.energy + meters.water + meters.recycle

  function choose(choice: EcoChoice) {
    if (finished || busy) return
    playUiSound(soundEnabled, 'success')
    setBusy(true)
    const next = {
      energy: Math.max(0, Math.min(9, meters.energy + choice.energy)),
      water: Math.max(0, Math.min(9, meters.water + choice.water)),
      recycle: Math.max(0, Math.min(9, meters.recycle + choice.recycle))
    }
    setMeters(next)
    setFeedback(en ? choice.noteEn : choice.noteRo)
    setTimeout(() => {
      if (step + 1 >= count) {
        const score = Math.max(60, Math.min(100, 55 + (next.energy + next.water + next.recycle) * 2))
        complete(score)
      }
      setStep(step + 1); setBusy(false)
    }, 1100)
  }

  const meter = (icon: string, labelRo: string, labelEn: string, value: number) => (
    <span className="catalog-placed">{icon} {en ? labelEn : labelRo}: {'●'.repeat(value)}{'○'.repeat(Math.max(0, 9 - value))}</span>
  )

  return (
    <CatalogCard eyebrow={en ? 'ADVENTURE • AGES 8+' : 'AVENTURĂ • 8+ ANI'} title={en ? 'Mission: Eco Station 2040' : 'Misiunea: Stația Ecologică 2040'} icon="🌍">
      <div className="catalog-word-chips" aria-label={en ? 'Station meters' : 'Indicatoarele stației'}>
        {meter('☀️', 'Energie', 'Energy', meters.energy)}
        {meter('💧', 'Apă', 'Water', meters.water)}
        {meter('♻️', 'Reciclare', 'Recycling', meters.recycle)}
      </div>
      {finished ? (
        <p className="learning-description">
          {total >= 15
            ? (en ? '🌍 The Eco Station thrives in 2040 thanks to your choices! 🏆' : '🌍 Stația Ecologică înflorește în 2040 datorită alegerilor tale! 🏆')
            : (en ? '🌱 The station survives — greener choices would make it thrive. Mission complete! 🏆' : '🌱 Stația rezistă — alegerile mai verzi ar face-o să înflorească. Misiune îndeplinită! 🏆')}
        </p>
      ) : (
        <>
          <p className="learning-description">
            {en ? `Decision ${step + 1}/${count}. ` : `Decizia ${step + 1}/${count}. `}
            <strong>{en ? current.qEn : current.qRo}</strong>
          </p>
          <div className="answer-options">
            {current.choices.map((choice) => (
              <button key={choice.ro} type="button" onClick={() => choose(choice)}>{en ? choice.en : choice.ro}</button>
            ))}
          </div>
        </>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Cuvinte Încrucișate Bilingve / Bilingual Crossword (jocuri) ------------- */

type CrosswordClue = { clueRo: string; clueEn: string; answerRo: string; answerEn: string; optionsRo: string[]; optionsEn: string[]; answer: number }
const crosswordClues: CrosswordClue[] = [
  { clueRo: 'Indiciu RO: animalul care latră. Răspunsul în engleză?', clueEn: 'Clue EN: the animal that barks. Answer in Romanian?', answerRo: 'DOG', answerEn: 'CAINE', optionsRo: ['DOG', 'CAT', 'PIG'], optionsEn: ['CAINE', 'PISICA', 'PORC'], answer: 0 },
  { clueRo: 'Indiciu RO: strălucește ziua pe cer. În engleză?', clueEn: 'Clue EN: it shines in the daytime sky. In Romanian?', answerRo: 'SUN', answerEn: 'SOARE', optionsRo: ['MOON', 'SUN', 'STAR'], optionsEn: ['LUNA', 'SOARE', 'STEA'], answer: 1 },
  { clueRo: 'Indiciu RO: o citești, are pagini. În engleză?', clueEn: 'Clue EN: you read it, it has pages. In Romanian?', answerRo: 'BOOK', answerEn: 'CARTE', optionsRo: ['BOOK', 'DOOR', 'TREE'], optionsEn: ['CARTE', 'USA', 'COPAC'], answer: 0 },
  { clueRo: 'Indiciu RO: fructul roșu din livadă. În engleză?', clueEn: 'Clue EN: the red orchard fruit. In Romanian?', answerRo: 'APPLE', answerEn: 'MAR', optionsRo: ['PEAR', 'PLUM', 'APPLE'], optionsEn: ['PARA', 'PRUNA', 'MAR'], answer: 2 }
]

export function BilingualCrosswordGame() {
  const en = useEn()
  const count = useRounds(crosswordClues.length)
  const [solved, setSolved] = useState<number[]>([])
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)
  const complete = useComplete('bilingual-crossword-11-12')
  const soundEnabled = useSound()
  const finished = solved.length >= count
  const currentIndex = crosswordClues.findIndex((_, i) => i < count && !solved.includes(i))
  const current = crosswordClues[Math.max(0, currentIndex)]

  function choose(option: number) {
    if (finished || busy) return
    if (option === current.answer) {
      playUiSound(soundEnabled, 'success')
      setBusy(true); setFeedback(praise(en))
      setTimeout(() => {
        const next = [...solved, currentIndex]
        setSolved(next)
        if (next.length >= count) complete()
        setFeedback(''); setBusy(false)
      }, 800)
    } else {
      playUiSound(soundEnabled, 'tap'); setFeedback(tryAgain(en))
    }
  }

  return (
    <CatalogCard eyebrow={en ? 'GAMES • AGES 8+' : 'JOCURI • 8+ ANI'} title={en ? 'Bilingual Crossword' : 'Cuvinte Încrucișate Bilingve'} icon="✏️">
      <div className="catalog-crossword" aria-label={en ? 'Crossword grid' : 'Grila de cuvinte încrucișate'}>
        {crosswordClues.slice(0, count).map((clue, i) => {
          const word = en ? clue.answerEn : clue.answerRo
          const isSolved = solved.includes(i)
          return (
            <div key={clue.answerRo} className="catalog-crossword-row" style={{ paddingLeft: `${i * 18}px` }}>
              {word.split('').map((letter, k) => (
                <span key={k} className={`catalog-crossword-cell ${isSolved ? 'solved' : ''}`}>{isSolved ? letter : '·'}</span>
              ))}
            </div>
          )
        })}
      </div>
      {finished ? (
        <p className="learning-description">{en ? 'Crossword complete — Romanian and English, side by side! 🏆' : 'Cuvinte încrucișate complete — română și engleză, umăr la umăr! 🏆'}</p>
      ) : (
        <>
          <p className="learning-description"><strong>{en ? current.clueEn : current.clueRo}</strong></p>
          <div className="answer-options">
            {limitOptions(
              (en ? current.optionsEn : current.optionsRo).map((_, index) => index),
              current.answer,
              activeAgeCategory().id === 'early' ? 2 : activeAgeCategory().id === 'preschool' ? 3 : 99,
            ).map((index) => (
              <button key={index} type="button" onClick={() => choose(index)}>{(en ? current.optionsEn : current.optionsRo)[index]}</button>
            ))}
          </div>
        </>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Criptogramă Cifrul lui Cezar / Caesar Cipher (jocuri) ------------- */

function shiftWord(word: string, shift: number) {
  return word.split('').map((ch) => {
    const code = ch.charCodeAt(0)
    if (code < 65 || code > 90) return ch
    return String.fromCharCode(((code - 65 + shift) % 26) + 65)
  }).join('')
}
const cipherRounds = [
  { wordRo: 'STEA', wordEn: 'STAR', shift: 1 },
  { wordRo: 'LUNA', wordEn: 'MOON', shift: 2 },
  { wordRo: 'CARTE', wordEn: 'BOOK', shift: 1 },
  { wordRo: 'PRIETEN', wordEn: 'FRIEND', shift: 2 }
]

export function CaesarCipherGame() {
  const en = useEn()
  const count = useRounds(cipherRounds.length)
  const [round, setRound] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)
  const complete = useComplete('caesar-cipher-11-12')
  const soundEnabled = useSound()
  const finished = round >= count
  const current = cipherRounds[Math.min(round, count - 1)]
  const word = en ? current.wordEn : current.wordRo
  const coded = shiftWord(word, current.shift)
  const allOptions = [word, shiftWord(word, current.shift + 1), shiftWord(word, 26 - current.shift)]
    .filter((v, i, a) => a.indexOf(v) === i)
  // Gabriel (3–4) chooses between two words; older children get three.
  const options = activeAgeCategory().id === 'early' ? allOptions.slice(0, 2) : allOptions
  const answerIndex = options.indexOf(word)

  function choose(option: number) {
    if (finished || busy) return
    if (option === answerIndex) {
      playUiSound(soundEnabled, 'success')
      setBusy(true)
      setFeedback(en ? `🔓 Decoded: ${coded} → ${word}!` : `🔓 Decodificat: ${coded} → ${word}!`)
      setTimeout(() => {
        if (round + 1 >= count) complete(Math.max(60, 100 - mistakes * 10))
        setRound(round + 1); setFeedback(''); setBusy(false)
      }, 1100)
    } else {
      playUiSound(soundEnabled, 'tap')
      setMistakes(mistakes + 1)
      setFeedback(en
        ? `Almost! Move each letter ${current.shift} step${current.shift > 1 ? 's' : ''} back in the alphabet. 🔤`
        : `Aproape! Mută fiecare literă cu ${current.shift} ${current.shift > 1 ? 'pași' : 'pas'} înapoi în alfabet. 🔤`)
    }
  }

  return (
    <CatalogCard eyebrow={en ? 'GAMES • AGES 8+' : 'JOCURI • 8+ ANI'} title={en ? 'Simple Cryptogram (Caesar Cipher)' : 'Criptogramă Simplă (Cifrul lui Cezar)'} icon="🕵️">
      {finished ? (
        <p className="learning-description">{en ? 'All secret messages decoded, master spy! 🏆' : 'Toate mesajele secrete decodificate, maestre spion! 🏆'}</p>
      ) : (
        <>
          <p className="learning-description">
            {en
              ? `Round ${round + 1}/${count}. Caesar shifted every letter +${current.shift}. What is the secret word?`
              : `Runda ${round + 1}/${count}. Cezar a mutat fiecare literă cu +${current.shift}. Care este cuvântul secret?`}
          </p>
          <p className="catalog-cipher" aria-label={en ? `Coded word ${coded}` : `Cuvânt codificat ${coded}`}>{coded.split('').join(' ')}</p>
          <div className="answer-options">
            {options.map((option, index) => (
              <button key={option} type="button" onClick={() => choose(index)}>{option}</button>
            ))}
          </div>
        </>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Detectivii Dezinformării / Misinformation Detectives (povești) ------------- */

type Scenario = { textRo: string; textEn: string; choices: Array<{ ro: string; en: string; good: boolean; noteRo: string; noteEn: string }> }
const misinfoScenarios: Scenario[] = [
  { textRo: 'Primești un mesaj: „AI CÂȘTIGAT un telefon! Apasă linkul și dă-ți parola!” Ce faci?',
    textEn: 'You get a message: “YOU WON a phone! Click the link and give your password!” What do you do?',
    choices: [
      { ro: '🙅 Nu apăs. Îi spun unui adult.', en: '🙅 I do not click. I tell an adult.', good: true, noteRo: 'Corect! Premiile din senin sunt capcane. Parola nu se dă nimănui.', noteEn: 'Right! Surprise prizes are traps. Never share your password.' },
      { ro: '🎁 Apăs repede, vreau telefonul!', en: '🎁 I click fast, I want the phone!', good: false, noteRo: 'Stai! Dacă pare prea frumos ca să fie adevărat, probabil e o păcăleală. Verifică cu un adult.', noteEn: 'Wait! If it sounds too good to be true, it is probably a trick. Check with an adult.' } ] },
  { textRo: 'Un coleg îți trimite o știre: „Școala se închide mâine pentru totdeauna!” fără sursă. Ce faci?',
    textEn: 'A classmate sends news: “School closes tomorrow forever!” with no source. What do you do?',
    choices: [
      { ro: '🔎 Verific pe site-ul școlii / întreb profesorul.', en: '🔎 I check the school website / ask the teacher.', good: true, noteRo: 'Exact! Verificăm știrea la sursa oficială înainte s-o credem.', noteEn: 'Exactly! We check the news at the official source before believing it.' },
      { ro: '📢 O trimit tuturor prietenilor.', en: '📢 I forward it to all my friends.', good: false, noteRo: 'Hmm, așa se răspândesc zvonurile. Întâi verificăm, apoi împărtășim.', noteEn: 'Hmm, that is how rumors spread. First we check, then we share.' } ] },
  { textRo: 'O poză arată un urs polar în deșert și scrie „dovadă că deșertul îngheață”. Ce gândești?',
    textEn: 'A photo shows a polar bear in the desert: “proof the desert is freezing”. What do you think?',
    choices: [
      { ro: '🤔 Poza poate fi trucată. Caut alte surse.', en: '🤔 The photo may be edited. I look for other sources.', good: true, noteRo: 'Bravo, detectivule! Pozele pot fi modificate; mai multe surse = mai multă încredere.', noteEn: 'Well done, detective! Photos can be edited; more sources = more trust.' },
      { ro: '🥶 E adevărat, am văzut poza!', en: '🥶 It is true, I saw the photo!', good: false, noteRo: 'O singură poză nu e o dovadă. Detectivii verifică din mai multe locuri.', noteEn: 'One photo is not proof. Detectives check in several places.' } ] }
]

function ScenarioFlow({ scenarios, activityId, doneRo, doneEn }: {
  scenarios: Scenario[]; activityId: string; doneRo: string; doneEn: string
}) {
  const en = useEn()
  const [step, setStep] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)
  const complete = useComplete(activityId)
  const soundEnabled = useSound()
  const finished = step >= scenarios.length
  const current = scenarios[Math.min(step, scenarios.length - 1)]

  function choose(choice: Scenario['choices'][number]) {
    if (finished || busy) return
    playUiSound(soundEnabled, choice.good ? 'success' : 'tap')
    setFeedback(en ? choice.noteEn : choice.noteRo)
    if (!choice.good) return
    setBusy(true)
    setTimeout(() => {
      if (step + 1 >= scenarios.length) complete()
      setStep(step + 1); setFeedback(''); setBusy(false)
    }, 1400)
  }

  if (finished) return <p className="learning-description">{en ? doneEn : doneRo}</p>
  return (
    <>
      <p className="learning-description">
        {en ? `Scenario ${step + 1}/${scenarios.length}. ` : `Scenariul ${step + 1}/${scenarios.length}. `}
        <strong>{en ? current.textEn : current.textRo}</strong>
      </p>
      <div className="answer-options">
        {current.choices.map((choice) => (
          <button key={choice.ro} type="button" onClick={() => choose(choice)}>{en ? choice.en : choice.ro}</button>
        ))}
      </div>
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </>
  )
}

export function MisinformationDetectivesStory() {
  const en = useEn()
  return (
    <CatalogCard eyebrow={en ? 'STORIES • AGES 8+' : 'POVEȘTI • 8+ ANI'} title={en ? 'Misinformation Detectives' : 'Detectivii Dezinformării'} icon="🕵️">
      <ScenarioFlow scenarios={misinfoScenarios} activityId="misinformation-detectives-11-12"
        doneRo="Caz închis! Știi să verifici știrile și mesajele suspecte. 🏆"
        doneEn="Case closed! You know how to check suspicious news and messages. 🏆" />
    </CatalogCard>
  )
}

/* ------------- Posterul Planetei Mele / My Planet Poster (atelier) ------------- */

const posterThemes = [
  { id: 'water', icon: '💧', sloganRo: 'Protejează apa, protejează viața!', sloganEn: 'Protect water, protect life!', bg: '#dff2ff', accent: '#3e7bfa' },
  { id: 'forest', icon: '🌳', sloganRo: 'Pădurea este casa animalelor!', sloganEn: 'The forest is the animals’ home!', bg: '#e2f5e3', accent: '#46a758' },
  { id: 'earth', icon: '🌍', sloganRo: 'Planeta noastră, grija noastră!', sloganEn: 'Our planet, our care!', bg: '#fff3d6', accent: '#f08c00' }
]
const posterEmblems = ['🌍', '💧', '🌳', '♻️', '☀️', '🦋']

export function PlanetPosterActivity() {
  const en = useEn()
  const [themeId, setThemeId] = useState<string | null>(null)
  const [emblem, setEmblem] = useState<string | null>(null)
  const [feedback, setFeedback] = useState('')
  const complete = useComplete('planet-poster-11-12')
  const soundEnabled = useSound()
  const svgRef = useRef<SVGSVGElement>(null)
  const theme = posterThemes.find((t) => t.id === themeId)
  const finished = Boolean(theme && emblem)

  function pickTheme(id: string) {
    playUiSound(soundEnabled, 'tap'); setThemeId(id)
    if (emblem) finish()
  }
  function pickEmblem(glyph: string) {
    playUiSound(soundEnabled, 'tap'); setEmblem(glyph)
    if (themeId) finish()
  }
  function finish() {
    playUiSound(soundEnabled, 'success'); complete()
    setFeedback(en ? '🎉 Your bilingual planet poster is ready!' : '🎉 Posterul tău bilingv pentru planetă e gata!')
  }
  function save() {
    const svg = svgRef.current
    if (!svg) return
    const source = new XMLSerializer().serializeToString(svg)
    const url = URL.createObjectURL(new Blob([source], { type: 'image/svg+xml;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url; link.download = 'posterul-planetei-mele.svg'; link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <CatalogCard eyebrow={en ? 'CREATIVE • AGES 8+' : 'ATELIER • 8+ ANI'} title={en ? 'My Planet Poster' : 'Posterul Planetei Mele'} icon="🖼️">
      <p className="learning-description">
        {en ? 'Choose a theme and an emblem. Your poster gets a bilingual slogan!' : 'Alege o temă și o emblemă. Posterul primește un slogan bilingv!'}
      </p>
      <div className="catalog-grid" role="group" aria-label={en ? 'Poster themes' : 'Teme de poster'}>
        {posterThemes.map((item) => (
          <button key={item.id} type="button" className={`catalog-tile ${themeId === item.id ? 'catalog-tile-on' : ''}`}
            aria-pressed={themeId === item.id} onClick={() => pickTheme(item.id)}>
            {item.icon} {en ? item.sloganEn : item.sloganRo}
          </button>
        ))}
      </div>
      <div className="catalog-grid" role="group" aria-label={en ? 'Poster emblems' : 'Embleme de poster'}>
        {posterEmblems.map((glyph) => (
          <button key={glyph} type="button" className={`catalog-tile ${emblem === glyph ? 'catalog-tile-on' : ''}`}
            aria-pressed={emblem === glyph} aria-label={en ? `emblem ${glyph}` : `emblemă ${glyph}`}
            onClick={() => pickEmblem(glyph)}>{glyph}</button>
        ))}
      </div>
      {theme && (
        <svg ref={svgRef} className="catalog-poster" viewBox="0 0 300 220" role="img"
          aria-label={en ? 'Your planet poster' : 'Posterul tău pentru planetă'}>
          <rect width="300" height="220" rx="16" fill={theme.bg} />
          <circle cx="150" cy="82" r="52" fill="#ffffff" stroke={theme.accent} strokeWidth="5" />
          <text x="150" y="102" fontSize="52" textAnchor="middle">{emblem ?? theme.icon}</text>
          <text x="150" y="168" fontSize="16" fontWeight="bold" textAnchor="middle" fill="#274b73">{theme.sloganRo}</text>
          <text x="150" y="194" fontSize="14" textAnchor="middle" fill="#274b73">{theme.sloganEn}</text>
        </svg>
      )}
      {finished && <button type="button" className="learning-action" onClick={save}>{en ? 'Save my poster ↓' : 'Salvează posterul ↓'}</button>}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Alegeri și Responsabilitate / Choices & Responsibility (credință) ------------- */

const responsibilityScenarios: Scenario[] = [
  { textRo: 'Ai găsit un portofel pe stradă, cu bani și un act de identitate. Ce faci?',
    textEn: 'You found a wallet on the street, with money and an ID card. What do you do?',
    choices: [
      { ro: '🤲 Îl duc la un adult / la poliție, ca să ajungă la proprietar.', en: '🤲 I take it to an adult / the police, so it reaches its owner.', good: true, noteRo: 'Așa e cinstit: ce nu e al nostru se întoarce la proprietar. 💛', noteEn: 'That is honest: what is not ours goes back to its owner. 💛' },
      { ro: '🤑 Păstrez banii, norocul meu!', en: '🤑 I keep the money, lucky me!', good: false, noteRo: 'Hmm… proprietarul poate avea mare nevoie de ei. Cum te-ai simți tu dacă ți-ai pierde portofelul?', noteEn: 'Hmm… the owner may really need it. How would you feel if you lost your wallet?' } ] },
  { textRo: 'Un coleg nou este exclus din joc de ceilalți copii. Ce faci?',
    textEn: 'A new classmate is left out of the game by the other children. What do you do?',
    choices: [
      { ro: '🤝 Îl invit să joace cu noi.', en: '🤝 I invite them to play with us.', good: true, noteRo: 'Bunătatea se împarte: un loc în joc poate schimba ziua cuiva. 🌈', noteEn: 'Kindness is shared: a place in the game can change someone’s day. 🌈' },
      { ro: '🙈 Mă fac că nu văd.', en: '🙈 I pretend not to see.', good: false, noteRo: 'A privi în altă parte doare și ea. Un cuvânt bun costă puțin.', noteEn: 'Looking away hurts too. A kind word costs little.' } ] },
  { textRo: 'Ai spart din greșeală vaza mamei și nimeni nu a văzut. Ce faci?',
    textEn: 'You accidentally broke your mother’s vase and nobody saw. What do you do?',
    choices: [
      { ro: '🙏 Spun adevărul și îmi cer iertare.', en: '🙏 I tell the truth and say I am sorry.', good: true, noteRo: 'Adevărul + iertarea repară mai mult decât vaza: încrederea. 💛', noteEn: 'Truth + forgiveness repair more than the vase: trust. 💛' },
      { ro: '🤐 Tac și sper să nu afle.', en: '🤐 I stay silent and hope nobody finds out.', good: false, noteRo: 'Secretul apasă greu pe inimă. Adevărul spus cu blândețe ușurează totul.', noteEn: 'A secret weighs on the heart. Truth told gently makes everything lighter.' } ] }
]

export function ChoicesResponsibilityActivity() {
  const en = useEn()
  return (
    <CatalogCard eyebrow={en ? 'FAITH CORNER • AGES 8+' : 'COLȚUL CREDINȚEI • 8+ ANI'} title={en ? 'Choices and Responsibility' : 'Alegeri și Responsabilitate'} icon="🕊️">
      <ScenarioFlow scenarios={responsibilityScenarios} activityId="choices-responsibility-11-12"
        doneRo="Ai ales cu inima și cu mintea: cinste, bunătate și iertare. 🏆"
        doneEn="You chose with heart and mind: honesty, kindness and forgiveness. 🏆" />
    </CatalogCard>
  )
}
