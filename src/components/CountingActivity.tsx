import { useState } from 'react'

export function CountingActivity() {
  const [answer, setAnswer] = useState<number | null>(null)
  const [round, setRound] = useState(0)
  const count = round % 2 === 0 ? 3 : 4
  const options = count === 3 ? [2, 3, 5] : [3, 4, 6]
  const correct = answer === count
  return <section className="learning-card counting-card" aria-labelledby="count-title">
    <div className="learning-card-heading"><div><span className="eyebrow">NUMERE • EXERCIȚIU 1</span><h2 id="count-title">Câte steluțe vezi?</h2></div><span className="learning-icon">🔢</span></div>
    <p className="learning-description">Numără cu atenție și alege răspunsul corect.</p>
    <div className="counting-stars" aria-label={`${count} steluțe`}>{Array.from({ length: count }, (_, index) => <span key={index}>⭐</span>)}</div>
    <div className="answer-options">{options.map((option) => <button key={option} type="button" className={answer === option ? (correct ? 'correct' : 'incorrect') : ''} onClick={() => setAnswer(option)} aria-pressed={answer === option}>{option}</button>)}</div>
    <p className="quiz-feedback" aria-live="polite">{answer === null ? 'Alege câte steluțe sunt.' : correct ? '🎉 Corect! Ai numărat foarte bine!' : 'Mai încearcă! Numără fiecare steluță.'}</p>
    <button type="button" className="learning-action" onClick={() => { setAnswer(null); setRound((value) => value + 1) }}>Alt exercițiu →</button>
  </section>
}
