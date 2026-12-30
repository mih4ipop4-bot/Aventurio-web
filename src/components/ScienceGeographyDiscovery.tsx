import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { progressRepository } from '../data/progressRepository'
import { useAppStore } from '../state/useAppStore'
import { playUiSound } from '../utils/sound'

type AgeGroup = 'early' | 'preschool' | 'primary' | 'older'
type DiscoveryQuestion = {
  id: string
  promptRo: string
  promptEn: string
  optionsRo: string[]
  optionsEn: string[]
  answer: number
  explanationRo: string
  explanationEn: string
}
type DiscoveryTrack = { label: string; science: DiscoveryQuestion[]; geography: DiscoveryQuestion[] }

const tracks: Record<AgeGroup, DiscoveryTrack> = {
  early: {
    label: '3–4 ani',
    science: [
      { id: 'early-science-1', promptRo: 'Ce parte a plantei absoarbe apa din pământ?', promptEn: 'Which part of a plant takes in water from the soil?', optionsRo: ['Rădăcina', 'Floarea', 'Frunza căzută'], optionsEn: ['The root', 'The flower', 'A fallen leaf'], answer: 0, explanationRo: 'Rădăcinile ajută planta să ia apă din pământ.', explanationEn: 'Roots help a plant take water from the soil.' },
      { id: 'early-science-2', promptRo: 'Care animal spune „ham-ham”?', promptEn: 'Which animal says “woof”?', optionsRo: ['Pisica', 'Câinele', 'Vaca'], optionsEn: ['The cat', 'The dog', 'The cow'], answer: 1, explanationRo: 'Câinele latră: ham-ham!', explanationEn: 'A dog barks: woof!' },
      { id: 'early-science-3', promptRo: 'Ce vedem adesea pe cer după ploaie și soare?', promptEn: 'What can we often see in the sky after rain and sunshine?', optionsRo: ['Un curcubeu', 'O piatră', 'O frunză'], optionsEn: ['A rainbow', 'A stone', 'A leaf'], answer: 0, explanationRo: 'Picăturile de apă și lumina soarelui pot forma un curcubeu.', explanationEn: 'Water droplets and sunlight can make a rainbow.' }
    ],
    geography: [
      { id: 'early-geography-1', promptRo: 'Pe ce trăim și construim case?', promptEn: 'What do we live on and build houses on?', optionsRo: ['Pe uscat', 'Pe nori', 'Pe Lună'], optionsEn: ['On land', 'On clouds', 'On the Moon'], answer: 0, explanationRo: 'Casele și drumurile sunt construite pe uscat.', explanationEn: 'Homes and roads are built on land.' },
      { id: 'early-geography-2', promptRo: 'Unde înoată peștii?', promptEn: 'Where do fish swim?', optionsRo: ['În apă', 'În copaci', 'În nisipul uscat'], optionsEn: ['In water', 'In trees', 'In dry sand'], answer: 0, explanationRo: 'Peștii trăiesc și înoată în apă.', explanationEn: 'Fish live and swim in water.' },
      { id: 'early-geography-3', promptRo: 'Ce folosim ca să ajungem de acasă la grădiniță?', promptEn: 'What can help us get from home to kindergarten?', optionsRo: ['Un drum', 'O stea', 'Un nor'], optionsEn: ['A road', 'A star', 'A cloud'], answer: 0, explanationRo: 'Drumurile leagă locurile între ele.', explanationEn: 'Roads connect places.' }
    ]
  },
  preschool: {
    label: '5–6 ani',
    science: [
      { id: 'preschool-science-1', promptRo: 'De ce au nevoie plantele ca să crească?', promptEn: 'What do plants need in order to grow?', optionsRo: ['Apă și lumină', 'Doar pietre', 'Jucării'], optionsEn: ['Water and light', 'Only stones', 'Toys'], answer: 0, explanationRo: 'Apa, lumina și aerul ajută plantele să crească.', explanationEn: 'Water, light and air help plants grow.' },
      { id: 'preschool-science-2', promptRo: 'În ce se transformă apa când îngheață?', promptEn: 'What does water become when it freezes?', optionsRo: ['Gheață', 'Nisip', 'Abur fierbinte'], optionsEn: ['Ice', 'Sand', 'Hot steam'], answer: 0, explanationRo: 'La îngheț, apa se transformă în gheață.', explanationEn: 'When it freezes, water becomes ice.' },
      { id: 'preschool-science-3', promptRo: 'Care simț ne ajută să auzim clopoțelul?', promptEn: 'Which sense helps us hear a bell?', optionsRo: ['Auzul', 'Mirosul', 'Gustul'], optionsEn: ['Hearing', 'Smell', 'Taste'], answer: 0, explanationRo: 'Urechile ne ajută să auzim sunetele.', explanationEn: 'Our ears help us hear sounds.' }
    ],
    geography: [
      { id: 'preschool-geography-1', promptRo: 'Cum se numește apa curgătoare care străbate un ținut?', promptEn: 'What do we call flowing water that crosses a region?', optionsRo: ['Râu', 'Deal', 'Pădure'], optionsEn: ['River', 'Hill', 'Forest'], answer: 0, explanationRo: 'Un râu este o apă curgătoare.', explanationEn: 'A river is flowing water.' },
      { id: 'preschool-geography-2', promptRo: 'Ce arată o hartă simplă?', promptEn: 'What does a simple map show?', optionsRo: ['Locuri și drumuri', 'Gustul mâncării', 'Sunetele animalelor'], optionsEn: ['Places and roads', 'The taste of food', 'Animal sounds'], answer: 0, explanationRo: 'Hărțile ne ajută să vedem unde sunt locurile.', explanationEn: 'Maps help us see where places are.' },
      { id: 'preschool-geography-3', promptRo: 'Unde se varsă de obicei un râu mare?', promptEn: 'Where does a large river usually flow into?', optionsRo: ['În mare sau în alt râu', 'Într-un nor', 'Într-un copac'], optionsEn: ['Into a sea or another river', 'Into a cloud', 'Into a tree'], answer: 0, explanationRo: 'Râurile se varsă în alte ape, precum mările sau lacurile.', explanationEn: 'Rivers flow into other bodies of water, such as seas or lakes.' }
    ]
  },
  primary: {
    label: '7–10 ani',
    science: [
      { id: 'primary-science-1', promptRo: 'Cum se numește trecerea apei lichide în vapori?', promptEn: 'What is the change from liquid water to water vapour called?', optionsRo: ['Evaporare', 'Înghețare', 'Topire'], optionsEn: ['Evaporation', 'Freezing', 'Melting'], answer: 0, explanationRo: 'Căldura poate transforma apa lichidă în vapori prin evaporare.', explanationEn: 'Heat can turn liquid water into vapour through evaporation.' },
      { id: 'primary-science-2', promptRo: 'Ce rol au albinele pentru multe plante cu flori?', promptEn: 'What role do bees play for many flowering plants?', optionsRo: ['Ajută la polenizare', 'Oprește lumina', 'Transformă solul în apă'], optionsEn: ['They help with pollination', 'They block sunlight', 'They turn soil into water'], answer: 0, explanationRo: 'Albinele transportă polenul între flori și ajută plantele să formeze semințe.', explanationEn: 'Bees carry pollen between flowers and help plants produce seeds.' },
      { id: 'primary-science-3', promptRo: 'Care sursă produce energie fără să ardă combustibil?', promptEn: 'Which source produces energy without burning fuel?', optionsRo: ['Lumina soarelui', 'Cărbunele', 'Benzina'], optionsEn: ['Sunlight', 'Coal', 'Petrol'], answer: 0, explanationRo: 'Panourile solare transformă lumina soarelui în energie electrică.', explanationEn: 'Solar panels turn sunlight into electricity.' }
    ],
    geography: [
      { id: 'primary-geography-1', promptRo: 'Ce punct cardinal indică direcția în care răsare Soarele?', promptEn: 'Which cardinal direction points to where the Sun rises?', optionsRo: ['Est', 'Vest', 'Nord'], optionsEn: ['East', 'West', 'North'], answer: 0, explanationRo: 'Soarele răsare aproximativ în est.', explanationEn: 'The Sun rises approximately in the east.' },
      { id: 'primary-geography-2', promptRo: 'Pe ce continent se află România?', promptEn: 'On which continent is Romania located?', optionsRo: ['Europa', 'Africa', 'Australia'], optionsEn: ['Europe', 'Africa', 'Australia'], answer: 0, explanationRo: 'România este o țară din sud-estul Europei.', explanationEn: 'Romania is a country in south-eastern Europe.' },
      { id: 'primary-geography-3', promptRo: 'Ce reprezintă culoarea albastră pe multe hărți?', promptEn: 'What does the colour blue represent on many maps?', optionsRo: ['Ape', 'Păduri', 'Drumuri'], optionsEn: ['Water', 'Forests', 'Roads'], answer: 0, explanationRo: 'Albastrul este folosit adesea pentru râuri, lacuri și mări.', explanationEn: 'Blue is often used for rivers, lakes and seas.' }
    ]
  },
  older: {
    label: '11–12 ani',
    science: [
      { id: 'older-science-1', promptRo: 'De ce biodiversitatea ridicată poate face un ecosistem mai rezistent?', promptEn: 'Why can high biodiversity make an ecosystem more resilient?', optionsRo: ['Există mai multe relații și roluri ecologice', 'Toate speciile devin identice', 'Dispare orice schimbare a mediului'], optionsEn: ['There are more ecological relationships and roles', 'All species become identical', 'All environmental change disappears'], answer: 0, explanationRo: 'Diversitatea speciilor poate oferi mai multe căi prin care ecosistemul își menține funcțiile.', explanationEn: 'Species diversity can provide more ways for an ecosystem to maintain its functions.' },
      { id: 'older-science-2', promptRo: 'Ce variabilă modificăm intenționat într-un experiment controlat?', promptEn: 'Which variable do we deliberately change in a controlled experiment?', optionsRo: ['Variabila independentă', 'Rezultatul măsurat', 'Toți factorii simultan'], optionsEn: ['The independent variable', 'The measured outcome', 'All factors at once'], answer: 0, explanationRo: 'Cercetătorul modifică variabila independentă și observă efectul asupra rezultatului.', explanationEn: 'The researcher changes the independent variable and observes its effect on the outcome.' },
      { id: 'older-science-3', promptRo: 'De ce este important să reducem emisiile de gaze cu efect de seră?', promptEn: 'Why is it important to reduce greenhouse gas emissions?', optionsRo: ['Pentru a limita încălzirea globală', 'Pentru a opri gravitația', 'Pentru a schimba rotația Pământului'], optionsEn: ['To limit global warming', 'To stop gravity', 'To change Earth’s rotation'], answer: 0, explanationRo: 'Reducerea emisiilor poate încetini intensificarea schimbărilor climatice.', explanationEn: 'Reducing emissions can slow the intensification of climate change.' }
    ],
    geography: [
      { id: 'older-geography-1', promptRo: 'Ce diferențiază vremea de climă?', promptEn: 'What distinguishes weather from climate?', optionsRo: ['Vremea descrie condiții pe termen scurt, clima tipare pe termen lung', 'Sunt exact același lucru', 'Clima se schimbă în fiecare oră'], optionsEn: ['Weather describes short-term conditions; climate describes long-term patterns', 'They mean exactly the same thing', 'Climate changes every hour'], answer: 0, explanationRo: 'Clima descrie tiparele obișnuite ale vremii observate pe perioade lungi.', explanationEn: 'Climate describes typical weather patterns observed over long periods.' },
      { id: 'older-geography-2', promptRo: 'La ce folosesc liniile de latitudine pe glob?', promptEn: 'What are lines of latitude used for on a globe?', optionsRo: ['Pentru a indica poziția la nord sau sud de Ecuator', 'Pentru a măsura adâncimea oceanelor', 'Pentru a arăta înălțimea munților'], optionsEn: ['To show position north or south of the Equator', 'To measure ocean depth', 'To show mountain height'], answer: 0, explanationRo: 'Latitudinea măsoară poziția unghiulară la nord sau sud de Ecuator.', explanationEn: 'Latitude measures angular position north or south of the Equator.' },
      { id: 'older-geography-3', promptRo: 'Ce efect poate avea defrișarea pe versanți?', promptEn: 'What effect can deforestation have on slopes?', optionsRo: ['Poate crește eroziunea solului', 'Oprește toate ploile', 'Transformă dealurile în oceane'], optionsEn: ['It can increase soil erosion', 'It stops all rain', 'It turns hills into oceans'], answer: 0, explanationRo: 'Fără rădăcini care să fixeze solul, apa îl poate îndepărta mai ușor.', explanationEn: 'Without roots holding soil, water can wash it away more easily.' }
    ]
  }
}

