import { NavLink, Route, Routes, Link } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import { settingsRepository } from './data/settingsRepository'
import { useTranslation } from 'react-i18next'
import { NotFoundPage } from './pages/NotFoundPage'
import { useAppStore } from './state/useAppStore'
import { JunoHome } from './components/JunoHome'
import { OfflineIndicator } from './components/OfflineIndicator'
import { ScreenTimeGuard } from './components/ScreenTimeGuard'
import { AccessibilityBar } from './components/AccessibilityBar'

const AdventureExtrasPage = lazy(() => import('./components/AdventureExtrasPage').then((module) => ({ default: module.AdventureExtrasPage })))
const MissionDetailPage = lazy(() => import('./components/MissionDetailPage').then((module) => ({ default: module.MissionDetailPage })))
const GameDetailPage = lazy(() => import('./components/GameDetailPage').then((module) => ({ default: module.GameDetailPage })))
const GamesHub = lazy(() => import('./components/GamesHub').then((module) => ({ default: module.GamesHub })))
const LearningHub = lazy(() => import('./components/LearningHub').then((module) => ({ default: module.LearningHub })))
const ParentDashboard = lazy(() => import('./components/ParentDashboard').then((module) => ({ default: module.ParentDashboard })))
const AdventureWorld = lazy(() => import('./components/AdventureWorld').then((module) => ({ default: module.AdventureWorld })))
const DrawingStudio = lazy(() => import('./components/DrawingStudio').then((module) => ({ default: module.DrawingStudio })))
const InteractiveStory = lazy(() => import('./components/InteractiveStory').then((module) => ({ default: module.InteractiveStory })))
const FaithCorner = lazy(() => import('./components/FaithCorner').then((module) => ({ default: module.FaithCorner })))

function AppLayout() {
  const { t, i18n } = useTranslation()
  const language = useAppStore((state) => state.language)
  const setLanguage = useAppStore((state) => state.setLanguage)
  const setSoundEnabled = useAppStore((state) => state.setSoundEnabled)
  const setVoiceEnabled = useAppStore((state) => state.setVoiceEnabled)
  const dyslexiaFriendly = useAppStore((state) => state.dyslexiaFriendly)
  useEffect(() => { void i18n.changeLanguage(language) }, [i18n, language])
  useEffect(() => { void settingsRepository.get().then(settings => { document.documentElement.dataset.reducedMotion = String(settings.reducedMotion); if (!useAppStore.getState().quietMode) { setSoundEnabled(settings.soundEnabled); setVoiceEnabled(settings.voiceEnabled) } }) }, [setSoundEnabled, setVoiceEnabled])
  const changeLanguage = (next: 'ro' | 'en') => {
    setLanguage(next)
    void i18n.changeLanguage(next)
  }
  return <div className={`site-frame${dyslexiaFriendly ? ' dyslexia-friendly' : ''}`}>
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
    <AccessibilityBar />
    <div id="main-content" tabIndex={-1}>
    <Suspense fallback={<div className="route-loading" role="status">{t('common.loading')}</div>}>
    <ScreenTimeGuard><Routes>
      <Route path="/" element={<JunoHome />} />
      <Route path="/aventuri" element={<AdventureWorld />} />
      <Route path="/aventuri/misiuni/:missionId" element={<MissionDetailPage />} />
      <Route path="/aventuri/activitati" element={<AdventureExtrasPage />} />
      <Route path="/jocuri" element={<GamesHub />} />
      <Route path="/jocuri/:gameId" element={<GameDetailPage />} />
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
