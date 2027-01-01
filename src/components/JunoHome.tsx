import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { characters, type AventurioCharacter } from '../domain/characters'
import { explorerStars, type ExplorerStars, type IslandId } from '../domain/explorerStars'
import { progressRepository } from '../data/progressRepository'
import { profileRepository } from '../data/profileRepository'
import { useAppStore } from '../state/useAppStore'
import { CharacterCard } from './CharacterCard'
import { ReadAloudButton } from './ReadAloudButton'
import { GUIDE_STORAGE_KEY, guideForAge, readGuideId } from '../domain/ageCategories'
import { DailyAdventure, ExplorerPassport } from './PlatformPhase2'
import { CharacterPath } from './CharacterPath'
import { islandGlow } from '../domain/platformPhase2'
import type { ActivityProgress } from '../domain/models'
import './JunoHome.css'

type GuideId = AventurioCharacter['id']

const GUIDE_KEY = GUIDE_STORAGE_KEY
const NIGHT_KEY = 'aventurio-juno-night'

const islands = [
  { id: 'adventure' as IslandId, path: '/aventuri', icon: '🌈', titleKey: 'world.adventureTitle', detailKey: 'world.adventureDetail', tone: 'peach' },
  { id: 'games' as IslandId, path: '/jocuri', icon: '🧩', titleKey: 'world.gamesTitle', detailKey: 'world.gamesDetail', tone: 'blue' },
  { id: 'learning' as IslandId, path: '/invatare', icon: '📚', titleKey: 'world.learningTitle', detailKey: 'world.learningDetail', tone: 'green' },
  { id: 'creative' as IslandId, path: '/atelier', icon: '🎨', titleKey: 'world.creativeTitle', detailKey: 'world.creativeDetail', tone: 'pink' },
  { id: 'stories' as IslandId, path: '/povesti', icon: '✨', titleKey: 'world.storiesTitle', detailKey: 'world.storiesDetail', tone: 'lavender' },
  { id: 'faith' as IslandId, path: '/credinta', icon: '🌟', titleKey: 'world.faithTitle', detailKey: 'world.faithDetail', tone: 'gold' }
]

function readGuide(): GuideId {
  return readGuideId() ?? 'david'
}

function readNight(): boolean {
  try { return window.localStorage.getItem(NIGHT_KEY) === '1' } catch { return false }
}

