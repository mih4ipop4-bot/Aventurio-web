import { useState } from 'react'

const story = {
  start: { title: 'Misterul seminței strălucitoare', text: 'David, Liana și Gabriel găsesc în grădină o sămânță care luminează ușor. Din pământ se aude un foșnet blând. Ce fac prietenii?', choices: [{ label: 'O plantează cu grijă', next: 'plant' }, { label: 'Caută un loc însorit', next: 'sun' }] },
  plant: { title: 'Un început minunat', text: 'Cei trei prieteni pun sămânța în pământ moale și o udă. În fiecare zi au grijă de ea. Curând apare o tulpină mică, iar pe ea crește o floare care luminează grădina.', choices: [{ label: 'Continuă povestea', next: 'ending' }] },
  sun: { title: 'Locul potrivit', text: 'Prietenii găsesc un colț cald, lângă o rază de soare. Acolo pregătesc pământul și așază sămânța. Gabriel o udă cu stropitoarea lui mică.', choices: [{ label: 'Vezi ce se întâmplă', next: 'ending' }] },
  ending: { title: 'Grădina prieteniei', text: 'Din sămânță crește o floare mare, cu trei petale colorate. Prietenii înțeleg că lucrurile frumoase cresc atunci când avem răbdare, grijă și lucrăm împreună. Sfârșit fericit!', choices: [] }
}

export function InteractiveStory() {
  const [step, setStep] = useState<keyof typeof story>('start')
  const current = story[step]
  return <main className="app-shell story-page">
    <div className="module-intro"><span className="eyebrow">POVEȘTI CU ALEGERI</span><h1>O poveste prinde viață</h1><p>Alege ce fac personajele și descoperă cum se schimbă aventura.</p></div>
    <article className="story-book">
      <div className="story-art" aria-hidden="true">{step === 'ending' ? '🌸' : step === 'plant' ? '🌱' : step === 'sun' ? '☀️' : '🌰'}</div>
      <span className="eyebrow">AVENTURIO • POVESTE INTERACTIVĂ</span><h2>{current.title}</h2><p>{current.text}</p>
      <div className="story-choices">{current.choices.length ? current.choices.map((choice) => <button type="button" key={choice.next} className="story-choice" onClick={() => setStep(choice.next as keyof typeof story)}>{choice.label} <span>→</span></button>) : <button type="button" className="learning-action" onClick={() => setStep('start')}>↻ Citește din nou</button>}</div>
    </article>
  </main>
}
