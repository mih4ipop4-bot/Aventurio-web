// Fourth batch of catalog activities (activityCatalog.ts): the last four
// of the 7–10 track — word-search grid, Carpathian reading workshop,
// states-of-matter lab and guided spaceship design. Progress is recorded
// under the catalog id; difficulty follows the active age category
// (Gabriel 3–4, David 5–6, Liana 8+). Feedback is warm, wrong answers
// never punish and never block progress.
import { useRef, useState } from 'react'
import { useAppStore } from '../state/useAppStore'
import { playUiSound } from '../utils/sound'
import { activeAgeCategory } from '../domain/ageCategories'
import { CatalogCard, praise, tryAgain, useComplete, useEn } from './CatalogActivities'

function useSound() {
  return useAppStore((s) => s.soundEnabled)
}

/* ------------- Detectivul de Cuvinte / Word Detective grid (Liana 8+) ------------- */

type WordTheme = { id: string; icon: string; ro: string; en: string; wordsRo: string[]; wordsEn: string[] }
const wordThemes: WordTheme[] = [
  { id: 'ecosystems', icon: '🌲', ro: 'Ecosisteme', en: 'Ecosystems', wordsRo: ['URS', 'LUP', 'BRAD', 'PIN'], wordsEn: ['BEAR', 'WOLF', 'PINE', 'TREE'] },
  { id: 'space', icon: '🚀', ro: 'Spațiul Cosmic', en: 'Outer Space', wordsRo: ['LUNA', 'MARTE', 'SOARE', 'COMETA'], wordsEn: ['MOON', 'MARS', 'STAR', 'COMET'] },
  { id: 'jobs', icon: '🧑‍🚒', ro: 'Meserii', en: 'Jobs', wordsRo: ['MEDIC', 'PILOT', 'BRUTAR', 'FERMIER'], wordsEn: ['DOCTOR', 'PILOT', 'BAKER', 'FARMER'] }
]
const GRID_SIZE = 8
const wordStarts = [1, 3, 0, 2]

type Placement = { word: string; cells: string[] }

function buildGrid(words: string[], themeIndex: number) {
  const filler = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const grid: string[][] = Array.from({ length: GRID_SIZE }, (_, r) =>
    Array.from({ length: GRID_SIZE }, (_, c) => filler[(r * 7 + c * 3 + themeIndex * 5) % filler.length]))
  const placements: Placement[] = words.map((word, i) => {
    const row = i * 2
    const start = Math.min(wordStarts[i % wordStarts.length], GRID_SIZE - word.length)
    const cells: string[] = []
    for (let k = 0; k < word.length; k++) {
      grid[row][start + k] = word[k]
      cells.push(`${row}-${start + k}`)
    }
    return { word, cells }
  })
  return { grid, placements }
}

