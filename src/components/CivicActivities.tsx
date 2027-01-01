// Civic education module „Micii Cetățeni / Little Citizens” (Mihai,
// 2027-01-01): a sub-module of the Adventure World, one card, no extra
// main-menu entry. 13 activities across the four tracks (Gabriel 3–4,
// David 5–6, Liana 8+ for 7–10 and 11–12), progress recorded under the
// civic-* catalog ids, warm feedback, wrong answers never punish.
// Offline missions are parent-checkable daily cards stored locally;
// finishing all three earns a star, skipping a day loses nothing.
import { useState } from 'react'
import { useAppStore } from '../state/useAppStore'
import { progressRepository } from '../data/progressRepository'
import { playUiSound } from '../utils/sound'
import { activeAgeCategory, limitOptions } from '../domain/ageCategories'
import { localDayKey } from '../domain/platformPhase2'
import { CatalogCard, praise, tryAgain, useComplete, useEn } from './CatalogActivities'

function useSound() {
  return useAppStore((s) => s.soundEnabled)
}

/** Round count by category: Gabriel short, David medium, Liana full. */
function useRounds(full: number) {
  const category = activeAgeCategory()
  return category.id === 'early' ? Math.min(3, full) : category.id === 'preschool' ? Math.min(4, full) : full
}

type QuizRound = { qRo: string; qEn: string; optionsRo: string[]; optionsEn: string[]; answer: number; whyRo?: string; whyEn?: string }

