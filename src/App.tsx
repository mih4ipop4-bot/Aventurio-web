import { NavLink, Route, Routes, Link } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import { settingsRepository } from './data/settingsRepository'
import { useTranslation } from 'react-i18next'
import { NotFoundPage } from './pages/NotFoundPage'
import { useAppStore } from './state/useAppStore'
import { characters } from './domain/characters'
import { CharacterCard } from './components/CharacterCard'
import { WorldCard } from './components/WorldCard'
import { SectionHeading } from './components/SectionHeading'
import { OfflineIndicator } from './components/OfflineIndicator'

const MemoryMatchGame = lazy(() => import('./components/MemoryMatchGame').then((module) => ({ default: module.MemoryMatchGame })))
const LearningHub = lazy(() => import('./components/LearningHub').then((module) => ({ default: module.LearningHub })))
const ParentDashboard = lazy(() => import('./components/ParentDashboard').then((module) => ({ default: module.ParentDashboard })))
const AdventureWorld = lazy(() => import('./components/AdventureWorld').then((module) => ({ default: module.AdventureWorld })))
const DrawingStudio = lazy(() => import('./components/DrawingStudio').then((module) => ({ default: module.DrawingStudio })))
const InteractiveStory = lazy(() => import('./components/InteractiveStory').then((module) => ({ default: module.InteractiveStory })))
const FaithCorner = lazy(() => import('./components/FaithCorner').then((module) => ({ default: module.FaithCorner })))

const worlds = [
  { path: '/aventuri', icon: '🌈', title: 'Lumea Aventurilor', detail: 'Explorează tărâmuri noi', tone: 'peach' },
  { path: '/jocuri', icon: '🧩', title: 'Jocuri istețe', detail: 'Logică, memorie și provocări', tone: 'blue' },
  { path: '/invatare', icon: '📚', title: 'Învățare', detail: 'Litere, numere și descoperiri', tone: 'green' },
  { path: '/atelier', icon: '🎨', title: 'Atelier creativ', detail: 'Desenează și creează', tone: 'pink' },
  { path: '/povesti', icon: '✨', title: 'Povești', detail: 'Povești de explorat împreună', tone: 'lavender' },
  { path: '/credinta', icon: '🌟', title: 'Colțul credinței', detail: 'Valori și povești pentru cei mici', tone: 'gold' }
]

function HomePage() {
  return <main className="app-shell">
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow"><span className="sparkle">✦</span> JOACĂ. ÎNVAȚĂ. DESCOPERĂ.</span>
        <h1>Fiecare zi ascunde<br /><span>o nouă aventură!</span></h1>
        <p>Intră într-o lume plină de culoare, jocuri istețe și povești minunate alături de David, Liana și Gabriel.</p>
        <a className="start-button" href="#aventuri">Hai să explorăm <span aria-hidden="true">→</span></a>
        <div className="hero-footnote"><span>♡</span> Un spațiu sigur pentru micii exploratori</div>
      </div>
      <div className="hero-art" aria-label="Ilustrație decorativă cu o lume magică">
        <div className="sun-orb">☀</div><div className="cloud cloud-one" /><div className="cloud cloud-two" />
        <div className="rainbow">🌈</div><div className="floating-star star-one">✦</div><div className="floating-star star-two">✧</div>
        <div className="hill hill-back" /><div className="hill hill-front" /><div className="castle">🏰</div>
        <div className="tree tree-one">🌳</div><div className="tree tree-two">🌲</div>
        <div className="character character-david">🧒</div><div className="character character-liana">👧</div><div className="character character-gabriel">👦</div>
      </div>
    </section>
    <section className="world-section" id="aventuri" aria-labelledby="world-heading">
      <SectionHeading eyebrow="ALEGEM O AVENTURĂ" title="Unde mergem astăzi?" id="world-heading" />
      <div className="world-grid">{worlds.map((world) => <WorldCard world={world} key={world.path} />)}</div>
    </section>
    <section className="characters-section" aria-labelledby="characters-heading">
      <SectionHeading eyebrow="PRIETENII NOȘTRI" title="Cunoaște echipa Aventurio" id="characters-heading" />
      <p className="characters-intro">Trei prieteni te invită să înveți, să creezi și să descoperi în fiecare zi.</p>
      <div className="characters-grid">{characters.map((character) => <CharacterCard character={character} key={character.id} />)}</div>
    </section>
  </main>
}

function AppLayout() {
  const { t, i18n } = useTranslation()
  const language = useAppStore((state) => state.language)
  const setLanguage = useAppStore((state) => state.setLanguage)
  const changeLanguage = (next: 'ro' | 'en') => {
    setLanguage(next)
    void i18n.changeLanguage(next)
  }
  return <div className="site-frame">
    <a className="skip-link" href="#main-content">Sari la conținut</a>
    <header className="topbar app-shell">
      <Link className="brand" to="/" aria-label="Aventurio – Acasă"><span className="brand-mark">✦</span><span>aventurio</span></Link>
      <span className="topbar-note">{t('tagline')}</span>
      <div className="header-actions">
        <OfflineIndicator />
        <div className="language-switch" role="group" aria-label="Selectează limba">
          <button type="button" className={language === 'ro' ? 'selected' : ''} onClick={() => changeLanguage('ro')}>RO</button>
          <button type="button" className={language === 'en' ? 'selected' : ''} onClick={() => changeLanguage('en')}>EN</button>
        </div>
        <NavLink className="parent-button" to="/parinti">{t('parents')}</NavLink>
      </div>
    </header>
    <div id="main-content" tabIndex={-1}>
    <Suspense fallback={<div className="route-loading" role="status">Se pregătește aventura…</div>}>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/aventuri" element={<AdventureWorld />} />
      <Route path="/jocuri" element={<main className="app-shell game-page"><MemoryMatchGame /></main>} />
      <Route path="/invatare" element={<LearningHub />} />
      <Route path="/atelier" element={<DrawingStudio />} />
      <Route path="/povesti" element={<InteractiveStory />} />
      <Route path="/credinta" element={<FaithCorner />} />
      <Route path="/parinti" element={<ParentDashboard />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
    </Suspense>
    </div>
    <footer className="footer app-shell"><span>Făcut cu grijă pentru curiozitatea celor mici</span><span>AVENTURIO <span aria-hidden="true">✦</span></span></footer>
  </div>
}

export default function App() {
  return <AppLayout />
}
