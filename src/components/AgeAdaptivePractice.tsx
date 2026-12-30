import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { progressRepository } from '../data/progressRepository'
import { useAppStore } from '../state/useAppStore'
import { playUiSound } from '../utils/sound'

type AgeGroup = 'early' | 'preschool' | 'primary' | 'older'
type PracticeQuestion = {
  id: string
  passageRo?: string
  passageEn?: string
  promptRo: string
  promptEn: string
  optionsRo: string[]
  optionsEn: string[]
  answer: number
  explanationRo: string
  explanationEn: string
}
type PracticeTrack = { label: string; reading: PracticeQuestion[]; math: PracticeQuestion[] }

const tracks: Record<AgeGroup, PracticeTrack> = {
  early: {
    label: '3–4 ani',
    reading: [
      { id:'early-read-1', passageRo:'Mimi vede o pisică. Pisica spune „miau”.', passageEn:'Mimi sees a cat. The cat says “meow”.', promptRo:'Ce animal vede Mimi?', promptEn:'Which animal does Mimi see?', optionsRo:['O pisică','Un pește','Un cal'], optionsEn:['A cat','A fish','A horse'], answer:0, explanationRo:'Pisica este animalul care spune „miau”.', explanationEn:'A cat is the animal that says “meow”.' },
      { id:'early-read-2', passageRo:'Soarele luminează. Afară este zi.', passageEn:'The sun is shining. It is daytime.', promptRo:'Când luminează soarele?', promptEn:'When is the sun shining?', optionsRo:['Noaptea','Ziua','În apă'], optionsEn:['At night','During the day','Under water'], answer:1, explanationRo:'Soarele luminează ziua.', explanationEn:'The sun shines during the day.' },
      { id:'early-read-3', passageRo:'Ana pune un cub roșu lângă cubul albastru.', passageEn:'Ana puts a red block next to the blue block.', promptRo:'Ce culoare are primul cub?', promptEn:'What colour is the first block?', optionsRo:['Verde','Roșu','Galben'], optionsEn:['Green','Red','Yellow'], answer:1, explanationRo:'Primul cub este roșu.', explanationEn:'The first block is red.' }
    ],
    math: [
      { id:'early-math-1', promptRo:'Ai 2 mere și primești încă 1. Câte mere ai?', promptEn:'You have 2 apples and get 1 more. How many apples do you have?', optionsRo:['2','3','4'], optionsEn:['2','3','4'], answer:1, explanationRo:'2 + 1 = 3 mere.', explanationEn:'2 + 1 = 3 apples.' },
      { id:'early-math-2', promptRo:'Sunt 4 păsări. Una zboară. Câte rămân?', promptEn:'There are 4 birds. One flies away. How many remain?', optionsRo:['2','3','4'], optionsEn:['2','3','4'], answer:1, explanationRo:'4 − 1 = 3 păsări.', explanationEn:'4 − 1 = 3 birds.' },
      { id:'early-math-3', promptRo:'Numără: ⭐ ⭐ ⭐. Câte stele vezi?', promptEn:'Count: ⭐ ⭐ ⭐. How many stars can you see?', optionsRo:['2','3','5'], optionsEn:['2','3','5'], answer:1, explanationRo:'Sunt trei stele.', explanationEn:'There are three stars.' }
    ]
  },
  preschool: {
    label: '5–6 ani',
    reading: [
      { id:'pre-read-1', passageRo:'Luca își pune cizmele și ia umbrela. Afară plouă.', passageEn:'Luca puts on his boots and takes an umbrella. It is raining outside.', promptRo:'De ce ia Luca umbrela?', promptEn:'Why does Luca take an umbrella?', optionsRo:['Pentru că plouă','Pentru că ninge','Pentru că este cald'], optionsEn:['Because it is raining','Because it is snowing','Because it is hot'], answer:0, explanationRo:'Umbrela îl ajută să nu se ude în ploaie.', explanationEn:'The umbrella helps him stay dry in the rain.' },
      { id:'pre-read-2', passageRo:'Mara udă florile în fiecare dimineață. După câteva zile, bobocii se deschid.', passageEn:'Mara waters the flowers every morning. After a few days, the buds open.', promptRo:'Ce face Mara pentru flori?', promptEn:'What does Mara do for the flowers?', optionsRo:['Le udă','Le mută în cutie','Le acoperă cu nisip'], optionsEn:['She waters them','She puts them in a box','She covers them with sand'], answer:0, explanationRo:'Plantele au nevoie de apă ca să crească.', explanationEn:'Plants need water to grow.' },
      { id:'pre-read-3', passageRo:'Tudor împarte biscuiții cu sora lui. Fiecare primește câte doi.', passageEn:'Tudor shares the biscuits with his sister. Each gets two.', promptRo:'Câți biscuiți primește sora?', promptEn:'How many biscuits does his sister get?', optionsRo:['Unul','Doi','Patru'], optionsEn:['One','Two','Four'], answer:1, explanationRo:'Textul spune că fiecare primește doi biscuiți.', explanationEn:'The text says each person gets two biscuits.' }
    ],
    math: [
      { id:'pre-math-1', promptRo:'În coș sunt 5 pere. Mai punem 3. Câte sunt acum?', promptEn:'There are 5 pears in a basket. We add 3. How many are there now?', optionsRo:['7','8','9'], optionsEn:['7','8','9'], answer:1, explanationRo:'5 + 3 = 8 pere.', explanationEn:'5 + 3 = 8 pears.' },
      { id:'pre-math-2', promptRo:'Ai 9 baloane și dăruiești 4. Câte îți rămân?', promptEn:'You have 9 balloons and give away 4. How many are left?', optionsRo:['4','5','6'], optionsEn:['4','5','6'], answer:1, explanationRo:'9 − 4 = 5 baloane.', explanationEn:'9 − 4 = 5 balloons.' },
      { id:'pre-math-3', promptRo:'Un ceas arată ora 3. Peste o oră va fi…', promptEn:'A clock shows 3 o’clock. One hour later it will be…', optionsRo:['Ora 2','Ora 4','Ora 5'], optionsEn:['2 o’clock','4 o’clock','5 o’clock'], answer:1, explanationRo:'După ora 3 urmează ora 4.', explanationEn:'One hour after 3 is 4.' }
    ]
  },
  primary: {
    label: '7–10 ani',
    reading: [
      { id:'primary-read-1', passageRo:'În fiecare sâmbătă, Daria merge la bibliotecă. Alege o carte despre animale și notează într-un caiet trei lucruri noi pe care le-a aflat.', passageEn:'Every Saturday, Daria visits the library. She chooses a book about animals and writes three new facts in a notebook.', promptRo:'Ce ne spune textul despre felul în care învață Daria?', promptEn:'What does the passage tell us about how Daria learns?', optionsRo:['Citește și notează idei','Privește doar coperta','Memorează fără să citească'], optionsEn:['She reads and records ideas','She only looks at the cover','She memorises without reading'], answer:0, explanationRo:'Daria citește și notează informațiile importante.', explanationEn:'Daria reads and writes down important information.' },
      { id:'primary-read-2', passageRo:'Râul era limpede dimineața, dar după furtună apa a devenit tulbure. Ploaia a adus pământ de pe maluri.', passageEn:'The river was clear in the morning, but after the storm the water became cloudy. Rain carried soil from the banks.', promptRo:'Care este cauza apei tulburi?', promptEn:'What caused the cloudy water?', optionsRo:['Lumina soarelui','Pământul adus de ploaie','Peștii din râu'], optionsEn:['Sunlight','Soil carried by rain','Fish in the river'], answer:1, explanationRo:'Ploaia a transportat pământ în râu.', explanationEn:'The rain carried soil into the river.' },
      { id:'primary-read-3', passageRo:'Echipa a plantat zece puieți. După o lună, doi s-au uscat, iar ceilalți au prins rădăcini.', passageEn:'The team planted ten saplings. After a month, two dried out and the others took root.', promptRo:'Câți puieți au rămas sănătoși?', promptEn:'How many saplings remained healthy?', optionsRo:['Șase','Opt','Zece'], optionsEn:['Six','Eight','Ten'], answer:1, explanationRo:'10 − 2 = 8 puieți sănătoși.', explanationEn:'10 − 2 = 8 healthy saplings.' }
    ],
    math: [
      { id:'primary-math-1', promptRo:'O carte are 96 de pagini. Ai citit 38. Câte pagini au rămas?', promptEn:'A book has 96 pages. You have read 38. How many pages remain?', optionsRo:['48','58','68'], optionsEn:['48','58','68'], answer:1, explanationRo:'96 − 38 = 58 pagini.', explanationEn:'96 − 38 = 58 pages.' },
      { id:'primary-math-2', promptRo:'4 cutii au câte 12 creioane. Câte creioane sunt în total?', promptEn:'4 boxes contain 12 pencils each. How many pencils are there in total?', optionsRo:['36','48','52'], optionsEn:['36','48','52'], answer:1, explanationRo:'4 × 12 = 48 creioane.', explanationEn:'4 × 12 = 48 pencils.' },
      { id:'primary-math-3', promptRo:'O panglică de 3 metri este împărțită în 6 părți egale. Cât măsoară o parte?', promptEn:'A 3-metre ribbon is divided into 6 equal pieces. How long is each piece?', optionsRo:['0,5 m','2 m','18 m'], optionsEn:['0.5 m','2 m','18 m'], answer:0, explanationRo:'3 ÷ 6 = 0,5 metri.', explanationEn:'3 ÷ 6 = 0.5 metres.' }
    ]
  },
  older: {
    label: '11–12 ani',
    reading: [
      { id:'older-read-1', passageRo:'Un articol afirmă că un oraș a redus consumul de energie după instalarea iluminatului LED. Pentru a evalua afirmația, trebuie comparate consumurile înainte și după schimbare și verificat dacă au existat și alte modificări.', passageEn:'An article claims that a town reduced energy use after installing LED lighting. To evaluate the claim, compare energy use before and after the change and check whether other changes also occurred.', promptRo:'Care este cea mai bună metodă de verificare?', promptEn:'What is the best way to verify the claim?', optionsRo:['Acceptăm afirmația fără date','Comparăm datele și factorii implicați','Ne bazăm doar pe titlu'], optionsEn:['Accept the claim without data','Compare the data and relevant factors','Rely only on the headline'], answer:1, explanationRo:'O concluzie solidă cere comparații și verificarea altor factori.', explanationEn:'A sound conclusion requires comparisons and checking other factors.' },
      { id:'older-read-2', passageRo:'O specie invazivă poate concura cu speciile locale pentru hrană și spațiu. Efectul nu este identic în toate ecosistemele, deoarece depinde de condițiile locale și de relațiile dintre organisme.', passageEn:'An invasive species can compete with native species for food and space. Its impact is not identical in every ecosystem because it depends on local conditions and relationships between organisms.', promptRo:'Care idee este susținută de text?', promptEn:'Which idea is supported by the passage?', optionsRo:['Efectele sunt mereu identice','Impactul depinde de ecosistem','Speciile locale nu au nevoie de hrană'], optionsEn:['Effects are always identical','Impact depends on the ecosystem','Native species do not need food'], answer:1, explanationRo:'Textul precizează că efectul depinde de condițiile locale.', explanationEn:'The passage states that impact depends on local conditions.' },
      { id:'older-read-3', passageRo:'Două surse prezintă rezultate diferite despre aceeași problemă. Prima publică metoda și datele, iar a doua oferă doar o concluzie fără să indice sursa informațiilor.', passageEn:'Two sources report different results about the same issue. The first publishes its method and data, while the second gives only a conclusion without identifying its information source.', promptRo:'Ce ar trebui verificat mai întâi?', promptEn:'What should be checked first?', optionsRo:['Culoarea paginii','Metoda, datele și proveniența informațiilor','Numărul de imagini'], optionsEn:['The page colour','The method, data and origin of information','The number of images'], answer:1, explanationRo:'Metoda și proveniența datelor ajută la evaluarea credibilității.', explanationEn:'The method and data origin help assess credibility.' }
    ],
    math: [
      { id:'older-math-1', promptRo:'Un produs costă 240 lei și are o reducere de 15%. Care este prețul redus?', promptEn:'An item costs 240 lei and has a 15% discount. What is the reduced price?', optionsRo:['196 lei','204 lei','216 lei'], optionsEn:['196 lei','204 lei','216 lei'], answer:1, explanationRo:'15% din 240 este 36; 240 − 36 = 204 lei.', explanationEn:'15% of 240 is 36; 240 − 36 = 204 lei.' },
      { id:'older-math-2', promptRo:'Un biciclist parcurge 42 km în 2 ore. Care este viteza medie?', promptEn:'A cyclist travels 42 km in 2 hours. What is the average speed?', optionsRo:['18 km/h','21 km/h','24 km/h'], optionsEn:['18 km/h','21 km/h','24 km/h'], answer:1, explanationRo:'Viteza medie = distanța ÷ timp = 42 ÷ 2 = 21 km/h.', explanationEn:'Average speed = distance ÷ time = 42 ÷ 2 = 21 km/h.' },
      { id:'older-math-3', promptRo:'Media numerelor 8, 10, 12 și 14 este…', promptEn:'The mean of 8, 10, 12 and 14 is…', optionsRo:['10','11','12'], optionsEn:['10','11','12'], answer:1, explanationRo:'(8 + 10 + 12 + 14) ÷ 4 = 11.', explanationEn:'(8 + 10 + 12 + 14) ÷ 4 = 11.' }
    ]
  }
}

