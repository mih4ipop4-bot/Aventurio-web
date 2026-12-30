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
import { ScreenTimeGuard } from './components/ScreenTimeGuard'

const GamesHub = lazy(() => import('./components/GamesHub').then((module) => ({ default: module.GamesHub })))
const LearningHub = lazy(() => import('./components/LearningHub').then((module) => ({ default: module.LearningHub })))
const ParentDashboard = lazy(() => import('./components/ParentDashboard').then((module) => ({ default: module.ParentDashboard })))
const AdventureWorld = lazy(() => import('./components/AdventureWorld').then((module) => ({ default: module.AdventureWorld })))
const DrawingStudio = lazy(() => import('./components/DrawingStudio').then((module) => ({ default: module.DrawingStudio })))
const InteractiveStory = lazy(() => import('./components/InteractiveStory').then((module) => ({ default: module.InteractiveStory })))
const FaithCorner = lazy(() => import('./components/FaithCorner').then((module) => ({ default: module.FaithCorner })))

function HomePage() {
  const { t } = useTranslation()
  const worlds = [
    { path: '/aventuri', icon: '🌈', titleKey: 'world.adventureTitle', detailKey: 'world.adventureDetail', tone: 'peach' },
    { path: '/jocuri', icon: '🧩', titleKey: 'world.gamesTitle', detailKey: 'world.gamesDetail', tone: 'blue' },
    { path: '/invatare', icon: '📚', titleKey: 'world.learningTitle', detailKey: 'world.learningDetail', tone: 'green' },
    { path: '/atelier', icon: '🎨', titleKey: 'world.creativeTitle', detailKey: 'world.creativeDetail', tone: 'pink' },
    { path: '/povesti', icon: '✨', titleKey: 'world.storiesTitle', detailKey: 'world.storiesDetail', tone: 'lavender' },
    { path: '/credinta', icon: '🌟', titleKey: 'world.faithTitle', detailKey: 'world.faithDetail', tone: 'gold' }
  ]
  return <main className="app-shell">
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow"><span className="sparkle">✦</span> {t('homePage.eyebrow')}</span>
        <h1>{t('homePage.title')}</h1>
        <p>{t('homePage.description')}</p>
        <a className="start-button" href="#aventuri">{t('homePage.start')} <span aria-hidden="true">→</span></a>
        <div className="hero-footnote"><span>♡</span> {t('homePage.footnote')}</div>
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
      <SectionHeading eyebrow="homePage.worldEyebrow" title="homePage.worldTitle" id="world-heading" />
      <div className="world-grid">{worlds.map((world) => <WorldCard world={world} key={world.path} />)}</div>
    </section>
    <section className="characters-section" aria-labelledby="characters-heading">
      <SectionHeading eyebrow="homePage.friendsEyebrow" title="homePage.friendsTitle" id="characters-heading" />
      <p className="characters-intro">{t('homePage.friendsIntro')}</p>
      <div className="characters-grid">{characters.map((character) => <CharacterCard character={character} key={character.id} />)}</div>
    </section>
  </main>
}

function AppLayout() {
  const { t, i18n } = useTranslation()
  const language = useAppStore((state) => state.language)
  const setLanguage = useAppStore((state) => state.setLanguage)
  const setSoundEnabled = useAppStore((state) => state.setSoundEnabled)\n  const setVoiceEnabled = useAppStore((state) => state.setVoiceEnabled)
  useEffect(() => { void i18n.changeLanguage(language) }, [i18n, language])
  useEffect(() => { void settingsRepository.get().then(settings => { document.documentElement.dataset.reducedMotion = String(settings.reducedMotion); setSoundEnabled(settings.soundEnabled); setVoiceEnabled(settings.voiceEnabled) }) }, [setSoundEnabled, setVoiceEnabled])
  const changeLanguage = (next: 'ro' | 'en') => {
    setLanguage(next)
    void i18n.changeLanguage(next)
  }
  return <div className="site-frame">
    <a className="skip-link" href="#main-content" >{t('homePage.skip')}</a>
    <header className="topbar app-shell">
      <Link className="brand" to="/" aria-label={t('common.brand')}><span className="brand-mark">✦</span><span>aventurio</span></Link>
      <span className="topbar-note">{t('tagline')}</span>
      <div className="header-actions">
        <OfflineIndicator />
        <div className="language-switch" role="group" aria-label={t('common.language')}>
          <button type="button" className={language === 'ro' ? 'selected' : ''} onClick={() => changeLanguage('ro')}>RO</button>
          <button type="button" className={language === 'en' ? 'selected' : ''} onClick={() => changeLanguage('en')}>EN</button>
        </div>
        <NavLink className="parent-button" to="/parinti">{t('parents')}</NavLink>
      </div>
    </header>
    <div id="main-content" tabIndex={-1}>
    <Suspense fallback={<div className="route-loading" role="status">{t('common.loading')}</div>}>
    <ScreenTimeGuard><Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/aventuri" element={<AdventureWorld />} />
      <Route path="/jocuri" element={<GamesHub />} />
      <Route path="/invatare" element={<LearningHub />} />
      <Route path="/atelier" element={<DrawingStudio />} />
      <Route path="/povesti" element={<InteractiveStory />} />
      <Route path="/credinta" element={<FaithCorner />} />
      <Route path="/parinti" element={<ParentDashboard />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes></ScreenTimeGuard>
    </Suspense>
    </div>
    <footer className="footer app-shell"><span>{t('homePage.footnote')}</span><span>AVENTURIO <span aria-hidden="true">✦</span></span></footer>
  </div>
}

export default function App() {
  return <AppLayout />
}
