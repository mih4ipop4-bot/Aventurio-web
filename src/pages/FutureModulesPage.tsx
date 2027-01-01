import { Link } from 'react-router-dom'

const plannedModules = [
  { icon: '🧩', title: 'Puzzle-uri interactive', description: 'Jocuri de potrivire, orientare, forme și rezolvare de probleme.' },
  { icon: '🔢', title: 'Jocuri matematice', description: 'Numărare, calcule, măsurători și provocări logice pe niveluri.' },
  { icon: '🔤', title: 'Litere și cuvinte', description: 'Trasare, alfabet, vocabular și mici jocuri de citire.' },
  { icon: '🔬', title: 'Experimente și explorare', description: 'Experimente virtuale, natură, știință și descoperirea lumii.' },
]

export function FutureModulesPage() {
  return (
    <main className="future-modules-page">
      <Link className="back-link" to="/">← Înapoi la Aventurio</Link>
      <header className="future-modules-heading">
        <p className="eyebrow">URMĂTOARELE DESCOPERIRI</p>
        <h1>Module viitoare</h1>
        <p>Aici vom adăuga treptat jocuri HTML educative, independente și compatibile cu telefonul, tableta și calculatorul.</p>
      </header>
      <section className="future-modules-grid" aria-label="Catalogul modulelor planificate">
        {plannedModules.map((module) => (
          <article className="future-module-card" key={module.title}>
            <span className="future-module-icon" aria-hidden="true">{module.icon}</span>
            <div className="future-module-copy">
              <h2>{module.title}</h2>
              <p>{module.description}</p>
              <span className="future-module-status">În pregătire</span>
            </div>
          </article>
        ))}
      </section>
      <p className="future-modules-note">În această etapă este disponibil doar catalogul. Nu rulează încă jocuri HTML și nu se acordă progres sau recompense pentru aceste module.</p>
    </main>
  )
}