/** Shared warm quiz flow: wrong answers retry gently, score softens. */
function CivicQuiz({ rounds, activityId, doneRo, doneEn, visual }: {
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
      setBusy(true)
      const why = en ? current.whyEn : current.whyRo
      setFeedback(praise(en) + (why ? ` ${why}` : ''))
      setTimeout(() => {
        if (round + 1 >= count) complete(Math.max(60, 100 - mistakes * 10))
        setRound(round + 1); setFeedback(''); setBusy(false)
      }, 800)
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

const eyebrow = (en: boolean, ro: string, enText: string) => (en ? enText : ro)

/* ------------- 3–4: Cuvintele magice / Magic Words ------------- */

const magicRounds: QuizRound[] = [
  { qRo: 'Vrei o jucărie de la un prieten. Ce cuvânt magic spui?', qEn: 'You want a toy from a friend. Which magic word do you say?', optionsRo: ['Te rog', 'Dă-mi!', 'Acum!'], optionsEn: ['Please', 'Give me!', 'Now!'], answer: 0 },
  { qRo: 'Bunica ți-a dat un măr. Ce spui?', qEn: 'Grandma gave you an apple. What do you say?', optionsRo: ['Pa!', 'Mulțumesc', 'Nu vreau'], optionsEn: ['Bye!', 'Thank you', "I don't want it"], answer: 1 },
  { qRo: 'Ai lovit din greșeală turnul prietenului. Ce spui?', qEn: "You accidentally knocked your friend's tower. What do you say?", optionsRo: ['Iartă-mă', 'Ha ha!', 'Nu eu!'], optionsEn: ['Sorry', 'Ha ha!', 'Not me!'], answer: 0 },
  { qRo: 'Intri în clasă dimineața. Ce spui?', qEn: 'You walk into class in the morning. What do you say?', optionsRo: ['Bună ziua!', 'Taci!', 'Pa pa!'], optionsEn: ['Good morning!', 'Be quiet!', 'Bye bye!'], answer: 0 }
]

export function MagicWordsActivity() {
  const en = useEn()
  return (
    <CatalogCard eyebrow={eyebrow(en, 'MICII CETĂȚENI • 3–4 ANI', 'LITTLE CITIZENS • AGES 3–4')} title={en ? 'Magic Words' : 'Cuvintele magice'} icon="🪄">
      <CivicQuiz rounds={magicRounds} activityId="civic-magic-words-3-4"
        doneRo="Cuvintele magice deschid inimi! Te rog, mulțumesc, iartă-mă, bună ziua! 🌟"
        doneEn="Magic words open hearts! Please, thank you, sorry, good morning! 🌟" />
    </CatalogCard>
  )
}

/* ------------- 3–4: Împărțim și ne jucăm / Sharing Time ------------- */

const sharingRounds: QuizRound[] = [
  { qRo: 'E un singur leagăn și un prieten așteaptă. Ce faci?', qEn: 'There is one swing and a friend is waiting. What do you do?', optionsRo: ['Stau mult, mult', 'Ne dăm pe rând', 'Plec supărat'], optionsEn: ['Stay a long, long time', 'We take turns', 'Leave upset'], answer: 1 },
  { qRo: 'Ai multe creioane, prietenul nu are niciunul. Ce faci?', qEn: 'You have many crayons, your friend has none. What do you do?', optionsRo: ['Îi dau și lui', 'Le ascund', 'Le țin pe toate'], optionsEn: ['Share some with them', 'Hide them', 'Keep them all'], answer: 0 },
  { qRo: 'Prietenul se joacă acum cu mașinuța. Tu ce faci?', qEn: 'Your friend is playing with the car now. What do you do?', optionsRo: ['I-o iau din mână', 'Aștept rândul meu', 'Plâng tare'], optionsEn: ['Grab it away', 'Wait for my turn', 'Cry loudly'], answer: 1 },
  { qRo: 'Ați construit împreună un turn mare. Cum vă simțiți?', qEn: 'You built a big tower together. How do you feel?', optionsRo: ['Bucuroși amândoi', 'Supărați', 'Obosiți de ceartă'], optionsEn: ['Happy, both of us', 'Upset', 'Tired of arguing'], answer: 0 }
]

export function SharingTimeActivity() {
  const en = useEn()
  return (
    <CatalogCard eyebrow={eyebrow(en, 'MICII CETĂȚENI • 3–4 ANI', 'LITTLE CITIZENS • AGES 3–4')} title={en ? 'Sharing Time' : 'Împărțim și ne jucăm'} icon="🧸">
      <CivicQuiz rounds={sharingRounds} activityId="civic-sharing-3-4"
        doneRo="Împărțitul face joaca mai frumoasă pentru toată lumea! 🌈"
        doneEn="Sharing makes play nicer for everyone! 🌈" />
    </CatalogCard>
  )
}

/* ------------- 3–4: Cine ne ajută în oraș? / Community Helpers ------------- */

const helperRounds: QuizRound[] = [
  { qRo: '🚒 Cine stinge focul cu furtunul cu apă?', qEn: '🚒 Who puts out fires with a water hose?', optionsRo: ['Pompierul', 'Medicul', 'Învățătoarea'], optionsEn: ['The firefighter', 'The doctor', 'The teacher'], answer: 0 },
  { qRo: '🩺 Cine te ascultă cu stetoscopul când ești bolnav?', qEn: '🩺 Who listens with a stethoscope when you are ill?', optionsRo: ['Polițistul', 'Medicul', 'Gunoierul'], optionsEn: ['The police officer', 'The doctor', 'The bin collector'], answer: 1 },
  { qRo: '🚓 Cine ajută mașinile și oamenii să circule în siguranță?', qEn: '🚓 Who helps cars and people travel safely?', optionsRo: ['Învățătoarea', 'Pompierul', 'Polițistul'], optionsEn: ['The teacher', 'The firefighter', 'The police officer'], answer: 2 },
  { qRo: '📚 Cine te învață litere și povești la grădiniță?', qEn: '📚 Who teaches you letters and stories at kindergarten?', optionsRo: ['Învățătoarea', 'Medicul', 'Polițistul'], optionsEn: ['The teacher', 'The doctor', 'The police officer'], answer: 0 },
  { qRo: '🗑️ Cine ia gunoiul ca orașul să fie curat?', qEn: '🗑️ Who takes the rubbish away so the town stays clean?', optionsRo: ['Pompierul', 'Gunoierul', 'Învățătoarea'], optionsEn: ['The firefighter', 'The bin collector', 'The teacher'], answer: 1 }
]

export function CommunityHelpersActivity() {
  const en = useEn()
  return (
    <CatalogCard eyebrow={eyebrow(en, 'MICII CETĂȚENI • 3–4 ANI', 'LITTLE CITIZENS • AGES 3–4')} title={en ? 'Community Helpers' : 'Cine ne ajută în oraș?'} icon="🏙️">
      <CivicQuiz rounds={helperRounds} activityId="civic-helpers-3-4"
        doneRo="Cunoști eroii orașului! Fiecare meserie ne ajută. 🏙️"
        doneEn="You know the town heroes! Every job helps us. 🏙️" />
    </CatalogCard>
  )
}

/* ------------- 5–6: Semaforul și trecerea / Safe Crossing ------------- */

const crossingRounds: Array<QuizRound & { light: 'red' | 'yellow' | 'green' | 'zebra' }> = [
  { light: 'red', qRo: 'Semaforul pentru pietoni e roșu. Ce faci?', qEn: 'The pedestrian light is red. What do you do?', optionsRo: ['Aștept pe trotuar', 'Traversez repede', 'Alerg'], optionsEn: ['Wait on the pavement', 'Cross quickly', 'Run'], answer: 0, whyRo: 'Roșu înseamnă STOP pentru pietoni.', whyEn: 'Red means STOP for pedestrians.' },
  { light: 'green', qRo: 'Semaforul e verde. Ce faci înainte să pășești?', qEn: 'The light is green. What do you do before stepping out?', optionsRo: ['Privesc stânga-dreapta', 'Închid ochii', 'Alerg fără să privesc'], optionsEn: ['Look left and right', 'Close my eyes', 'Run without looking'], answer: 0, whyRo: 'Chiar și pe verde, ne asigurăm întâi.', whyEn: 'Even on green, we check first.' },
  { light: 'zebra', qRo: 'Unde traversăm strada în siguranță?', qEn: 'Where do we cross the road safely?', optionsRo: ['Printre mașini', 'Pe zebră, cu un adult', 'Oriunde'], optionsEn: ['Between cars', 'On the zebra crossing, with an adult', 'Anywhere'], answer: 1 },
  { light: 'yellow', qRo: 'Semaforul e galben și ești încă pe trotuar. Ce faci?', qEn: 'The light is yellow and you are still on the pavement. What do you do?', optionsRo: ['Aștept verdele', 'Traversez în fugă', 'Mă joc pe zebră'], optionsEn: ['Wait for green', 'Dash across', 'Play on the crossing'], answer: 0, whyRo: 'Galbenul ne spune să așteptăm.', whyEn: 'Yellow tells us to wait.' },
  { light: 'green', qRo: 'Cum traversăm pe zebră?', qEn: 'How do we cross on the zebra?', optionsRo: ['Mergând calm, privind în jur', 'Alergând', 'Cu ochii în telefon'], optionsEn: ['Walking calmly, looking around', 'Running', 'Eyes on a phone'], answer: 0 }
]

export function SafeCrossingActivity() {
  const en = useEn()
  return (
    <CatalogCard eyebrow={eyebrow(en, 'MICII CETĂȚENI • 5–6 ANI', 'LITTLE CITIZENS • AGES 5–6')} title={en ? 'Safe Crossing' : 'Semaforul și trecerea'} icon="🚦">
      <CivicQuiz rounds={crossingRounds} activityId="civic-safe-crossing-5-6"
        doneRo="Pieton atent! Roșu aștepți, verde te asiguri și traversezi calm. 🚦"
        doneEn="Careful pedestrian! Red you wait, green you check and cross calmly. 🚦"
        visual={(round) => {
          const light = crossingRounds[Math.min(round, crossingRounds.length - 1)].light
          return (
            <div className="civic-traffic" aria-hidden="true">
              <span className={`civic-light${light === 'red' ? ' on-red' : ''}`} />
              <span className={`civic-light${light === 'yellow' ? ' on-yellow' : ''}`} />
              <span className={`civic-light${light === 'green' ? ' on-green' : ''}`} />
              <span className="civic-zebra">🦓 {en ? 'zebra crossing' : 'trecere de pietoni'}</span>
            </div>
          )
        }} />
    </CatalogCard>
  )
}

/* ------------- 5–6: Reciclăm împreună / Sort the Recycling ------------- */

type WasteItem = { emoji: string; bin: string; ro: string; en: string }
const bins = [
  { id: 'paper', emoji: '🔵', ro: 'Hârtie', en: 'Paper' },
  { id: 'plastic', emoji: '🟡', ro: 'Plastic/metal', en: 'Plastic/metal' },
  { id: 'glass', emoji: '🟢', ro: 'Sticlă', en: 'Glass' },
  { id: 'bio', emoji: '🟤', ro: 'Biodegradabil', en: 'Biodegradable' }
]
const wasteItems: WasteItem[] = [
  { emoji: '📰', bin: 'paper', ro: 'ziar vechi', en: 'old newspaper' },
  { emoji: '🍌', bin: 'bio', ro: 'coajă de banană', en: 'banana peel' },
  { emoji: '🧴', bin: 'plastic', ro: 'sticlă de plastic', en: 'plastic bottle' },
  { emoji: '🍾', bin: 'glass', ro: 'borcan de sticlă', en: 'glass jar' },
  { emoji: '📦', bin: 'paper', ro: 'cutie de carton', en: 'cardboard box' },
  { emoji: '🥫', bin: 'plastic', ro: 'conservă de metal', en: 'metal can' },
  { emoji: '🍎', bin: 'bio', ro: 'cotor de măr', en: 'apple core' },
  { emoji: '🫙', bin: 'glass', ro: 'sticlă de gem', en: 'jam jar' }
]

export function RecyclingActivity() {
  const en = useEn()
  const count = useRounds(wasteItems.length)
  const [index, setIndex] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)
  const complete = useComplete('civic-recycling-5-6')
  const soundEnabled = useSound()
  const finished = index >= count
  const item = wasteItems[Math.min(index, count - 1)]

  function sort(binId: string) {
    if (finished || busy) return
    if (binId === item.bin) {
      playUiSound(soundEnabled, 'success')
      setBusy(true); setFeedback(praise(en))
      setTimeout(() => {
        if (index + 1 >= count) complete(Math.max(60, 100 - mistakes * 10))
        setIndex(index + 1); setFeedback(''); setBusy(false)
      }, 800)
    } else {
      playUiSound(soundEnabled, 'tap')
      setMistakes(mistakes + 1); setFeedback(tryAgain(en))
    }
  }

  return (
    <CatalogCard eyebrow={eyebrow(en, 'MICII CETĂȚENI • 5–6 ANI', 'LITTLE CITIZENS • AGES 5–6')} title={en ? 'Sort the Recycling' : 'Reciclăm împreună'} icon="♻️">
      {finished
        ? <p className="learning-description">{en ? 'Eco hero! Everything sorted in the right bin. ♻️' : 'Eco-erou! Totul e sortat în pubela potrivită. ♻️'}</p>
        : (
          <>
            <p className="learning-description">
              {en ? `Item ${index + 1}/${count}. Where does this go? ` : `Obiectul ${index + 1}/${count}. Unde îl aruncăm? `}
              <strong>{item.emoji} {en ? item.en : item.ro}</strong>
            </p>
            <div className="answer-options civic-bins">
              {bins.map((bin) => (
                <button key={bin.id} type="button" onClick={() => sort(bin.id)}>{bin.emoji} {en ? bin.en : bin.ro}</button>
              ))}
            </div>
            <p className="quiz-feedback" aria-live="polite">{feedback}</p>
          </>
        )}
    </CatalogCard>
  )
}

/* ------------- 5–6: Prietenul bun / Good Friend Quiz ------------- */

const friendRounds: QuizRound[] = [
  { qRo: 'Un coleg a scăpat creioanele pe jos. Ce faci?', qEn: 'A classmate dropped their crayons. What do you do?', optionsRo: ['Îl ajut să le adune', 'Trec mai departe'], optionsEn: ['Help pick them up', 'Walk past'], answer: 0 },
  { qRo: 'Un copil nou stă singur în pauză. Ce faci?', qEn: 'A new child stands alone at break time. What do you do?', optionsRo: ['Îl ignor', 'Îl invit la joacă'], optionsEn: ['Ignore them', 'Invite them to play'], answer: 1 },
  { qRo: 'Prietenul tău e trist azi. Ce ajută cel mai mult?', qEn: 'Your friend is sad today. What helps most?', optionsRo: ['Îl întreb ce s-a întâmplat', 'Râd de el'], optionsEn: ['Ask what happened', 'Laugh at them'], answer: 0 },
  { qRo: 'Ai câștigat jocul, prietenul a pierdut. Ce spui?', qEn: 'You won the game, your friend lost. What do you say?', optionsRo: ['Ești slab!', 'Ai jucat bine, mai încercăm?'], optionsEn: ["You're weak!", 'You played well, shall we try again?'], answer: 1 },
  { qRo: 'Cineva te împinge din greșeală și își cere iertare. Ce faci?', qEn: 'Someone bumps you by accident and says sorry. What do you do?', optionsRo: ['Îl împing înapoi', 'Spun: e în regulă'], optionsEn: ['Push them back', "Say: it's okay"], answer: 1 }
]

export function GoodFriendActivity() {
  const en = useEn()
  return (
    <CatalogCard eyebrow={eyebrow(en, 'MICII CETĂȚENI • 5–6 ANI', 'LITTLE CITIZENS • AGES 5–6')} title={en ? 'Good Friend Quiz' : 'Prietenul bun'} icon="🤝">
      <CivicQuiz rounds={friendRounds} activityId="civic-good-friend-5-6"
        doneRo="Ești un prieten de nădejde! Bunătatea se învață zi de zi. 🤝"
        doneEn="You are a reliable friend! Kindness is learned day by day. 🤝" />
    </CatalogCard>
  )
}

/* ------------- 7–10: Constituția clasei / Classroom Rules ------------- */

const classRules = [
  { ro: 'Ascultăm când vorbește altcineva', en: 'We listen when someone speaks', good: true },
  { ro: 'Luăm lucrurile altora fără voie', en: "We take others' things without asking", good: false },
  { ro: 'Ne respectăm unii pe alții', en: 'We respect each other', good: true },
  { ro: 'Ajutăm colegul care are nevoie', en: 'We help a classmate in need', good: true },
  { ro: 'Strigăm peste vocele celorlalți', en: 'We shout over other voices', good: false },
  { ro: 'Păstrăm ordinea și curățenia', en: 'We keep things tidy and clean', good: true },
  { ro: 'Venim la timp și pregătiți', en: 'We arrive on time and prepared', good: true },
  { ro: 'Râdem de greșelile altora', en: "We laugh at others' mistakes", good: false }
]

export function ClassRulesActivity() {
  const en = useEn()
  const [picked, setPicked] = useState<number[]>([])
  const [feedback, setFeedback] = useState('')
  const complete = useComplete('civic-class-rules-7-10')
  const soundEnabled = useSound()
  const target = activeAgeCategory().id === 'early' ? 3 : activeAgeCategory().id === 'preschool' ? 4 : 5
  const finished = picked.length >= target

  function tap(index: number) {
    if (finished || picked.includes(index)) return
    if (classRules[index].good) {
      playUiSound(soundEnabled, 'success')
      const next = [...picked, index]
      setPicked(next); setFeedback(praise(en))
      if (next.length >= target) complete(100)
    } else {
      playUiSound(soundEnabled, 'tap')
      setFeedback(en ? 'Hmm, that rule would not help the class. Try another! 💪' : 'Hmm, regula asta nu ar ajuta clasa. Încearcă alta! 💪')
    }
  }

  return (
    <CatalogCard eyebrow={eyebrow(en, 'MICII CETĂȚENI • 8+ ANI', 'LITTLE CITIZENS • AGES 8+')} title={en ? 'Classroom Rules Builder' : 'Constituția clasei'} icon="📜">
      <p className="learning-description">
        {finished
          ? (en ? 'Your class constitution is ready: listening, respect, help, order, punctuality! 📜' : 'Constituția clasei e gata: ascultare, respect, ajutor, ordine, punctualitate! 📜')
          : (en ? `Choose the ${target} fair rules for a happy class (${picked.length}/${target} chosen).` : `Alege cele ${target} reguli corecte pentru o clasă fericită (${picked.length}/${target} alese).`)}
      </p>
      <div className="civic-rule-list">
        {classRules.map((rule, index) => (
          <button key={rule.ro} type="button" disabled={picked.includes(index)}
            className={picked.includes(index) ? 'civic-rule picked' : 'civic-rule'} onClick={() => tap(index)}>
            {picked.includes(index) ? '✅ ' : ''}{en ? rule.en : rule.ro}
          </button>
        ))}
      </div>
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- 7–10: Drepturi și responsabilități ------------- */

const rightsRounds: QuizRound[] = [
  { qRo: 'Ai dreptul la educație. Care e responsabilitatea ta?', qEn: 'You have the right to education. What is your responsibility?', optionsRo: ['Să învăț și să respect profesorii', 'Să nu merg la școală', 'Să deranjez ora'], optionsEn: ['To learn and respect teachers', 'To skip school', 'To disturb the lesson'], answer: 0 },
  { qRo: 'Ai dreptul la joacă. Care e responsabilitatea ta?', qEn: 'You have the right to play. What is your responsibility?', optionsRo: ['Să iau jucăriile altora', 'Să mă joc fără să rănesc pe nimeni', 'Să stric jocul'], optionsEn: ["To take others' toys", 'To play without hurting anyone', 'To spoil the game'], answer: 1 },
  { qRo: 'Ai dreptul la sănătate. Care e responsabilitatea ta?', qEn: 'You have the right to health. What is your responsibility?', optionsRo: ['Să mă spăl pe mâini și să dorm destul', 'Să mănânc doar dulciuri', 'Să nu dorm noaptea'], optionsEn: ['To wash my hands and sleep enough', 'To eat only sweets', 'To stay up all night'], answer: 0 },
  { qRo: 'Ai dreptul să spui ce gândești. Care e responsabilitatea ta?', qEn: 'You have the right to say what you think. What is your responsibility?', optionsRo: ['Să jignesc pe alții', 'Să vorbesc respectuos și să ascult', 'Să mint'], optionsEn: ['To insult others', 'To speak respectfully and listen', 'To lie'], answer: 1 },
  { qRo: 'Ai dreptul la un mediu curat. Care e responsabilitatea ta?', qEn: 'You have the right to a clean environment. What is your responsibility?', optionsRo: ['Să arunc gunoiul pe jos', 'Să reciclez și să păstrez curățenia', 'Să rup florile din parc'], optionsEn: ['To litter', 'To recycle and keep things clean', 'To pick park flowers'], answer: 1 }
]

export function RightsDutiesActivity() {
  const en = useEn()
  return (
    <CatalogCard eyebrow={eyebrow(en, 'MICII CETĂȚENI • 8+ ANI', 'LITTLE CITIZENS • AGES 8+')} title={en ? 'Rights & Duties' : 'Drepturi și responsabilități'} icon="⚖️">
      <CivicQuiz rounds={rightsRounds} activityId="civic-rights-duties-7-10"
        doneRo="Fiecare drept vine cu o responsabilitate — le-ai potrivit pe toate! ⚖️"
        doneEn="Every right comes with a responsibility — you matched them all! ⚖️" />
    </CatalogCard>
  )
}

/* ------------- 7–10: Micii Primari / Junior Mayor ------------- */

const mayorProjects = [
  { id: 'park', emoji: '🌳', ro: 'Parc', en: 'Park' },
  { id: 'library', emoji: '📚', ro: 'Bibliotecă', en: 'Library' },
  { id: 'bikes', emoji: '🚲', ro: 'Piste de biciclete', en: 'Bike lanes' },
  { id: 'hospital', emoji: '🏥', ro: 'Spital', en: 'Hospital' }
]

export function JuniorMayorActivity() {
  const en = useEn()
  const category = activeAgeCategory()
  const budget = category.id === 'early' ? 6 : category.id === 'preschool' ? 8 : 10
  const [alloc, setAlloc] = useState<Record<string, number>>({ park: 0, library: 0, bikes: 0, hospital: 0 })
  const [feedback, setFeedback] = useState('')
  const [done, setDone] = useState(false)
  const complete = useComplete('civic-junior-mayor-7-10')
  const soundEnabled = useSound()
  const spent = Object.values(alloc).reduce((a, b) => a + b, 0)
  const left = budget - spent

  function change(id: string, delta: number) {
    if (done) return
    const next = (alloc[id] ?? 0) + delta
    if (next < 0 || spent + delta > budget) return
    playUiSound(soundEnabled, 'tap')
    setAlloc({ ...alloc, [id]: next }); setFeedback('')
  }

  function confirm() {
    if (done) return
    if (left > 0) {
      setFeedback(en ? `You still have ${left} city stars to share. Every project could use a little help!` : `Mai ai ${left} stele ale orașului de împărțit. Fiecare proiect are nevoie de puțin ajutor!`)
      return
    }
    if (Object.values(alloc).some((v) => v === 0)) {
      setFeedback(en ? 'A fair mayor gives every project at least 1 star. Can you rebalance?' : 'Un primar corect dă fiecărui proiect măcar 1 stea. Poți reechilibra?')
      return
    }
    playUiSound(soundEnabled, 'success')
    setDone(true); complete(100)
  }

  return (
    <CatalogCard eyebrow={eyebrow(en, 'MICII CETĂȚENI • 8+ ANI', 'LITTLE CITIZENS • AGES 8+')} title={en ? 'Junior Mayor' : 'Simulare: Micii Primari'} icon="🏛️">
      <p className="learning-description">
        {done
          ? (en ? 'The town thanks you, Mayor! A balanced budget helps everyone. 🏛️' : 'Orașul îți mulțumește, domnule Primar! Un buget echilibrat ajută pe toată lumea. 🏛️')
          : (en ? `You have ${budget} city stars. Share them between the projects — ${left} left.` : `Ai ${budget} stele ale orașului. Împarte-le între proiecte — au rămas ${left}.`)}
      </p>
      <div className="civic-mayor">
        {mayorProjects.map((project) => (
          <div key={project.id} className="civic-mayor-row">
            <span>{project.emoji} {en ? project.en : project.ro}: <strong>{alloc[project.id]} ⭐</strong></span>
            <span className="civic-mayor-buttons">
              <button type="button" aria-label={`${en ? 'Remove star from' : 'Ia o stea de la'} ${en ? project.en : project.ro}`} onClick={() => change(project.id, -1)}>−</button>
              <button type="button" aria-label={`${en ? 'Add star to' : 'Adaugă o stea la'} ${en ? project.en : project.ro}`} onClick={() => change(project.id, 1)}>+</button>
            </span>
          </div>
        ))}
      </div>
      {!done && <button type="button" className="civic-confirm" onClick={confirm}>{en ? 'Approve the budget' : 'Aprobă bugetul'}</button>}
      <p className="quiz-feedback" aria-live="polite">{feedback}</p>
    </CatalogCard>
  )
}

/* ------------- 7–10: Urgențe și 112 / Emergency Helper ------------- */

const emergencyRounds: QuizRound[] = [
  { qRo: 'Când sunăm la 112?', qEn: 'When do we call 112?', optionsRo: ['Când e o urgență adevărată', 'Când ne plictisim', 'Ca glumă'], optionsEn: ['In a real emergency', 'When we are bored', 'As a joke'], answer: 0, whyRo: '112 e doar pentru urgențe reale.', whyEn: '112 is only for real emergencies.' },
  { qRo: 'Un vecin a căzut și nu se poate ridica. Ce faci?', qEn: 'A neighbour fell and cannot get up. What do you do?', optionsRo: ['Chem un adult și sunăm la 112', 'Îl las acolo', 'Filmez'], optionsEn: ['Call an adult and phone 112', 'Leave them there', 'Film it'], answer: 0 },
  { qRo: 'Ce spui la telefon cu 112?', qEn: 'What do you say on the phone to 112?', optionsRo: ['Cine sunt, unde sunt, ce s-a întâmplat', 'O glumă', 'Nimic, închid'], optionsEn: ['Who I am, where I am, what happened', 'A joke', 'Nothing, I hang up'], answer: 0 },
  { qRo: 'Ți-ai pierdut jucăria preferată. Suni la 112?', qEn: 'You lost your favourite toy. Do you call 112?', optionsRo: ['Da, imediat', 'Nu, cer ajutor unui adult', 'Da, de multe ori'], optionsEn: ['Yes, at once', 'No, I ask an adult for help', 'Yes, many times'], answer: 1, whyRo: 'Nu e o urgență; un adult te ajută.', whyEn: 'That is not an emergency; an adult can help.' },
  { qRo: 'De ce nu facem glume la 112?', qEn: 'Why do we never joke-call 112?', optionsRo: ['Pentru că ține linia ocupată pentru cine are nevoie', 'Pentru că e amuzant', 'Nu contează'], optionsEn: ['It blocks the line for someone in need', 'Because it is funny', 'It does not matter'], answer: 0 }
]

export function EmergencyHelperActivity() {
  const en = useEn()
  return (
    <CatalogCard eyebrow={eyebrow(en, 'MICII CETĂȚENI • 8+ ANI', 'LITTLE CITIZENS • AGES 8+')} title={en ? 'Emergency Helper: 112' : 'Urgențe și 112'} icon="🆘">
      <p className="learning-description">{en ? 'Learn when 112 helps — we never call it for fun, and we always tell an adult too.' : 'Învață când ajută 112 — nu sunăm niciodată în glumă și anunțăm mereu și un adult.'}</p>
      <CivicQuiz rounds={emergencyRounds} activityId="civic-emergency-112-7-10"
        doneRo="Știi cum funcționează 112: urgențe reale, informații clare, adult anunțat. 🆘"
        doneEn="You know how 112 works: real emergencies, clear information, an adult told too. 🆘" />
    </CatalogCard>
  )
}

/* ------------- 11–12: Votul și decizia de grup ------------- */

const votingRounds: QuizRound[] = [
  { qRo: 'Clasa alege destinația excursiei. 15 votează pădurea, 10 muzeul. Ce se decide?', qEn: 'The class picks a trip. 15 vote forest, 10 museum. What is decided?', optionsRo: ['Pădurea, prin majoritate', 'Muzeul', 'Nimic, ne certăm'], optionsEn: ['The forest, by majority', 'The museum', 'Nothing, we argue'], answer: 0 },
  { qRo: 'Ai pierdut votul. Ce faci respectuos?', qEn: 'You lost the vote. What is the respectful thing?', optionsRo: ['Sabotez planul', 'Accept decizia și particip', 'Nu mai vorbesc cu nimeni'], optionsEn: ['Sabotage the plan', 'Accept the decision and join in', 'Stop talking to everyone'], answer: 1 },
  { qRo: 'Ce înseamnă consens?', qEn: 'What does consensus mean?', optionsRo: ['Toți sunt de acord cu o soluție', 'Cel mai tare câștigă', 'Nu se decide nimic'], optionsEn: ['Everyone agrees on a solution', 'The loudest wins', 'Nothing is decided'], answer: 0 },
  { qRo: 'Cum îți susții ideea într-o dezbatere?', qEn: 'How do you support your idea in a debate?', optionsRo: ['Cu argumente și exemple', 'Strigând mai tare', 'Jignind ceilalți'], optionsEn: ['With arguments and examples', 'By shouting louder', 'By insulting others'], answer: 0 },
  { qRo: 'Un coleg are altă părere decât tine. Ce e corect?', qEn: 'A classmate disagrees with you. What is right?', optionsRo: ['Îl ascult, chiar dacă nu sunt de acord', 'Îl exclud din grup', 'Îi spun să tacă'], optionsEn: ['Listen, even if I disagree', 'Exclude them from the group', 'Tell them to be quiet'], answer: 0 }
]

export function VotingActivity() {
  const en = useEn()
  return (
    <CatalogCard eyebrow={eyebrow(en, 'MICII CETĂȚENI • 8+ ANI', 'LITTLE CITIZENS • AGES 8+')} title={en ? 'How Decisions Work' : 'Cum funcționează votul și decizia de grup'} icon="🗳️">
      <CivicQuiz rounds={votingRounds} activityId="civic-voting-11-12"
        doneRo="Majoritate, consens, argumente și respect — deciziile bune se iau împreună. 🗳️"
        doneEn="Majority, consensus, arguments and respect — good decisions are made together. 🗳️" />
    </CatalogCard>
  )
}

/* ------------- 11–12: Cetățenie digitală / Digital Citizen ------------- */

const digitalRounds: QuizRound[] = [
  { qRo: 'Ce parolă e mai sigură?', qEn: 'Which password is safer?', optionsRo: ['123456', 'O frază lungă doar a mea', 'Numele meu'], optionsEn: ['123456', 'A long phrase only I know', 'My name'], answer: 1 },
  { qRo: 'Un necunoscut îți cere adresa și școala online. Ce faci?', qEn: 'A stranger online asks for your address and school. What do you do?', optionsRo: ['Le trimit', 'Nu răspund și anunț un adult', 'Trimit doar școala'], optionsEn: ['Send them', "Don't reply and tell an adult", 'Send only the school'], answer: 1 },
  { qRo: 'Cineva râde de un coleg în comentarii, mereu. Ce e asta?', qEn: 'Someone keeps mocking a classmate in comments. What is that?', optionsRo: ['Cyberbullying — anunț un adult', 'O glumă bună', 'Normal'], optionsEn: ['Cyberbullying — tell an adult', 'A good joke', 'Normal'], answer: 0 },
  { qRo: 'Primești un mesaj: „Ai câștigat un telefon, dă click!” Ce faci?', qEn: 'You get a message: “You won a phone, click here!” What do you do?', optionsRo: ['Dau click repede', 'Nu dau click, verific cu un adult', 'Îl trimit prietenilor'], optionsEn: ['Click quickly', "Don't click, check with an adult", 'Forward it to friends'], answer: 1 },
  { qRo: 'Ce date personale NU împărtășim public?', qEn: 'Which personal data do we never share publicly?', optionsRo: ['Adresa, parola, locul unde sunt acum', 'Culoarea preferată', 'Animalul preferat'], optionsEn: ['Address, password, where I am now', 'Favourite colour', 'Favourite animal'], answer: 0 }
]

export function DigitalCitizenActivity() {
  const en = useEn()
  return (
    <CatalogCard eyebrow={eyebrow(en, 'MICII CETĂȚENI • 8+ ANI', 'LITTLE CITIZENS • AGES 8+')} title={en ? 'Digital Citizen' : 'Cetățenie digitală'} icon="🛡️">
      <CivicQuiz rounds={digitalRounds} activityId="civic-digital-citizen-11-12"
        doneRo="Cetățean digital atent: parole puternice, date private, ajutor cerut la timp. 🛡️"
        doneEn="Careful digital citizen: strong passwords, private data, help asked in time. 🛡️" />
    </CatalogCard>
  )
}

/* ------------- 11–12: Voluntariat și buget participativ ------------- */

const causes = [
  { id: 'trees', emoji: '🌳', ro: 'Plantare de copaci', en: 'Planting trees' },
  { id: 'elders', emoji: '👵', ro: 'Ajutor pentru bătrâni', en: 'Helping elderly neighbours' },
  { id: 'park', emoji: '🧹', ro: 'Curățenie în parc', en: 'Park clean-up' }
]
const planSteps: QuizRound[] = [
  { qRo: 'Pasul 1 al planului: ce faci mai întâi?', qEn: 'Plan step 1: what do you do first?', optionsRo: ['Aleg ziua, locul și vorbesc cu un adult', 'Încep singur, fără să spun nimănui', 'Cumpăr tot ce văd'], optionsEn: ['Pick the day and place, talk to an adult', 'Start alone, telling no one', 'Buy everything I see'], answer: 0 },
  { qRo: 'Pasul 2: cum îți împarți bugetul mic de voluntar?', qEn: 'Plan step 2: how do you split your small volunteer budget?', optionsRo: ['Tot pe gustări', 'Materiale necesare și apă pentru echipă', 'Nu planific nimic'], optionsEn: ['All on snacks', 'Needed materials and water for the team', 'Plan nothing'], answer: 1 },
  { qRo: 'Pasul 3: la final, ce faci?', qEn: 'Plan step 3: at the end, what do you do?', optionsRo: ['Mulțumesc echipei și notez ce am învățat', 'Plec fără să salut', 'Ascund rezultatul'], optionsEn: ['Thank the team and note what I learned', 'Leave without saying thanks', 'Hide the result'], answer: 0 }
]

export function VolunteeringActivity() {
  const en = useEn()
  const [cause, setCause] = useState<string | null>(null)
  const soundEnabled = useSound()
  const chosen = causes.find((c) => c.id === cause)
  return (
    <CatalogCard eyebrow={eyebrow(en, 'MICII CETĂȚENI • 8+ ANI', 'LITTLE CITIZENS • AGES 8+')} title={en ? 'Volunteering & Participatory Budget' : 'Voluntariat și buget participativ'} icon="🌱">
      {!chosen
        ? (
          <>
            <p className="learning-description">{en ? 'Choose a community cause for your project:' : 'Alege o cauză comunitară pentru proiectul tău:'}</p>
            <div className="answer-options">
              {causes.map((c) => (
                <button key={c.id} type="button" onClick={() => { playUiSound(soundEnabled, 'tap'); setCause(c.id) }}>
                  {c.emoji} {en ? c.en : c.ro}
                </button>
              ))}
            </div>
          </>
        )
        : (
          <>
            <p className="learning-description">{chosen.emoji} <strong>{en ? chosen.en : chosen.ro}</strong> — {en ? 'build your 3-step plan:' : 'construiește planul în 3 pași:'}</p>
            <CivicQuiz rounds={planSteps} activityId="civic-volunteering-11-12"
              doneRo="Planul tău de voluntariat e gata în 3 pași. Comunitatea crește prin oameni ca tine! 🌱"
              doneEn="Your volunteering plan is ready in 3 steps. Communities grow through people like you! 🌱" />
          </>
        )}
    </CatalogCard>
  )
}

/* ------------- Misiuni offline / Offline missions ------------- */

const offlineMissions = [
  { id: 'recycling', emoji: '♻️', ro: 'Astăzi am sortat reciclarea', en: 'Today I sorted the recycling' },
  { id: 'thanks', emoji: '🙏', ro: 'Am mulțumit șoferului / vânzătoarei', en: 'I thanked the driver / shopkeeper' },
  { id: 'table', emoji: '🍽️', ro: 'Am ajutat la strânsul mesei', en: 'I helped clear the table' }
]

function offlineKey(profileId: string | null, dayKey: string) {
  return `aventurio-civic-offline-${profileId ?? 'guest'}-${dayKey}`
}

export function CivicOfflineMissions() {
  const en = useEn()
  const activeProfileId = useAppStore((s) => s.activeProfileId)
  const dayKey = localDayKey()
  const [checked, setChecked] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(offlineKey(activeProfileId, dayKey))
      const parsed: unknown = raw ? JSON.parse(raw) : []
      return Array.isArray(parsed) ? parsed.filter((d): d is string => typeof d === 'string') : []
    } catch { return [] }
  })
  const soundEnabled = useSound()
  const allDone = checked.length >= offlineMissions.length

  function toggle(id: string) {
    const next = checked.includes(id) ? checked.filter((c) => c !== id) : [...checked, id]
    setChecked(next)
    try { window.localStorage.setItem(offlineKey(activeProfileId, dayKey), JSON.stringify(next)) } catch { /* preference only */ }
    if (next.length >= offlineMissions.length && checked.length < offlineMissions.length) {
      playUiSound(soundEnabled, 'success')
      if (activeProfileId) void progressRepository.recordCompletion(activeProfileId, `civic-offline-missions-${dayKey}`, 100)
    }
  }

  return (
    <section className="civic-offline" aria-label={en ? 'Offline missions' : 'Misiuni offline'}>
      <h3>🏠 {en ? 'Offline missions for today' : 'Misiuni offline pentru azi'}</h3>
      <p>{en ? 'Real-life good deeds a parent can tick off. Skipping a day loses nothing.' : 'Fapte bune din viața reală, bifabile de părinte. O zi sărită nu pierde nimic.'}</p>
      <div className="civic-offline-list">
        {offlineMissions.map((mission) => (
          <button key={mission.id} type="button" aria-pressed={checked.includes(mission.id)}
            className={checked.includes(mission.id) ? 'civic-offline-item done' : 'civic-offline-item'}
            onClick={() => toggle(mission.id)}>
            {checked.includes(mission.id) ? '✅' : '⬜'} {mission.emoji} {en ? mission.en : mission.ro}
          </button>
        ))}
      </div>
      {allDone && <p className="quiz-feedback" role="status">{en ? '⭐ All offline missions done today — little citizen, big heart!' : '⭐ Toate misiunile offline de azi sunt gata — mic cetățean, inimă mare!'}</p>}
    </section>
  )
}

