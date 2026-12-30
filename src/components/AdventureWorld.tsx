import { useState } from 'react'

const missions = [
  { id: 'observe', icon: '🔎', title: 'Descoperă trei lucruri din natură', detail: 'Privește în jur și găsește ceva verde, ceva rotund și ceva care se mișcă.' },
  { id: 'count', icon: '🌟', title: 'Numără cinci stele', detail: 'Numără încet și verifică dacă ai ajuns la cinci.' },
  { id: 'kindness', icon: '💛', title: 'O faptă bună', detail: 'Ajută pe cineva din familie cu un lucru mic.' }
]

export function AdventureWorld() {
  const [done, setDone] = useState<string[]>([])
  return <main className="app-shell adventure-page">
    <div className="module-intro"><span className="eyebrow">MISIUNI PENTRU EXPLORATORI</span><h1>Harta micilor aventuri</h1><p>Alege o misiune, descoperă ceva nou și bifeaz-o când ai terminat.</p></div>
    <div className="mission-progress"><strong>{done.length} / {missions.length}</strong><span>misiuni completate</span><div><i style={{ width: `${done.length / missions.length * 100}%` }} /></div></div>
    <div className="mission-list">{missions.map((mission, index) => <article className={`mission-card ${done.includes(mission.id) ? 'mission-done' : ''}`} key={mission.id}>
      <span className="mission-number">{index + 1}</span><span className="mission-icon">{mission.icon}</span><div className="mission-copy"><h2>{mission.title}</h2><p>{mission.detail}</p></div>
      <button type="button" className="mission-toggle" aria-pressed={done.includes(mission.id)} onClick={() => setDone((current) => current.includes(mission.id) ? current.filter((id) => id !== mission.id) : [...current, mission.id])}>{done.includes(mission.id) ? '✓ Gata' : 'Am reușit'}</button>
    </article>)}</div>
    {done.length === missions.length && <p className="mission-congrats" role="status">🏆 Ai încheiat toate misiunile! Ești un explorator minunat!</p>}
  </main>
}
