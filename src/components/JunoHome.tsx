import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { characters, type AventurioCharacter } from '../domain/characters'
import { CharacterCard } from './CharacterCard'
import './JunoHome.css'

type GuideId = AventurioCharacter['id']

const GUIDE_KEY = 'aventurio-juno-guide'
const NIGHT_KEY = 'aventurio-juno-night'

const islands = [
  { path: '/aventuri', icon: '🌈', titleKey: 'world.adventureTitle', detailKey: 'world.adventureDetail', tone: 'peach' },
  { path: '/jocuri', icon: '🧩', titleKey: 'world.gamesTitle', detailKey: 'world.gamesDetail', tone: 'blue' },
  { path: '/invatare', icon: '📚', titleKey: 'world.learningTitle', detailKey: 'world.learningDetail', tone: 'green' },
  { path: '/atelier', icon: '🎨', titleKey: 'world.creativeTitle', detailKey: 'world.creativeDetail', tone: 'pink' },
  { path: '/povesti', icon: '✨', titleKey: 'world.storiesTitle', detailKey: 'world.storiesDetail', tone: 'lavender' },
  { path: '/credinta', icon: '🌟', titleKey: 'world.faithTitle', detailKey: 'world.faithDetail', tone: 'gold' }
]

function readGuide(): GuideId {
  try {
    const saved = window.localStorage.getItem(GUIDE_KEY)
    if (saved === 'david' || saved === 'liana' || saved === 'gabriel') return saved
  } catch { /* storage unavailable: fall back to default guide */ }
  return 'david'
}

function readNight(): boolean {
  try { return window.localStorage.getItem(NIGHT_KEY) === '1' } catch { return false }
}

export function JunoHome() {
  const { t } = useTranslation()
  const [guideId, setGuideId] = useState<GuideId>(readGuide)
  const [night, setNight] = useState<boolean>(readNight)
  const guide = characters.find((character) => character.id === guideId) ?? characters[0]

  useEffect(() => {
    try { window.localStorage.setItem(GUIDE_KEY, guideId) } catch { /* preference only */ }
  }, [guideId])
  useEffect(() => {
    try { window.localStorage.setItem(NIGHT_KEY, night ? '1' : '0') } catch { /* preference only */ }
  }, [night])

  return (
    <main className={`juno-home guide-${guide.color}${night ? ' juno-night' : ''}`}>
      <section className="juno-sky" aria-labelledby="juno-title">
        <div className="juno-cloud juno-cloud-one" aria-hidden="true" />
        <div className="juno-cloud juno-cloud-two" aria-hidden="true" />
        <div className="juno-sunmoon" aria-hidden="true">{night ? '🌙' : '☀️'}</div>
        {night && <div className="juno-stars" aria-hidden="true">✦ ✧ ✦&nbsp;&nbsp;✧&nbsp;&nbsp;✦ ✧</div>}
        <span className="eyebrow"><span className="sparkle">✦</span> {t('homePage.eyebrow')}</span>
        <h1 id="juno-title">{t('homePage.title')}</h1>
        <p className="juno-lead">{t('homePage.description')}</p>
        <div className="juno-guide-row">
          <div className="juno-guide-face" aria-hidden="true">{guide.emoji}</div>
          <p className="juno-bubble" role="status">{t(`homeJuno.greeting.${guide.id}`)}</p>
        </div>
        <div className="juno-controls">
          <div className="juno-guide-picker" role="group" aria-label={t('homeJuno.chooseGuide')}>
            {characters.map((character) => (
              <button
                key={character.id}
                type="button"
                className={character.id === guideId ? 'selected' : ''}
                aria-pressed={character.id === guideId}
                onClick={() => setGuideId(character.id)}
              >
                <span aria-hidden="true">{character.emoji}</span> {character.name}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="juno-night-toggle"
            aria-pressed={night}
            onClick={() => setNight((value) => !value)}
          >
            {night ? `☀️ ${t('homeJuno.day')}` : `🌙 ${t('homeJuno.night')}`}
          </button>
        </div>
      </section>

      <section className="juno-map" id="harta" aria-labelledby="juno-map-heading">
        <h2 id="juno-map-heading">{t('homePage.worldTitle')}</h2>
        <p className="juno-map-hint">{t('homeJuno.mapHint')}</p>
        <svg className="juno-trail" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M8,18 C30,4 45,30 62,20 C80,10 88,34 94,52 C98,70 78,86 58,82 C38,78 22,92 8,84" fill="none" strokeWidth="1.6" strokeDasharray="3 3" />
        </svg>
        <div className="juno-islands">
          {islands.map((island, index) => (
            <Link key={island.path} className={`juno-island ${island.tone} island-${index + 1}`} to={island.path}>
              <span className="juno-island-icon" aria-hidden="true">{island.icon}</span>
              <span className="juno-island-copy">
                <strong>{t(island.titleKey)}</strong>
                <small>{t(island.detailKey)}</small>
              </span>
              <span className="card-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="characters-section juno-team" aria-labelledby="juno-characters-heading">
        <h2 id="juno-characters-heading">{t('homePage.friendsTitle')}</h2>
        <p className="characters-intro">{t('homePage.friendsIntro')}</p>
        <div className="characters-grid">
          {characters.map((character) => <CharacterCard character={character} key={character.id} />)}
        </div>
      </section>

      <nav className="juno-bottom-nav" aria-label={t('homeJuno.navLabel')}>
        <a href="#harta"><span aria-hidden="true">🗺️</span>{t('homeJuno.navMap')}</a>
        <Link to="/jocuri"><span aria-hidden="true">🧩</span>{t('games')}</Link>
        <Link to="/parinti"><span aria-hidden="true">👨‍👩‍👧</span>{t('parents')}</Link>
      </nav>
    </main>
  )
}