export function AgeAdaptivePractice({ ageGroup }: { ageGroup: AgeGroup }) {
  const { i18n } = useTranslation()
  const profileId = useAppStore(state => state.activeProfileId)
  const soundEnabled = useAppStore(state => state.soundEnabled)
  const [subject, setSubject] = useState<'reading' | 'math'>('reading')
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const track = tracks[ageGroup]
  const questions = track[subject]
  const question = questions[index]
  const english = i18n.language.startsWith('en')
  const options = english ? question.optionsEn : question.optionsRo
  const prompt = english ? question.promptEn : question.promptRo
  const passage = english ? question.passageEn : question.passageRo
  const explanation = english ? question.explanationEn : question.explanationRo
  const title = english ? (subject === 'reading' ? 'Reading lab' : 'Math lab') : (subject === 'reading' ? 'Atelier de lectură' : 'Atelier de matematică')

  function choose(value: number) {
    if (answer !== null || finished) return
    setAnswer(value)
    const correct = value === question.answer
    playUiSound(soundEnabled, correct ? 'success' : 'tap')
    const nextScore = score + (correct ? 1 : 0)
    if (correct) setScore(nextScore)
    if (index === questions.length - 1) {
      setFinished(true)
      if (profileId) void progressRepository.recordCompletion(profileId, `practice-${ageGroup}-${subject}`, Math.round(nextScore / questions.length * 100))
    }
  }

  function next() {
    if (finished) {
      setIndex(0)
      setScore(0)
      setFinished(false)
    } else {
      setIndex(value => value + 1)
    }
    setAnswer(null)
  }

  function changeSubject(value: 'reading' | 'math') {
    setSubject(value)
    setIndex(0)
    setAnswer(null)
    setScore(0)
    setFinished(false)
  }

  return <section className="learning-card adaptive-practice" aria-labelledby={`adaptive-${ageGroup}-title`}>
    <div className="learning-card-heading">
      <div><span className="eyebrow">{english ? 'PRACTICĂ PE NIVEL' : 'EXERCIȚII PE NIVEL'} • {track.label}</span><h2 id={`adaptive-${ageGroup}-title`}>{english ? 'Think, read and calculate' : 'Citim, gândim și calculăm'}</h2></div>
      <span className="learning-icon">{subject === 'reading' ? '📖' : '🧮'}</span>
    </div>
    <div className="adaptive-subjects" role="group" aria-label={english ? 'Choose practice subject' : 'Alege tipul exercițiului'}>
      <button type="button" className={subject === 'reading' ? 'selected' : ''} aria-pressed={subject === 'reading'} onClick={() => changeSubject('reading')}>{english ? 'Reading' : 'Lectură'}</button>
      <button type="button" className={subject === 'math' ? 'selected' : ''} aria-pressed={subject === 'math'} onClick={() => changeSubject('math')}>{english ? 'Mathematics' : 'Matematică'}</button>
    </div>
    <p className="adaptive-progress">{english ? 'Question' : 'Exercițiul'} {index + 1} / {questions.length} · {english ? 'Score' : 'Scor'}: {score}</p>
    {passage && <blockquote className="adaptive-passage">{passage}</blockquote>}
    <h3 className="adaptive-prompt">{prompt}</h3>
    <div className="answer-options adaptive-options">
      {options.map((option, optionIndex) => <button key={option} type="button" disabled={answer !== null} className={answer === optionIndex ? (optionIndex === question.answer ? 'correct' : 'incorrect') : ''} onClick={() => choose(optionIndex)}>{option}</button>)}
    </div>
    <p className="quiz-feedback" aria-live="polite">{finished ? (english ? `Completed: ${score} of ${questions.length} correct.` : `Ai terminat: ${score} din ${questions.length} răspunsuri corecte.`) : answer === null ? (english ? 'Choose an answer.' : 'Alege un răspuns.') : answer === question.answer ? (english ? 'Correct!' : 'Corect!') : (english ? 'Not quite. Try the next one.' : 'Nu chiar. Continuă cu următorul exercițiu.')}{answer !== null && <span className="adaptive-explanation">{explanation}</span>}</p>
    <button type="button" className="learning-action" onClick={next}>{finished ? (english ? 'Try again' : 'Reia exercițiile') : (english ? 'Next question' : 'Următorul exercițiu')} →</button>
  </section>
}

export const adaptivePracticeTracks = tracks
