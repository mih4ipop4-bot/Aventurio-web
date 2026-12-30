const worlds = [
  { icon: '🌈', title: 'Lumea Aventurilor', detail: 'Explorează tărâmuri noi', tone: 'peach' },
  { icon: '🧩', title: 'Jocuri istețe', detail: 'Logică, memorie și provocări', tone: 'blue' },
  { icon: '📚', title: 'Învățare', detail: 'Litere, numere și descoperiri', tone: 'green' },
  { icon: '🎨', title: 'Atelier creativ', detail: 'Desenează și creează', tone: 'pink' },
  { icon: '✨', title: 'Povești', detail: 'Povești de explorat împreună', tone: 'lavender' },
  { icon: '🌟', title: 'Colțul credinței', detail: 'Valori și povești pentru cei mici', tone: 'gold' }
]
export default function App() {
  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="/" aria-label="Aventurio – Acasă"><span className="brand-mark">✦</span><span>aventurio</span></a>
      <span className="topbar-note">O lume întreagă de descoperit</span>
      <button className="parent-button" type="button" aria-label="Zona părinților"><span aria-hidden="true">♧</span> Părinți</button>
    </header>
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow"><span className="sparkle">✦</span> JOACĂ. ÎNVAȚĂ. DESCOPERĂ.</span>
        <h1>Fiecare zi ascunde<br /><span>o nouă aventură!</span></h1>
        <p>Intră într-o lume plină de culoare, jocuri istețe și povești minunate alături de David, Liana și Gabriel.</p>
        <button className="start-button" type="button">Hai să explorăm <span aria-hidden="true">→</span></button>
        <div className="hero-footnote"><span>♡</span> Un spațiu sigur pentru micii exploratori</div>
      </div>
      <div className="hero-art" aria-label="Ilustrație decorativă cu o lume magică">
        <div className="sun-orb">☀</div><div className="cloud cloud-one" /><div className="cloud cloud-two" />
        <div className="rainbow">🌈</div><div className="floating-star star-one">✦</div><div className="floating-star star-two">✧</div>
        <div className="hill hill-back" /><div className="hill hill-front" /><div className="castle">🏰</div>
        <div className="tree tree-one">🌳</div><div className="tree tree-two">🌲</div><div className="path" />
        <div className="character character-david">🧒</div><div className="character character-liana">👧</div><div className="character character-gabriel">👦</div>
      </div>
    </section>
    <section className="world-section" aria-labelledby="world-heading">
      <div className="section-heading"><div><span className="eyebrow">ALEGEM O AVENTURĂ</span><h2 id="world-heading">Unde mergem astăzi?</h2></div><span className="section-decoration" aria-hidden="true">✧</span></div>
      <div className="world-grid">{worlds.map((world) =>
        <article className={'world-card ' + world.tone} key={world.title}>
          <span className="world-icon" aria-hidden="true">{world.icon}</span>
          <div><h3>{world.title}</h3><p>{world.detail}</p></div><span className="card-arrow" aria-hidden="true">↗</span>
        </article>
      )}</div>
    </section>
    <footer className="footer"><span>Făcut cu grijă pentru curiozitatea celor mici</span><span>AVENTURIO <span aria-hidden="true">✦</span></span></footer>
  </main>
}
