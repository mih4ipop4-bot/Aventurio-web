// Second batch of catalog activities (activityCatalog.ts): animal sounds,
// odd one out, clap the syllables, abacus math, telling time, two choice
// stories and two faith-corner activities. Same rules as batch 1: progress
// under the catalog id, difficulty by age category (Gabriel 3–4, David 5–6,
// Liana 8+), warm feedback, wrong answers never punish or block, no external
// audio files (WebAudio tones + spoken onomatopoeia where available).
import { useState } from 'react'
import { useAppStore } from '../state/useAppStore'
import { playUiSound } from '../utils/sound'
import { activeAgeCategory } from '../domain/ageCategories'
import { CatalogCard, praise, tryAgain, useComplete, useEn } from './CatalogActivities'

/* ------------- Sunetele Animalelor / Animal Sounds (3–4) ------------- */

const animals = [
  { id: 'cow', emoji: '🐄', ro: 'vacă', en: 'cow', soundRo: 'Muuu!', soundEn: 'Moo!', freq: [220, 185] },
  { id: 'cat', emoji: '🐱', ro: 'pisică', en: 'cat', soundRo: 'Miau!', soundEn: 'Meow!', freq: [620, 520] },
  { id: 'owl', emoji: '🦉', ro: 'bufniță', en: 'owl', soundRo: 'Huhuu!', soundEn: 'Hoot!', freq: [390, 390] },
  { id: 'dog', emoji: '🐶', ro: 'câine', en: 'dog', soundRo: 'Ham-ham!', soundEn: 'Woof-woof!', freq: [300, 240] },
  { id: 'duck', emoji: '🦆', ro: 'rață', en: 'duck', soundRo: 'Mac-mac!', soundEn: 'Quack-quack!', freq: [480, 380] },
  { id: 'frog', emoji: '🐸', ro: 'broască', en: 'frog', soundRo: 'Oac-oac!', soundEn: 'Ribbit!', freq: [180, 140] }
]

/** Synthesized animal-ish tone + spoken onomatopoeia; both fully guarded. */
function playAnimalSound(enabled: boolean, freq: number[], spoken: string, en: boolean) {
  if (!enabled) return
  try {
    if (typeof window !== 'undefined' && typeof window.AudioContext !== 'undefined') {
      const context = new window.AudioContext()
      freq.forEach((value, index) => {
        const oscillator = context.createOscillator()
        const gain = context.createGain()
        const start = context.currentTime + index * 0.28
        oscillator.type = 'triangle'
        oscillator.frequency.setValueAtTime(value, start)
        oscillator.frequency.exponentialRampToValueAtTime(Math.max(80, value * 0.8), start + 0.22)
        gain.gain.setValueAtTime(0.0001, start)
        gain.gain.exponentialRampToValueAtTime(0.07, start + 0.03)
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.24)
        oscillator.connect(gain)
        gain.connect(context.destination)
        oscillator.start(start)
        oscillator.stop(start + 0.26)
        if (index === freq.length - 1) oscillator.onended = () => { void context.close() }
      })
    }
  } catch { /* sound is an enhancement */ }
  try {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(spoken)
      utterance.lang = en ? 'en-US' : 'ro-RO'
      utterance.rate = 0.85
      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(utterance)
    }
  } catch { /* voice is an enhancement */ }
}