export function ScienceGeographyDiscovery({ ageGroup }: { ageGroup: AgeGroup }) {
  const { i18n } = useTranslation()
  const profileId = useAppStore(state => state.activeProfileId)
  const soundEnabled = useAppStore(state => state.soundEnabled)
  const [subject, setSubject] = useState<'science' | 'geography'>('science')
  const [index, setIndex] = useState(0)
  const [answer, setAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const track = tracks[ageGroup]
  const questions = track[subject]
  const question = questions[index]
  const english = i18n.language.startsWith('en')
  const sourceOptions = english ? question.optionsEn : question.optionsRo
  // Rotate each question's choices so the correct answer is not always in the same position.
  const optionOffset = Number(question.id.slice(-1)) % sourceOptions.length
  const options = sourceOptions.map((_, optionIndex) => sourceOptions[(optionIndex + optionOffset) % sourceOptions.length])
  const correctAnswer = (question.answer - optionOffset + sourceOptions.length) % sourceOptions.length
  const prompt = english ? question.promptEn : question.promptRo
  const explanation = english ? question.explanationEn : question.explanationRo

  function choose(value: number) {
    if (answer !== null || finished) return
    setAnswer(value)
    const correct = value === correctAnswer
    playUiSound(soundEnabled, correct ? 'success' : 'tap')
    const nextScore = score + (correct ? 1 : 0)
    if (correct) setScore(nextScore)
    if (index === questions.length - 1) {
      setFinished(true)
      if (profileId) void progressRepository.recordCompletion(profileId, `discovery-${ageGroup}-${subject}`, Math.round(nextScore / questions.length * 100))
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

  function changeSubject(value: 'science' | 'geography') {
    setSubject(value)
    setIndex(0)
    setAnswer(null)
    setScore(0)
    setFinished(false)
  }

  return <section className="learning-card discovery-practice" aria-labelledby={`discovery-${ageGroup}-title`}>
    <div className="learning-card-heading">
      <div><span className="eyebrow">{english ? 'DISCOVER THE WORLD' : 'DESCOPERĂ LUMEA'} • {track.label}</span><h2 id={`discovery-${ageGroup}-title`}>{english ? 'Science and geography explorers' : 'Exploratori de știință și geografie'}</h2></div>
      <span className="learning-icon">{subject === 'science' ? '🔬' : '🧭'}</span>
    </div>
    <div className="adaptive-subjects" role="group" aria-label={english ? 'Choose discovery subject' : 'Alege domeniul de explorare'}>
      <button type="button" className={subject === 'science' ? 'selected' : ''} aria-pressed={subject === 'science'} onClick={() => changeSubject('science')}>{english ? 'Science' : 'Știință'}</button>
      <button type="button" className={subject === 'geography' ? 'selected' : ''} aria-pressed={subject === 'geography'} onClick={() => changeSubject('geography')}>{english ? 'Geography' : 'Geografie'}</button>
    </div>
    <p className="adaptive-progress">{english ? 'Question' : 'Exercițiul'} {index + 1} / {questions.length} · {english ? 'Score' : 'Scor'}: {score}</p>
    <h3 className="adaptive-prompt">{prompt}</h3>
    <div className="answer-options adaptive-options">
      {options.map((option, optionIndex) => <button key={option} type="button" disabled={answer !== null} className={answer === optionIndex ? (optionIndex === correctAnswer ? 'correct' : 'incorrect') : ''} onClick={() => choose(optionIndex)}>{option}</button>)}
    </div>
    <p className="quiz-feedback" aria-live="polite">{finished ? (english ? `Completed: ${score} of ${questions.length} correct.` : `Ai terminat: ${score} din ${questions.length} răspunsuri corecte.`) : answer === null ? (english ? 'Choose an answer.' : 'Alege un răspuns.') : answer === question.answer ? (english ? 'Correct!' : 'Corect!') : (english ? 'Not quite. Continue with the next question.' : 'Nu chiar. Continuă cu următorul exercițiu.')}{answer !== null && <span className="adaptive-explanation">{explanation}</span>}</p>
    <button type="button" className="learning-action" onClick={next}>{finished ? (english ? 'Try again' : 'Reia exercițiile') : (english ? 'Next question' : 'Următorul exercițiu')} →</button>
  </section>
}

export const scienceGeographyTracks = tracks