/* ------------- Hub: Micii Cetățeni / Little Citizens ------------- */

const civicActivities: Array<{ id: string; icon: string; ro: string; en: string; track: string; node: () => React.ReactNode }> = [
  { id: 'magic', icon: '🪄', ro: 'Cuvintele magice', en: 'Magic Words', track: '3–4', node: () => <MagicWordsActivity /> },
  { id: 'sharing', icon: '🧸', ro: 'Împărțim și ne jucăm', en: 'Sharing Time', track: '3–4', node: () => <SharingTimeActivity /> },
  { id: 'helpers', icon: '🏙️', ro: 'Cine ne ajută în oraș?', en: 'Community Helpers', track: '3–4', node: () => <CommunityHelpersActivity /> },
  { id: 'crossing', icon: '🚦', ro: 'Semaforul și trecerea', en: 'Safe Crossing', track: '5–6', node: () => <SafeCrossingActivity /> },
  { id: 'recycling', icon: '♻️', ro: 'Reciclăm împreună', en: 'Sort the Recycling', track: '5–6', node: () => <RecyclingActivity /> },
  { id: 'friend', icon: '🤝', ro: 'Prietenul bun', en: 'Good Friend Quiz', track: '5–6', node: () => <GoodFriendActivity /> },
  { id: 'rules', icon: '📜', ro: 'Constituția clasei', en: 'Classroom Rules', track: '8+', node: () => <ClassRulesActivity /> },
  { id: 'rights', icon: '⚖️', ro: 'Drepturi și responsabilități', en: 'Rights & Duties', track: '8+', node: () => <RightsDutiesActivity /> },
  { id: 'mayor', icon: '🏛️', ro: 'Micii Primari', en: 'Junior Mayor', track: '8+', node: () => <JuniorMayorActivity /> },
  { id: 'emergency', icon: '🆘', ro: 'Urgențe și 112', en: 'Emergency Helper', track: '8+', node: () => <EmergencyHelperActivity /> },
  { id: 'voting', icon: '🗳️', ro: 'Votul și decizia de grup', en: 'How Decisions Work', track: '8+', node: () => <VotingActivity /> },
  { id: 'digital', icon: '🛡️', ro: 'Cetățenie digitală', en: 'Digital Citizen', track: '8+', node: () => <DigitalCitizenActivity /> },
  { id: 'volunteer', icon: '🌱', ro: 'Voluntariat', en: 'Volunteering', track: '8+', node: () => <VolunteeringActivity /> }
]