export function WordDetectiveGridActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const themeCount = category.id === 'early' ? 1 : category.id === 'preschool' ? 2 : 3
  const wordCount = category.id === 'early' ? 2 : category.id === 'preschool' ? 3 : 4
  const [themeIndex, setThemeIndex] = useState(0)
  const [found, setFound] = useState<string[]>([])
  const [selected, setSelected] = useState<string[]>([])
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)
  const complete = useComplete('word-detective-grid-7-10')
  const soundEnabled = useSound()
  const finished = themeIndex >= themeCount
  const theme = wordThemes[Math.min(themeIndex, themeCount - 1)]
  const words = (en ? theme.wordsEn : theme.wordsRo).slice(0, wordCount)
  const { grid, placements } = buildGrid(words, themeIndex)
  const foundCells = new Set(placements.filter((p) => found.includes(p.word)).flatMap((p) => p.cells))

  function tap(cell: string) {
    if (finished || busy || foundCells.has(cell)) return
    const candidate = [...selected, cell]
    const match = placements.find((p) => !found.includes(p.word)
      && candidate.every((c, i) => p.cells[i] === c))
    if (!match) {
      playUiSound(soundEnabled, 'tap')
      setSelected([])
      setFeedback(tryAgain(en))
      return
    }
    if (candidate.length < match.cells.length) {
      playUiSound(soundEnabled, 'tap')
      setSelected(candidate)
      setFeedback('')
      return
    }
    playUiSound(soundEnabled, 'success')
    const nextFound = [...found, match.word]
    setFound(nextFound)
    setSelected([])
    if (nextFound.length >= words.length) {
      setBusy(true)
      setFeedback(praise(en))
      setTimeout(() => {
        if (themeIndex + 1 >= themeCount) complete()
        setThemeIndex(themeIndex + 1); setFound([]); setFeedback(''); setBusy(false)
      }, 1000)
    } else {
      setFeedback(en ? `You found ${match.word}! 🔎` : `Ai găsit ${match.word}! 🔎`)
    }
  }

  return (
    <CatalogCard eyebrow={en ? 'WORDS • AGES 8+' : 'CUVINTE • 8+ ANI'} title={en ? 'Word Detective' : 'Detectivul de Cuvinte'} icon="🔎">
      <p className="learning-description">
        {finished
          ? (en ? 'Case closed, detective! You found every hidden word! 🏆' : 'Caz închis, detectivule! Ai găsit toate cuvintele ascunse! 🏆')
          : en
            ? `${theme.icon} Theme: ${theme.en} (${themeIndex + 1}/${themeCount}). Tap the letters of a word in order.`
            : `${theme.icon} Tema: ${theme.ro} (${themeIndex + 1}/${themeCount}). Atinge literele unui cuvânt în ordine.`}
      </p>
      {!finished && (
        <>
          <div className="catalog-word-chips" aria-label={en ? 'Words to find' : 'Cuvinte de găsit'}>
            {words.map((word) => (
              <span key={word} className={`catalog-placed ${found.includes(word) ? 'catalog-chip-found' : ''}`}>
                {word}{found.includes(word) ? ' ✓' : ''}
              </span>
            ))}
          </div>
          <div className="catalog-wordsearch" role="grid" aria-label={en ? 'Letter grid' : 'Grila de litere'}>
            {grid.map((row, r) => row.map((letter, c) => {
              const cell = `${r}-${c}`
              const isFound = foundCells.has(cell)
              const isSelected = selected.includes(cell)
              return (
                <button key={cell} type="button" role="gridcell"
                  className={`catalog-letter ${isFound ? 'found' : ''} ${isSelected ? 'selected' : ''}`}
                  aria-label={en ? `Letter ${letter}, row ${r + 1}, column ${c + 1}` : `Litera ${letter}, rândul ${r + 1}, coloana ${c + 1}`}
                  aria-pressed={isSelected || isFound}
                  onClick={() => tap(cell)}>{letter}</button>
              )
            }))}
          </div>
        </>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Atelierul de Citire: Carpați / Carpathian Reading (Liana 8+) ------------- */

type ReadingQuestion = { qRo: string; qEn: string; optionsRo: string[]; optionsEn: string[]; answer: number }
type Passage = { id: string; icon: string; titleRo: string; titleEn: string; textRo: string; textEn: string; questions: ReadingQuestion[] }
const passages: Passage[] = [
  {
    id: 'bear', icon: '🐻', titleRo: 'Ursul brun', titleEn: 'The Brown Bear',
    textRo: 'Ursul brun trăiește în pădurile dese ale Carpaților, unde găsește liniște și hrană. Este un animal puternic, cu blană groasă și gheare lungi, dar de obicei evită oamenii. Mănâncă fructe de pădure, nuci, miere, insecte și uneori pește sau animale mici, deci este omnivor. Toamna adună grăsime, iar iarna doarme mult în bârlog, fără să mănânce. Primăvara iese slăbit și caută hrană proaspătă. Puii rămân lângă mamă doi ani și învață de la ea să caute mâncare și să se ferească de pericole. Dacă îl vedem de departe, îl privim în liniște și nu ne apropiem niciodată.',
    textEn: 'The brown bear lives in the thick forests of the Carpathians, where it finds quiet and food. It is a strong animal with thick fur and long claws, but it usually avoids people. It eats berries, nuts, honey, insects and sometimes fish or small animals, so it is an omnivore. In autumn it stores fat, and in winter it sleeps for a long time in its den without eating. In spring it comes out thinner and looks for fresh food. Cubs stay with their mother for two years and learn from her how to find food and stay away from danger. If we see one from far away, we watch quietly and never go closer.',
    questions: [
      { qRo: 'Adevărat sau fals: ursul brun este omnivor.', qEn: 'True or false: the brown bear is an omnivore.', optionsRo: ['Adevărat', 'Fals'], optionsEn: ['True', 'False'], answer: 0 },
      { qRo: 'Ce face ursul iarna?', qEn: 'What does the bear do in winter?', optionsRo: ['Pleacă la mare', 'Doarme mult în bârlog', 'Își construiește un cuib'], optionsEn: ['Goes to the seaside', 'Sleeps a long time in its den', 'Builds a nest'], answer: 1 },
      { qRo: 'Cât timp rămân puii lângă mamă?', qEn: 'How long do cubs stay with their mother?', optionsRo: ['Un an', 'Doi ani', 'Cinci ani'], optionsEn: ['One year', 'Two years', 'Five years'], answer: 1 }
    ]
  },
  {
    id: 'lynx', icon: '🐱', titleRo: 'Râsul', titleEn: 'The Lynx',
    textRo: 'Râsul este o pisică sălbatică rară, care trăiește în pădurile de munte ale Carpaților. Îl recunoști după smocurile de păr de pe vârful urechilor, coada scurtă și blana pătată. Are vedere și auz foarte bune, așa că observă prada de departe și se mișcă fără zgomot printre copaci. Vânează mai ales căprioare, iepuri și păsări. Râsul trăiește singuratic și își apără teritoriul, de aceea oamenii îl văd foarte rar. Este un animal protejat prin lege: nimeni nu are voie să-l vâneze. Pădurea liniștită și curată îl ajută să rămână în munții noștri.',
    textEn: 'The lynx is a rare wild cat that lives in the mountain forests of the Carpathians. You can recognize it by the tufts of hair on the tips of its ears, its short tail and its spotted fur. It has very good sight and hearing, so it spots its prey from far away and moves silently among the trees. It hunts mostly roe deer, hares and birds. The lynx lives alone and guards its territory, which is why people see it very rarely. It is protected by law: nobody is allowed to hunt it. A quiet, clean forest helps it stay in our mountains.',
    questions: [
      { qRo: 'Adevărat sau fals: râsul are coada lungă, ca pisica de acasă.', qEn: 'True or false: the lynx has a long tail, like a house cat.', optionsRo: ['Adevărat', 'Fals'], optionsEn: ['True', 'False'], answer: 1 },
      { qRo: 'După ce recunoști râsul?', qEn: 'How can you recognize a lynx?', optionsRo: ['După smocurile de pe urechi', 'După coarne', 'După ciocul lung'], optionsEn: ['By the tufts on its ears', 'By its horns', 'By its long beak'], answer: 0 },
      { qRo: 'Cum trăiește râsul?', qEn: 'How does the lynx live?', optionsRo: ['În turme mari', 'Singuratic', 'În apă'], optionsEn: ['In large herds', 'Alone', 'In the water'], answer: 1 }
    ]
  },
  {
    id: 'chamois', icon: '🐐', titleRo: 'Capra neagră', titleEn: 'The Chamois',
    textRo: 'Capra neagră trăiește pe stâncile abrupte și înalte ale Carpaților, acolo unde puține animale pot ajunge. Copitele ei speciale au margini tari și o talpă moale, ca niște pantofi de cățărat, așa că sare sigur de pe o stâncă pe alta. Vara mănâncă iarbă și flori de munte, iar iarna coboară mai jos, unde găsește muguri și scoarță. Blana ei devine mai închisă la culoare în sezonul rece. Capra neagră este protejată, pentru că a fost vânată prea mult în trecut. Dacă urcăm pe munte, o privim de departe și păstrăm liniștea, ca să nu o speriem.',
    textEn: 'The chamois lives on the steep, high rocks of the Carpathians, where few animals can reach. Its special hooves have hard edges and a soft sole, like climbing shoes, so it jumps safely from one rock to another. In summer it eats grass and mountain flowers, and in winter it comes lower down, where it finds buds and bark. Its fur becomes darker in the cold season. The chamois is protected, because it was hunted too much in the past. When we climb the mountain, we watch it from far away and keep quiet, so we do not scare it.',
    questions: [
      { qRo: 'Adevărat sau fals: copitele speciale ajută capra neagră pe stânci.', qEn: 'True or false: special hooves help the chamois on rocks.', optionsRo: ['Adevărat', 'Fals'], optionsEn: ['True', 'False'], answer: 0 },
      { qRo: 'Ce mănâncă vara?', qEn: 'What does it eat in summer?', optionsRo: ['Pește', 'Iarbă și flori de munte', 'Miere'], optionsEn: ['Fish', 'Grass and mountain flowers', 'Honey'], answer: 1 },
      { qRo: 'Unde trăiește capra neagră?', qEn: 'Where does the chamois live?', optionsRo: ['Pe stânci înalte', 'În lacuri', 'În deșert'], optionsEn: ['On high rocks', 'In lakes', 'In the desert'], answer: 0 }
    ]
  }
]

export function CarpathianReadingActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const passageCount = category.id === 'early' ? 1 : category.id === 'preschool' ? 2 : 3
  const questionsPerPassage = category.id === 'early' ? 2 : 3
  const [passageIndex, setPassageIndex] = useState(0)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)
  const complete = useComplete('reading-carpathians-7-10')
  const soundEnabled = useSound()
  const finished = passageIndex >= passageCount
  const passage = passages[Math.min(passageIndex, passageCount - 1)]
  const question = passage.questions[Math.min(questionIndex, questionsPerPassage - 1)]

  function choose(option: number) {
    if (finished || busy) return
    if (option === question.answer) {
      playUiSound(soundEnabled, 'success')
      setBusy(true)
      setFeedback(praise(en))
      setTimeout(() => {
        if (questionIndex + 1 >= questionsPerPassage) {
          if (passageIndex + 1 >= passageCount) {
            complete(Math.max(60, 100 - mistakes * 10))
          }
          setPassageIndex(passageIndex + 1); setQuestionIndex(0)
        } else {
          setQuestionIndex(questionIndex + 1)
        }
        setFeedback(''); setBusy(false)
      }, 900)
    } else {
      playUiSound(soundEnabled, 'tap')
      setMistakes(mistakes + 1)
      setFeedback(en ? 'Almost! Look back in the text and try again. 📖' : 'Aproape! Caută în text și mai încearcă. 📖')
    }
  }

  return (
    <CatalogCard eyebrow={en ? 'READING • AGES 8+' : 'CITIRE • 8+ ANI'} title={en ? 'Reading Workshop: Carpathian Animals' : 'Atelierul de Citire: animale din Carpați'} icon="🐻">
      {finished ? (
        <p className="learning-description">{en ? 'You read about the bear, the lynx and the chamois. Great reading, explorer! 🏆' : 'Ai citit despre urs, râs și capra neagră. Citire grozavă, exploratorule! 🏆'}</p>
      ) : (
        <>
          <p className="learning-description">
            {passage.icon} <strong>{en ? passage.titleEn : passage.titleRo}</strong>
            {en ? ` (text ${passageIndex + 1}/${passageCount})` : ` (textul ${passageIndex + 1}/${passageCount})`}
          </p>
          <p className="catalog-reading-text">{en ? passage.textEn : passage.textRo}</p>
          <p className="learning-description"><strong>{en ? question.qEn : question.qRo}</strong></p>
          <div className="answer-options">
            {(en ? question.optionsEn : question.optionsRo).map((option, index) => (
              <button key={option} type="button" onClick={() => choose(index)}>{option}</button>
            ))}
          </div>
        </>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Laboratorul Stărilor de Agregare / States of Matter (Liana 8+) ------------- */

type MatterState = 'ice' | 'liquid' | 'vapor'
function stateFor(temp: number): MatterState {
  if (temp <= 0) return 'ice'
  if (temp >= 100) return 'vapor'
  return 'liquid'
}
const matterInfo: Record<MatterState, { icon: string; ro: string; en: string; noteRo: string; noteEn: string }> = {
  ice: { icon: '🧊', ro: 'Gheață (solid)', en: 'Ice (solid)', noteRo: 'La 0°C sau mai rece, apa îngheață și devine solidă.', noteEn: 'At 0°C or colder, water freezes and becomes solid.' },
  liquid: { icon: '💧', ro: 'Apă (lichid)', en: 'Water (liquid)', noteRo: 'Între 1°C și 99°C, apa curge și ia forma vasului.', noteEn: 'Between 1°C and 99°C, water flows and takes the shape of its container.' },
  vapor: { icon: '♨️', ro: 'Vapori (gaz)', en: 'Vapor (gas)', noteRo: 'La 100°C, apa fierbe și se transformă în vapori.', noteEn: 'At 100°C, water boils and turns into vapor.' }
}

export function StatesOfMatterActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const targets: MatterState[] = category.id === 'early'
    ? ['ice', 'liquid']
    : category.id === 'preschool'
      ? ['ice', 'vapor', 'liquid']
      : ['ice', 'vapor', 'liquid', 'ice']
  const [temp, setTemp] = useState(20)
  const [step, setStep] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)
  const complete = useComplete('states-of-matter-7-10')
  const soundEnabled = useSound()
  const finished = step >= targets.length
  const state = stateFor(temp)
  const info = matterInfo[state]
  const target = targets[Math.min(step, targets.length - 1)]

  function change(delta: number) {
    if (finished || busy) return
    const next = Math.max(-20, Math.min(120, temp + delta))
    if (next === temp) return
    playUiSound(soundEnabled, 'tap')
    setTemp(next)
    if (stateFor(next) === target) {
      playUiSound(soundEnabled, 'success')
      setBusy(true)
      setFeedback(praise(en))
      setTimeout(() => {
        if (step + 1 >= targets.length) complete()
        setStep(step + 1); setFeedback(''); setBusy(false)
      }, 1000)
    } else {
      setFeedback('')
    }
  }

  return (
    <CatalogCard eyebrow={en ? 'SCIENCE • AGES 8+' : 'ȘTIINȚE • 8+ ANI'} title={en ? 'States of Matter Lab' : 'Laboratorul Stărilor de Agregare'} icon="🧪">
      <p className="learning-description">
        {finished
          ? (en ? 'You turned water into ice, vapor and back again. Great scientist! 🏆' : 'Ai transformat apa în gheață, vapori și înapoi. Om de știință grozav! 🏆')
          : en
            ? `Mission ${step + 1}/${targets.length}: make ${matterInfo[target].en.toLowerCase()}! Heat or cool the water.`
            : `Misiunea ${step + 1}/${targets.length}: fă ${matterInfo[target].ro.toLowerCase()}! Încălzește sau răcește apa.`}
      </p>
      <div className="catalog-lab" aria-label={en ? `Water at ${temp} degrees: ${info.en}` : `Apă la ${temp} grade: ${info.ro}`}>
        <span className="catalog-lab-icon">{info.icon}</span>
        <strong>{temp}°C — {en ? info.en : info.ro}</strong>
        <div className="catalog-thermometer" aria-hidden="true">
          <div className="catalog-thermometer-fill" style={{ width: `${((temp + 20) / 140) * 100}%` }} />
        </div>
        <span>{en ? info.noteEn : info.noteRo}</span>
      </div>
      {!finished && (
        <div className="answer-options">
          <button type="button" onClick={() => change(-20)}>{en ? '❄️ Cool −20°C' : '❄️ Răcește −20°C'}</button>
          <button type="button" onClick={() => change(20)}>{en ? '🔥 Heat +20°C' : '🔥 Încălzește +20°C'}</button>
        </div>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Designul unei Nave Spațiale / Spaceship Design (atelier, Liana 8+) ------------- */

type ShipStep = { id: string; partEn: string; partRo: string; kind: 'color' | 'emblem' }
const shipSteps: ShipStep[] = [
  { id: 'body', partEn: 'body', partRo: 'corpul', kind: 'color' },
  { id: 'wing', partEn: 'wing', partRo: 'aripa', kind: 'color' },
  { id: 'cockpit', partEn: 'cockpit', partRo: 'cabina', kind: 'color' },
  { id: 'booster', partEn: 'booster', partRo: 'motorul', kind: 'color' },
  { id: 'emblem', partEn: 'emblem', partRo: 'emblema', kind: 'emblem' }
]
const shipColors = [
  { id: 'silver', hex: '#cfd8dc', ro: 'argintiu', en: 'silver' },
  { id: 'red', hex: '#e5484d', ro: 'roșu', en: 'red' },
  { id: 'blue', hex: '#3e7bfa', ro: 'albastru', en: 'blue' },
  { id: 'green', hex: '#46a758', ro: 'verde', en: 'green' },
  { id: 'purple', hex: '#8e6cc8', ro: 'mov', en: 'purple' },
  { id: 'orange', hex: '#f08c00', ro: 'portocaliu', en: 'orange' }
]
const shipEmblems = [
  { id: 'star', glyph: '⭐', ro: 'stea', en: 'star' },
  { id: 'planet', glyph: '🪐', ro: 'planetă', en: 'planet' },
  { id: 'rocket', glyph: '🚀', ro: 'rachetă', en: 'rocket' },
  { id: 'heart', glyph: '❤️', ro: 'inimă', en: 'heart' }
]

export function SpaceshipDesignActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const steps = category.id === 'early' ? shipSteps.slice(0, 3) : category.id === 'preschool' ? shipSteps.slice(0, 4) : shipSteps
  const [step, setStep] = useState(0)
  const [choices, setChoices] = useState<Record<string, string>>({})
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)
  const complete = useComplete('spaceship-design-7-10')
  const soundEnabled = useSound()
  const svgRef = useRef<SVGSVGElement>(null)
  const finished = step >= steps.length
  const current = steps[Math.min(step, steps.length - 1)]
  const colorOf = (part: string, fallback: string) =>
    shipColors.find((c) => c.id === choices[part])?.hex ?? fallback
  const emblem = shipEmblems.find((e) => e.id === choices.emblem)

  function choose(value: string) {
    if (finished || busy) return
    playUiSound(soundEnabled, 'success')
    setBusy(true)
    setChoices({ ...choices, [current.id]: value })
    if (step + 1 >= steps.length) {
      complete()
      setFeedback(en ? '🎉 Your symmetrical spaceship is ready for launch!' : '🎉 Nava ta spațială simetrică e gata de lansare!')
    } else {
      setFeedback(praise(en))
    }
    setTimeout(() => { setStep(step + 1); setBusy(false) }, 450)
  }

  function save() {
    const svg = svgRef.current
    if (!svg) return
    const source = new XMLSerializer().serializeToString(svg)
    const url = URL.createObjectURL(new Blob([source], { type: 'image/svg+xml;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url; link.download = 'nava-mea-spatiala.svg'; link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <CatalogCard eyebrow={en ? 'CREATIVE • AGES 8+' : 'ATELIER • 8+ ANI'} title={en ? 'Spaceship Design' : 'Designul unei Nave Spațiale'} icon="🚀">
      <p className="learning-description">
        {finished
          ? (en ? 'Both wings match — your ship is symmetrical! Save it if you like. 🚀' : 'Ambele aripi se potrivesc — nava e simetrică! Salveaz-o dacă vrei. 🚀')
          : en
            ? `Step ${step + 1}/${steps.length}: choose the ${current.kind === 'color' ? 'color' : 'emblem'} for the ${current.partEn}.`
            : `Pasul ${step + 1}/${steps.length}: alege ${current.kind === 'color' ? 'culoarea' : 'emblema'} pentru ${current.partRo} (${current.partEn}).`}
      </p>
      <svg ref={svgRef} className="catalog-spaceship" viewBox="0 0 300 240" role="img" aria-label={en ? 'Spaceship being designed' : 'Navă spațială în construcție'}>
        <rect width="300" height="240" rx="16" fill="#101a33" />
        <text x="24" y="36" fontSize="16">⭐</text>
        <text x="258" y="52" fontSize="14">⭐</text>
        <text x="238" y="200" fontSize="16">🪐</text>
        <text x="30" y="205" fontSize="13">⭐</text>
        {/* wings (mirrored = symmetrical) */}
        <polygon points="118,140 58,196 118,196" fill={colorOf('wing', '#ffffff')} stroke="#453d58" strokeWidth="3" />
        <polygon points="182,140 242,196 182,196" fill={colorOf('wing', '#ffffff')} stroke="#453d58" strokeWidth="3" />
        {/* booster + flame */}
        <rect x="132" y="188" width="36" height="18" rx="4" fill={colorOf('booster', '#ffffff')} stroke="#453d58" strokeWidth="3" />
        <polygon points="138,206 162,206 150,232" fill="#ffb020" stroke="#f08c00" strokeWidth="2" />
        {/* body */}
        <path d="M150 22 C 182 62 190 120 184 192 L116 192 C110 120 118 62 150 22 Z"
          fill={colorOf('body', '#ffffff')} stroke="#453d58" strokeWidth="3" />
        {/* cockpit */}
        <circle cx="150" cy="92" r="24" fill={colorOf('cockpit', '#ffffff')} stroke="#453d58" strokeWidth="3" />
        <circle cx="142" cy="84" r="7" fill="#ffffff" opacity="0.75" />
        {emblem && <text x="150" y="162" fontSize="30" textAnchor="middle">{emblem.glyph}</text>}
        {/* English part labels */}
        <text x="52" y="132" fontSize="13" fontWeight="bold" fill="#ffffff">wing</text>
        <text x="196" y="88" fontSize="13" fontWeight="bold" fill="#ffffff">cockpit</text>
        <text x="196" y="202" fontSize="13" fontWeight="bold" fill="#ffffff">booster</text>
      </svg>
      {!finished && current.kind === 'color' && (
        <div className="catalog-brushes" role="group" aria-label={en ? `Colors for the ${current.partEn}` : `Culori pentru ${current.partRo}`}>
          {shipColors.map((color) => (
            <button key={color.id} type="button" className="catalog-brush" style={{ background: color.hex }}
              aria-label={en ? `${current.partEn} ${color.en}` : `${current.partRo} ${color.ro}`}
              onClick={() => choose(color.id)}>🎨</button>
          ))}
        </div>
      )}
      {!finished && current.kind === 'emblem' && (
        <div className="catalog-grid">
          {shipEmblems.map((item) => (
            <button key={item.id} type="button" className="catalog-tile"
              aria-label={en ? `emblem ${item.en}` : `emblemă ${item.ro}`}
              onClick={() => choose(item.id)}>{item.glyph}</button>
          ))}
        </div>
      )}
      {finished && <button type="button" className="learning-action" onClick={save}>{en ? 'Save my spaceship ↓' : 'Salvează nava spațială ↓'}</button>}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}