export function JunoHome() {
  const { t } = useTranslation()
  const [guideId, setGuideId] = useState<GuideId>(readGuide)
  const [guideWasChosen] = useState(() => readGuideId() !== null)
  const [night, setNight] = useState<boolean>(readNight)
  const guide = characters.find((character) => character.id === guideId) ?? characters[0]
  const activeProfileId = useAppStore((state) => state.activeProfileId)
  const [stars, setStars] = useState<ExplorerStars | null>(null)
  const [profileName, setProfileName] = useState<string | null>(null)
  const [progressList, setProgressList] = useState<ActivityProgress[] | null>(null)
  const [progressTick, setProgressTick] = useState(0)

  // Explorer stars come from the active profile's real progress records;
  // without an active profile nothing is invented or shown as a number.
  useEffect(() => {
    let cancelled = false
    setStars(null)
    setProfileName(null)
    if (!activeProfileId) { setProgressList(null); return }
    void Promise.all([progressRepository.listForProfile(activeProfileId), profileRepository.list()])
      .then(([progress, profiles]) => {
        if (cancelled) return
        setStars(explorerStars(progress))
        setProgressList(progress)
        const profile = profiles.find((item) => item.id === activeProfileId)
        setProfileName(profile?.name ?? null)
        // Initial suggestion only: if no guide was ever chosen, start from
        // the profile age's category; a manual choice is never overridden.
        if (!guideWasChosen && profile) setGuideId(guideForAge(profile.age))
      })
      .catch(() => { if (!cancelled) setStars(null) })
    return () => { cancelled = true }
  }, [activeProfileId, guideWasChosen, progressTick])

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
          <div className="juno-guide-face" aria-hidden="true"><img src={guide.image} alt="" width={512} height={512} /></div>
          <p className="juno-bubble" role="status">{t(`homeJuno.greeting.${guide.id}`)}</p>
          <ReadAloudButton text={t(`homeJuno.greeting.${guide.id}`)} />
        </div>
        <div className="juno-stars-counter" aria-live="polite" aria-label={t('homeJuno.starsLabel')}>
          {!activeProfileId ? (
            <Link className="juno-stars-empty" to="/parinti">⭐ {t('homeJuno.starsNoProfile')}</Link>
          ) : stars === null ? (
            <span className="juno-stars-empty">⭐ {t('homeJuno.starsLoading')}</span>
          ) : stars.total === 0 ? (
            <span className="juno-stars-empty">⭐ {t('homeJuno.starsZero', { name: profileName ?? '' })}</span>
          ) : (
            <>
              <span className="juno-stars-total">⭐ {stars.total}</span>
              <span className="juno-stars-text">{t(stars.total === 1 ? 'homeJuno.starsOne' : 'homeJuno.starsMany', { name: profileName ?? '', count: stars.total })}</span>
            </>
          )}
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
                <img className="juno-guide-thumb" src={character.image} alt="" width={512} height={512} aria-hidden="true" /> {character.name}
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

      <DailyAdventure guideId={guideId} profileId={activeProfileId} progress={progressList} onCompleted={() => setProgressTick((tick) => tick + 1)} />

      <section className="juno-map" id="harta" aria-labelledby="juno-map-heading">
        <h2 id="juno-map-heading">{t('homePage.worldTitle')}</h2>
        <p className="juno-map-hint">{t('homeJuno.mapHint')} <ReadAloudButton text={t('homeJuno.mapHint')} /></p>
        <svg className="juno-trail" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M8,18 C30,4 45,30 62,20 C80,10 88,34 94,52 C98,70 78,86 58,82 C38,78 22,92 8,84" fill="none" strokeWidth="1.6" strokeDasharray="3 3" />
        </svg>
        <div className="juno-islands">
          {islands.map((island, index) => (
            <Link key={island.path} className={`juno-island ${island.tone} island-${index + 1} glow-${islandGlow(stars?.byIsland[island.id] ?? 0)}`} to={island.path}>
              <span className="juno-island-icon" aria-hidden="true">{island.icon}</span>
              <span className="juno-island-copy">
                <strong>{t(island.titleKey)}</strong>
                <small>{t(island.detailKey)}</small>
              </span>
              {stars !== null && stars.byIsland[island.id] > 0 && (
                <span className="juno-island-stars" aria-label={t('homeJuno.islandStars', { count: stars.byIsland[island.id] })}>⭐ {stars.byIsland[island.id]}</span>
              )}
              <span className="card-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

<details className="juno-home-more">
        <summary>{t('homeJuno.moreExploration', 'Mai multe activități și progres')}</summary>
        <div className="juno-home-more-content">
          <CharacterPath guideId={guideId} progress={progressList} />
          <ExplorerPassport progress={progressList} profileName={profileName} totalStars={stars?.total ?? 0} />
          <section className="characters-section juno-team" aria-labelledby="juno-characters-heading">
            <h2 id="juno-characters-heading">{t('homePage.friendsTitle')}</h2>
            <p className="characters-intro">{t('homePage.friendsIntro')}</p>
            <div className="characters-grid">
              {characters.map((character) => <CharacterCard character={character} key={character.id} />)}
            </div>
          </section>
        </div>
      </details>

      <nav className="juno-bottom-nav" aria-label={t('homeJuno.navLabel')}>
        <a href="#harta"><span aria-hidden="true">🗺️</span>{t('homeJuno.navMap')}</a>
        <Link to="/jocuri"><span aria-hidden="true">🧩</span>{t('games')}</Link>
        <Link to="/parinti"><span aria-hidden="true">👨‍👩‍👧</span>{t('parents')}</Link>
      </nav>
    </main>
  )
}