export function AnimalSoundsActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const rounds = category.id === 'early' ? 4 : category.id === 'preschool' ? 5 : animals.length
  const optionCount = category.id === 'primary' ? 4 : 3
  const [round, setRound] = useState(0)
  const [heard, setHeard] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [locked, setLocked] = useState(false)
  const complete = useComplete('animal-sounds-3-4')
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const finished = round >= rounds
  const target = animals[round % animals.length]
  const options = [target, ...animals.filter((animal) => animal.id !== target.id).slice(0, optionCount - 1)]
    .sort((a, b) => (a.id.charCodeAt(0) + round) % 3 - (b.id.charCodeAt(0) + round) % 3)

  function listen() {
    playAnimalSound(soundEnabled, target.freq, en ? target.soundEn : target.soundRo, en)
    setHeard(true)
  }

  function choose(id: string) {
    if (finished || locked) return
    if (id === target.id) {
      playUiSound(soundEnabled, 'success')
      setFeedback(`${praise(en)} ${target.emoji} ${en ? `It is the ${target.en}: ${target.soundEn}` : `Este ${target.ro}: ${target.soundRo}`}`)
      if (round + 1 >= rounds) { complete(); setRound(round + 1) }
      else { setLocked(true); setTimeout(() => { setRound(round + 1); setHeard(false); setFeedback(''); setLocked(false) }, 1100) }
    } else {
      playUiSound(soundEnabled, 'tap')
      setFeedback(tryAgain(en))
    }
  }

  return (
    <CatalogCard eyebrow={en ? 'ANIMALS • AGES 3–4' : 'ANIMALE • 3–4 ANI'} title={en ? 'Animal Sounds' : 'Sunetele Animalelor'} icon="🐾">
      <p className="learning-description">
        {finished
          ? (en ? 'You recognized all the animals! 🐾' : 'Ai recunoscut toate animalele! 🐾')
          : en ? 'Listen to the sound, then tap the animal:' : 'Ascultă sunetul, apoi atinge animalul:'}
      </p>
      {!finished && (
        <>
          <button type="button" className="learning-action catalog-listen" onClick={listen}>
            🔊 {en ? 'Listen to the sound' : 'Ascultă sunetul'}{heard ? ` — „${en ? target.soundEn : target.soundRo}”` : ''}
          </button>
          <div className="catalog-grid">
            {options.map((animal) => (
              <button key={animal.id} type="button" className="catalog-tile" onClick={() => choose(animal.id)}
                aria-label={en ? animal.en : animal.ro}>{animal.emoji}</button>
            ))}
          </div>
        </>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Ce nu se potrivește? / Odd One Out (3–4, Jocuri) ------------- */

const oddRounds = [
  { items: ['🍎', '🍎', '🚗', '🍎'], odd: 2, ro: 'mașinuța', en: 'the little car' },
  { items: ['🐶', '🍌', '🐶', '🐶'], odd: 1, ro: 'banana', en: 'the banana' },
  { items: ['⭐', '⭐', '⭐', '🐟'], odd: 3, ro: 'peștele', en: 'the fish' },
  { items: ['⚽', '🚗', '🚗', '🚗'], odd: 0, ro: 'mingea', en: 'the ball' },
  { items: ['🌼', '🌼', '🎈', '🌼'], odd: 2, ro: 'balonul', en: 'the balloon' },
  { items: ['🐱', '🐱', '🐱', '🍓'], odd: 3, ro: 'căpșuna', en: 'the strawberry' }
]

export function OddOneOutGame() {
  const en = useEn()
  const category = activeAgeCategory()
  const rounds = category.id === 'early' ? 4 : oddRounds.length
  const [round, setRound] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [locked, setLocked] = useState(false)
  const complete = useComplete('odd-one-out-3-4')
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const finished = round >= rounds
  const current = oddRounds[round % oddRounds.length]

  function choose(index: number) {
    if (finished || locked) return
    if (index === current.odd) {
      playUiSound(soundEnabled, 'success')
      setFeedback(`${praise(en)} ${en ? `Yes, ${current.en} is different!` : `Da, ${current.ro} e diferită!`}`)
      if (round + 1 >= rounds) { complete(); setRound(round + 1) }
      else { setLocked(true); setTimeout(() => { setRound(round + 1); setFeedback(''); setLocked(false) }, 1000) }
    } else {
      playUiSound(soundEnabled, 'tap')
      setFeedback(en ? 'Those match each other. Find the different one 👀' : 'Acelea se potrivesc între ele. Găsește-o pe cea diferită 👀')
    }
  }

  return (
    <section className="memory-game" aria-label={en ? 'Odd one out' : 'Ce nu se potrivește?'}>
      <div className="game-toolbar">
        <div><span className="eyebrow">{en ? 'LOGIC • AGES 3–4' : 'LOGICĂ • 3–4 ANI'}</span><h2>{en ? 'Odd One Out' : 'Ce nu se potrivește?'}</h2></div>
        <div className="move-counter"><strong>{Math.min(round + 1, rounds)}/{rounds}</strong><span>{en ? 'round' : 'runda'}</span></div>
      </div>
      <p className="game-instructions">
        {finished
          ? (en ? 'You spotted every different one! 🔍' : 'Le-ai găsit pe toate cele diferite! 🔍')
          : en ? 'Three are the same, one is different. Tap the different one:' : 'Trei sunt la fel, una e diferită. Atinge-o pe cea diferită:'}
      </p>
      {!finished && (
        <div className="catalog-grid">
          {current.items.map((emoji, index) => (
            <button key={index} type="button" className="catalog-tile" onClick={() => choose(index)}
              aria-label={`${emoji} ${index + 1}`}>{emoji}</button>
          ))}
        </div>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </section>
  )
}

/* ------------- Desparte în silabe / Clap the Syllables (5–6) ------------- */

const syllableWords = {
  ro: [
    { emoji: '👩', display: 'ma-mă', syllables: 2 },
    { emoji: '🐶', display: 'că-țel', syllables: 2 },
    { emoji: '👵', display: 'bu-ni-că', syllables: 3 },
    { emoji: '🐱', display: 'pi-si-că', syllables: 3 },
    { emoji: '☀️', display: 'soa-re', syllables: 2 },
    { emoji: '🦋', display: 'flu-tu-re', syllables: 3 }
  ],
  en: [
    { emoji: '🍎', display: 'ap-ple', syllables: 2 },
    { emoji: '🐶', display: 'dog', syllables: 1 },
    { emoji: '🍌', display: 'ba-na-na', syllables: 3 },
    { emoji: '🐱', display: 'cat', syllables: 1 },
    { emoji: '☀️', display: 'sun-shine', syllables: 2 },
    { emoji: '🦋', display: 'but-ter-fly', syllables: 3 }
  ]
}

export function ClapSyllablesActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const words = en ? syllableWords.en : syllableWords.ro
  const rounds = category.id === 'early' ? 4 : words.length
  const [round, setRound] = useState(0)
  const [claps, setClaps] = useState(0)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [locked, setLocked] = useState(false)
  const complete = useComplete('clap-syllables-5-6')
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const finished = round >= rounds
  const current = words[round % words.length]

  function clap() {
    if (finished || locked) return
    playUiSound(soundEnabled, 'tap')
    setClaps((value) => Math.min(value + 1, 6))
  }

  function check() {
    if (finished || locked) return
    const right = claps === current.syllables
    playUiSound(soundEnabled, right ? 'success' : 'tap')
    const nextScore = score + (right ? 1 : 0)
    if (right) setScore(nextScore)
    setFeedback(right
      ? `${praise(en)} ${current.display} = ${current.syllables} ${en ? 'syllables' : 'silabe'} 👏`
      : en ? `Listen: ${current.display} has ${current.syllables} syllables. Next word!` : `Ascultă: ${current.display} are ${current.syllables} silabe. Următorul cuvânt!`)
    if (round + 1 >= rounds) { complete(Math.round((nextScore / rounds) * 100)); setRound(round + 1) }
    else { setLocked(true); setTimeout(() => { setRound(round + 1); setClaps(0); setFeedback(''); setLocked(false) }, 1200) }
  }

  return (
    <CatalogCard eyebrow={en ? 'SYLLABLES • AGES 5–6' : 'SILABE • 5–6 ANI'} title={en ? 'Clap the Syllables' : 'Desparte în silabe'} icon="👏">
      <p className="learning-description">
        {finished
          ? (en ? `You clapped ${score} of ${rounds} words right! 👏` : `Ai bătut corect ${score} din ${rounds} cuvinte! 👏`)
          : en ? 'Say the word slowly and tap the drum once for each syllable:' : 'Spune cuvântul rar și apasă toba o dată pentru fiecare silabă:'}
      </p>
      {!finished && (
        <>
          <div className="catalog-word"><span className="catalog-word-emoji">{current.emoji}</span><strong>{current.display}</strong></div>
          <div className="catalog-drum-row">
            <button type="button" className="catalog-drum" onClick={clap} aria-label={en ? 'Tap the drum' : 'Apasă toba'}>🥁</button>
            <span className="catalog-claps" aria-live="polite">{'👏'.repeat(claps) || '—'} {claps}</span>
            <button type="button" className="learning-action" onClick={() => setClaps(0)}>{en ? 'Start again' : 'De la capăt'}</button>
            <button type="button" className="learning-action" onClick={check}>{en ? 'I am done ✓' : 'Am terminat ✓'}</button>
          </div>
        </>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Adunări pe Degete & Abac / Abacus Math (5–6) ------------- */

const abacusProblems = {
  early: [ { a: 2, b: 1, op: '+' }, { a: 3, b: 2, op: '+' }, { a: 4, b: 1, op: '-' }, { a: 2, b: 3, op: '+' } ],
  preschool: [ { a: 4, b: 3, op: '+' }, { a: 9, b: 2, op: '-' }, { a: 7, b: 5, op: '+' }, { a: 12, b: 4, op: '-' }, { a: 8, b: 6, op: '+' }, { a: 15, b: 5, op: '-' } ],
  primary: [ { a: 9, b: 8, op: '+' }, { a: 17, b: 6, op: '-' }, { a: 11, b: 9, op: '+' }, { a: 20, b: 7, op: '-' }, { a: 13, b: 7, op: '+' }, { a: 18, b: 9, op: '-' }, { a: 14, b: 6, op: '+' }, { a: 16, b: 8, op: '-' } ]
} as const

export function AbacusMathActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const problems = abacusProblems[category.id]
  const [round, setRound] = useState(0)
  const [beads, setBeads] = useState(0)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [locked, setLocked] = useState(false)
  const complete = useComplete('abacus-math-5-6')
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const finished = round >= problems.length
  const current = problems[round % problems.length]
  const answer = current.op === '+' ? current.a + current.b : current.a - current.b

  function tapBead(index: number) {
    if (finished || locked) return
    playUiSound(soundEnabled, 'tap')
    // Abacus style: tapping a bead moves all beads up to it.
    setBeads(beads === index + 1 ? index : index + 1)
  }

  function check() {
    if (finished || locked) return
    const right = beads === answer
    playUiSound(soundEnabled, right ? 'success' : 'tap')
    const nextScore = score + (right ? 1 : 0)
    if (right) setScore(nextScore)
    setFeedback(right
      ? `${praise(en)} ${current.a} ${current.op} ${current.b} = ${answer} 🧮`
      : en ? `${current.a} ${current.op} ${current.b} = ${answer}. Next one!` : `${current.a} ${current.op} ${current.b} = ${answer}. Următoarea!`)
    if (round + 1 >= problems.length) { complete(Math.round((nextScore / problems.length) * 100)); setRound(round + 1) }
    else { setLocked(true); setTimeout(() => { setRound(round + 1); setBeads(0); setFeedback(''); setLocked(false) }, 1200) }
  }

  return (
    <CatalogCard eyebrow={en ? 'MATH 1–20 • AGES 5–6' : 'MATEMATICĂ 1–20 • 5–6 ANI'} title={en ? 'Abacus Math' : 'Adunări pe Degete & Abac'} icon="🧮">
      <p className="learning-description">
        {finished
          ? (en ? `You solved ${score} of ${problems.length} on the abacus! 🧮` : `Ai rezolvat ${score} din ${problems.length} pe abac! 🧮`)
          : en ? 'Move the beads to show the answer, then check:' : 'Mută bilele ca să arăți răspunsul, apoi verifică:'}
      </p>
      {!finished && (
        <>
          <div className="catalog-equation">{current.a} {current.op} {current.b} = ?</div>
          <div className="catalog-abacus" role="group" aria-label={en ? `Abacus, ${beads} beads moved` : `Abac, ${beads} bile mutate`}>
            {[0, 1].map((row) => (
              <div key={row} className="catalog-abacus-row">
                {Array.from({ length: 10 }, (_, i) => {
                  const index = row * 10 + i
                  return (
                    <button key={index} type="button" className={`catalog-bead ${index < beads ? 'moved' : ''}`}
                      onClick={() => tapBead(index)} aria-label={`${index + 1}`} aria-pressed={index < beads} />
                  )
                })}
              </div>
            ))}
          </div>
          <div className="catalog-drum-row">
            <span className="catalog-claps" aria-live="polite">{en ? 'Beads' : 'Bile'}: {beads}</span>
            <button type="button" className="learning-action" onClick={() => setBeads(0)}>{en ? 'Clear' : 'Șterge'}</button>
            <button type="button" className="learning-action" onClick={check}>{en ? 'Check ✓' : 'Verifică ✓'}</button>
          </div>
        </>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- Ceasul Poveștilor / Telling Time (5–6) ------------- */

const clockRounds = [
  { hour: 8, minute: 0, emoji: '🥣', ro: 'micul dejun', en: 'breakfast' },
  { hour: 12, minute: 0, emoji: '🍲', ro: 'prânzul', en: 'lunch' },
  { hour: 15, minute: 0, emoji: '⚽', ro: 'joaca în parc', en: 'playing in the park' },
  { hour: 20, minute: 0, emoji: '🌙', ro: 'somnul', en: 'bedtime' },
  { hour: 7, minute: 0, emoji: '🌅', ro: 'trezirea', en: 'waking up' },
  { hour: 18, minute: 0, emoji: '🍽️', ro: 'cina', en: 'dinner' }
]
const clockRoundsHalf = [
  { hour: 8, minute: 30, emoji: '🎒', ro: 'plecarea la școală', en: 'leaving for school' },
  { hour: 16, minute: 30, emoji: '📚', ro: 'temele', en: 'homework' }
]

const formatTime = (hour: number, minute: number) => `${hour}:${String(minute).padStart(2, '0')}`

export function TellingTimeActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const roundsData = category.id === 'primary' ? [...clockRounds, ...clockRoundsHalf] : clockRounds
  const rounds = category.id === 'early' ? 4 : roundsData.length
  const optionCount = category.id === 'early' ? 2 : 3
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [locked, setLocked] = useState(false)
  const complete = useComplete('telling-time-5-6')
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const finished = round >= rounds
  const current = roundsData[round % roundsData.length]
  const answer = formatTime(current.hour, current.minute)
  const distractors = [formatTime((current.hour + 1) % 24 || 12, current.minute), formatTime(Math.max(1, current.hour - 2), current.minute)]
  const options = [...new Set([answer, ...distractors])].slice(0, optionCount).sort()
  const hourAngle = ((current.hour % 12) + current.minute / 60) * 30
  const minuteAngle = current.minute * 6

  function choose(value: string) {
    if (finished || locked) return
    const right = value === answer
    playUiSound(soundEnabled, right ? 'success' : 'tap')
    const nextScore = score + (right ? 1 : 0)
    if (right) setScore(nextScore)
    setFeedback(right
      ? `${praise(en)} ${answer} — ${en ? current.en : current.ro} ${current.emoji}`
      : en ? `It is ${answer}, time for ${current.en}.` : `Este ${answer}, ora pentru ${current.ro}.`)
    if (round + 1 >= rounds) { complete(Math.round((nextScore / rounds) * 100)); setRound(round + 1) }
    else { setLocked(true); setTimeout(() => { setRound(round + 1); setFeedback(''); setLocked(false) }, 1100) }
  }

  return (
    <CatalogCard eyebrow={en ? 'TIME • AGES 5–6' : 'CEASUL • 5–6 ANI'} title={en ? 'Telling Time' : 'Ceasul Poveștilor'} icon="🕗">
      <p className="learning-description">
        {finished
          ? (en ? `You read ${score} of ${rounds} times right! 🕗` : `Ai citit corect ${score} din ${rounds} ore! 🕗`)
          : en ? `What time is it? It is time for ${current.en} ${current.emoji}` : `Cât e ceasul? E ora pentru ${current.ro} ${current.emoji}`}
      </p>
      {!finished && (
        <>
          <div className="catalog-clock" role="img" aria-label={en ? `Clock showing ${answer}` : `Ceas care arată ${answer}`}>
            <span className="catalog-clock-num n12">12</span><span className="catalog-clock-num n3">3</span>
            <span className="catalog-clock-num n6">6</span><span className="catalog-clock-num n9">9</span>
            <span className="catalog-hand hour" style={{ transform: `rotate(${hourAngle}deg)` }} />
            <span className="catalog-hand minute" style={{ transform: `rotate(${minuteAngle}deg)` }} />
            <span className="catalog-clock-center" />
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

/* ------------- Povești cu alegeri din catalog (3–4 și 5–6) ------------- */

type StoryStep = { emoji: string; ro: string; en: string; choices?: Array<{ ro: string; en: string; next: number }> }
type CatalogStoryData = { id: string; titleRo: string; titleEn: string; steps: StoryStep[] }

const hedgehogStory: CatalogStoryData = {
  id: 'hedgehog-leaf-3-4',
  titleRo: 'Ariciul care și-a pierdut frunza',
  titleEn: "The Hedgehog's Leaf",
  steps: [
    { emoji: '🦔', ro: 'Ariciul Tedi avea o frunză roșie și frumoasă, ca o umbreluță. Într-o dimineață, vântul a luat-o! „Unde e frunza mea?”', en: 'Tedi the hedgehog had a beautiful red leaf, like a little umbrella. One morning, the wind took it! "Where is my leaf?"',
      choices: [ { ro: 'Întreabă veverița 🐿️', en: 'Ask the squirrel 🐿️', next: 1 }, { ro: 'Caută lângă râu 🏞️', en: 'Look by the river 🏞️', next: 2 } ] },
    { emoji: '🐿️', ro: 'Veverița a spus: „Am văzut frunza zburând spre râu! Hai, te conduc eu.” Prietenii ajută întotdeauna.', en: 'The squirrel said: "I saw the leaf flying toward the river! Come, I will show you." Friends always help.',
      choices: [ { ro: 'Mergi cu veverița 🐿️', en: 'Go with the squirrel 🐿️', next: 2 } ] },
    { emoji: '🏞️', ro: 'Lângă râu, frunza plutea ca o bărcuță. Tedi a întins lăbuța încet, cu grijă...', en: 'By the river, the leaf floated like a little boat. Tedi reached out his paw slowly, carefully...',
      choices: [ { ro: 'Ia frunza cu grijă 🍂', en: 'Take the leaf gently 🍂', next: 3 } ] },
    { emoji: '🍂', ro: 'Tedi și-a regăsit frunza! „Mulțumesc, prieteni!” Acum frunza e și umbreluță, și bărcuță. Sfârșit. 🌟', en: 'Tedi found his leaf! "Thank you, friends!" Now the leaf is both an umbrella and a boat. The end. 🌟' }
  ]
}

const mayaStory: CatalogStoryData = {
  id: 'maya-bee-5-6',
  titleRo: 'Aventura lui Albinuța Maya',
  titleEn: 'Maya the Little Bee',
  steps: [
    { emoji: '🐝', ro: 'Albinuța Maya a ieșit dimineața după polen. În față sunt două câmpuri: unul curat, cu flori vesele, și unul plin de gunoaie.', en: 'Maya the little bee went out in the morning for pollen. Ahead are two fields: a clean one with happy flowers, and one full of litter.',
      choices: [ { ro: 'Câmpul curat 🌼', en: 'The clean field 🌼', next: 1 }, { ro: 'Câmpul cu gunoaie 🗑️', en: 'The littered field 🗑️', next: 2 } ] },
    { emoji: '🌼', ro: 'Florile curate i-au dat polen dulce și sănătate. Maya a umplut coșulețul repede și a ajutat florile să facă semințe noi.', en: 'The clean flowers gave her sweet, healthy pollen. Maya filled her basket quickly and helped the flowers make new seeds.',
      choices: [ { ro: 'Du polenul la stup 🍯', en: 'Take the pollen to the hive 🍯', next: 3 } ] },
    { emoji: '🗑️', ro: 'Pe câmpul cu gunoaie, florile erau triste și bolnave. Maya a tușit de la miros și nu a găsit polen bun. „Natura curată ne ajută pe toți!”', en: 'On the littered field, the flowers were sad and sick. Maya coughed from the smell and found no good pollen. "Clean nature helps us all!"',
      choices: [ { ro: 'Du-te la câmpul curat 🌼', en: 'Go to the clean field 🌼', next: 1 } ] },
    { emoji: '🍯', ro: 'La stup, toată familia s-a bucurat de miere. Maya a promis: „Voi păstra mereu natura curată!” Sfârșit. 🌟', en: 'At the hive, the whole family enjoyed the honey. Maya promised: "I will always keep nature clean!" The end. 🌟' }
  ]
}

function CatalogStory({ story, eyebrowRo, eyebrowEn }: { story: CatalogStoryData; eyebrowRo: string; eyebrowEn: string }) {
  const en = useEn()
  const [step, setStep] = useState(0)
  const complete = useComplete(story.id)
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const current = story.steps[step]
  const isEnd = !current.choices?.length

  function choose(next: number) {
    playUiSound(soundEnabled, 'tap')
    setStep(next)
    if (!story.steps[next].choices?.length) complete()
  }

  return (
    <article className="story-book catalog-story" aria-label={en ? story.titleEn : story.titleRo}>
      <div className="story-art" aria-hidden="true">{current.emoji}</div>
      <span className="eyebrow">{en ? eyebrowEn : eyebrowRo}</span>
      <h2>{en ? story.titleEn : story.titleRo}</h2>
      <p>{en ? current.en : current.ro}</p>
      <div className="story-choices">
        {current.choices?.map((choice) => (
          <button key={choice.next + choice.ro} type="button" className="story-choice" onClick={() => choose(choice.next)}>
            {en ? choice.en : choice.ro}<span>→</span>
          </button>
        ))}
        {isEnd && (
          <button type="button" className="learning-action" onClick={() => setStep(0)}>↻ {en ? 'Read again' : 'Citește din nou'}</button>
        )}
      </div>
    </article>
  )
}

export function HedgehogStory() {
  return <CatalogStory story={hedgehogStory} eyebrowRo="POVESTE • 3–4 ANI" eyebrowEn="STORY • AGES 3–4" />
}

export function MayaBeeStory() {
  return <CatalogStory story={mayaStory} eyebrowRo="POVESTE • 5–6 ANI" eyebrowEn="STORY • AGES 5–6" />
}

/* ------------- Credință extinsă (3–4 și 5–6) ------------- */

const natureElements = [
  { id: 'sun', emoji: '☀️', ro: 'soarele', en: 'the sun' },
  { id: 'flower', emoji: '🌼', ro: 'florile', en: 'the flowers' },
  { id: 'tree', emoji: '🌳', ro: 'copacii', en: 'the trees' },
  { id: 'bird', emoji: '🐦', ro: 'păsările', en: 'the birds' },
  { id: 'rain', emoji: '🌧️', ro: 'ploaia', en: 'the rain' }
]

export function WhoMadeSunActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const total = category.id === 'early' ? 4 : natureElements.length
  const elements = natureElements.slice(0, total)
  const [awake, setAwake] = useState<string[]>([])
  const [feedback, setFeedback] = useState('')
  const complete = useComplete('who-made-sun-3-4')
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const finished = awake.length >= total

  function tap(element: typeof natureElements[number]) {
    if (finished || awake.includes(element.id)) return
    playUiSound(soundEnabled, 'success')
    const next = [...awake, element.id]
    setAwake(next)
    setFeedback(en ? `God made ${element.en}. Thank You! 🙏` : `Dumnezeu a făcut ${element.ro}. Mulțumim! 🙏`)
    if (next.length >= total) complete()
  }

  return (
    <section className="faith-card catalog-faith" aria-label={en ? 'Who Made the Sun?' : 'Cine a făcut soarele și florile?'}>
      <div className="faith-icon">🌞</div>
      <span className="eyebrow">{en ? 'GRATITUDE • AGES 3–4' : 'RECUNOȘTINȚĂ • 3–4 ANI'}</span>
      <h2>{en ? 'Who Made the Sun?' : 'Cine a făcut soarele și florile?'}</h2>
      <p>
        {finished
          ? (en ? 'All creation is awake! We thank God and take care of nature. 🌍' : 'Toată creația s-a trezit! Îi mulțumim lui Dumnezeu și avem grijă de natură. 🌍')
          : en ? 'Tap each part of nature to wake it up and say thank you:' : 'Atinge fiecare parte a naturii ca s-o trezești și să spui mulțumesc:'}
      </p>
      <div className="catalog-grid">
        {elements.map((element) => (
          <button key={element.id} type="button" className={`catalog-tile ${awake.includes(element.id) ? 'found' : ''}`}
            onClick={() => tap(element)} aria-label={en ? element.en : element.ro} aria-pressed={awake.includes(element.id)}>
            {element.emoji}{awake.includes(element.id) ? ' ✨' : ''}
          </button>
        ))}
      </div>
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </section>
  )
}

const kindnessRounds = [
  { emoji: '🍎', ro: 'Ai două mere, iar prietenul tău nu are niciunul. Ce faci?', en: 'You have two apples and your friend has none. What do you do?',
    options: [ { ro: 'Îi dau un măr 🍎', en: 'I give him an apple 🍎', kind: true }, { ro: 'Le mănânc pe amândouă singur', en: 'I eat both by myself', kind: false } ] },
  { emoji: '🧸', ro: 'Un copil mai mic a căzut și plânge. Ce faci?', en: 'A smaller child fell and is crying. What do you do?',
    options: [ { ro: 'Îl ajut să se ridice 🤝', en: 'I help him get up 🤝', kind: true }, { ro: 'Trec mai departe', en: 'I walk away', kind: false } ] },
  { emoji: '✏️', ro: 'Colegul și-a uitat creionul acasă. Ce faci?', en: 'Your classmate forgot his pencil at home. What do you do?',
    options: [ { ro: 'Îi împrumut un creion ✏️', en: 'I lend him a pencil ✏️', kind: true }, { ro: 'Nu îi dau nimic', en: 'I give him nothing', kind: false } ] }
]

export function KindnessSharedActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const rounds = category.id === 'early' ? 2 : kindnessRounds.length
  const [round, setRound] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [locked, setLocked] = useState(false)
  const complete = useComplete('kindness-shared-5-6')
  const soundEnabled = useAppStore((s) => s.soundEnabled)
  const finished = round >= rounds
  const current = kindnessRounds[round % kindnessRounds.length]

  function choose(kind: boolean) {
    if (finished || locked) return
    playUiSound(soundEnabled, kind ? 'success' : 'tap')
    setFeedback(kind
      ? (en ? '💛 Kindness grows when we share it!' : '💛 Bunătatea crește când o împărțim!')
      : (en ? 'Think again: how would you feel? Kindness makes hearts happy 💛' : 'Gândește-te: cum te-ai simți tu? Bunătatea bucură inimile 💛'))
    if (!kind) return
    if (round + 1 >= rounds) { complete(); setRound(round + 1) }
    else { setLocked(true); setTimeout(() => { setRound(round + 1); setFeedback(''); setLocked(false) }, 1100) }
  }

  return (
    <section className="faith-card catalog-faith" aria-label={en ? 'Kindness Is Shared' : 'Bunătatea se Împarte'}>
      <div className="faith-icon">💛</div>
      <span className="eyebrow">{en ? 'KINDNESS • AGES 5–6' : 'BUNĂTATE • 5–6 ANI'}</span>
      <h2>{en ? 'Kindness Is Shared' : 'Bunătatea se Împarte'}</h2>
      <p>
        {finished
          ? (en ? 'You chose kindness every time! 💛' : 'Ai ales bunătatea de fiecare dată! 💛')
          : `${current.emoji} ${en ? current.en : current.ro}`}
      </p>
      {!finished && (
        <div className="story-choices">
          {current.options.map((option) => (
            <button key={option.ro} type="button" className="story-choice" onClick={() => choose(option.kind)}>
              {en ? option.en : option.ro}<span>→</span>
            </button>
          ))}
        </div>
      )}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </section>
  )
}