export function CivicHub() {
  const en = useEn()
  const [selected, setSelected] = useState('magic')
  const current = civicActivities.find((a) => a.id === selected) ?? civicActivities[0]
  return (
    <section className="catalog-section civic-hub" aria-label={en ? 'Little Citizens' : 'Micii Cetățeni'}>
      <div className="module-intro">
        <span className="eyebrow">{en ? 'CIVIC EDUCATION' : 'EDUCAȚIE CIVICĂ'}</span>
        <h2>🏙️ {en ? 'Little Citizens' : 'Micii Cetățeni'}</h2>
        <p>{en
          ? 'Community, rules, respect, safety and responsibility — for every age, with Gabriel, David and Liana.'
          : 'Comunitate, reguli, respect, siguranță și responsabilitate — pentru fiecare vârstă, cu Gabriel, David și Liana.'}</p>
      </div>
      <div className="game-selector">
        {civicActivities.map((activity) => (
          <button key={activity.id} type="button" className={selected === activity.id ? 'selected' : ''}
            aria-pressed={selected === activity.id} onClick={() => setSelected(activity.id)}>
            {activity.icon} {en ? activity.en : activity.ro} · {activity.track}
          </button>
        ))}
      </div>
      <div className="learning-grid">{current.node()}</div>
      <CivicOfflineMissions />
    </section>
  )
}
