import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { BridgeOfNumbersActivity, CastleEnigmaActivity } from './CatalogActivities3'
import { EcoStationActivity } from './CatalogActivities5'
import { CivicHub } from './CivicActivities'

export function AdventureExtrasPage() {
  const { i18n } = useTranslation()
  const en = i18n.language.startsWith('en')
  const [selected, setSelected] = useState<'bridge' | 'castle' | 'eco'>('bridge')
  return (
    <main className="app-shell adventure-extras-page">
      <Link className="back-link" to="/aventuri">← {en ? 'All missions' : 'Toate misiunile'}</Link>
      <div className="module-intro">
        <span className="eyebrow">{en ? 'MORE ADVENTURES' : 'MAI MULTE AVENTURI'}</span>
        <h1>{en ? 'Special activities' : 'Activități speciale'}</h1>
        <p>{en ? 'Explore extra challenges and the Little Citizens civic-learning collection.' : 'Descoperă provocări suplimentare și colecția de educație civică Micii Cetățeni.'}</p>
      </div>
      <section className="catalog-section">
        <div className="game-selector" aria-label={en ? 'Special activities' : 'Activități speciale'}>
          <button type="button" className={selected === 'bridge' ? 'selected' : ''} aria-pressed={selected === 'bridge'} onClick={() => setSelected('bridge')}>🌉 {en ? 'Bridge of Numbers' : 'Podul Cifrelor'}</button>
          <button type="button" className={selected === 'castle' ? 'selected' : ''} aria-pressed={selected === 'castle'} onClick={() => setSelected('castle')}>🏰 {en ? 'Castle Enigma' : 'Enigma Castelului'}</button>
          <button type="button" className={selected === 'eco' ? 'selected' : ''} aria-pressed={selected === 'eco'} onClick={() => setSelected('eco')}>🌍 {en ? 'Eco Station 2040' : 'Stația Ecologică 2040'}</button>
        </div>
        <div className="learning-grid">{selected === 'bridge' ? <BridgeOfNumbersActivity /> : selected === 'eco' ? <EcoStationActivity /> : <CastleEnigmaActivity />}</div>
      </section>
      <CivicHub />
    </main>
  )
}
