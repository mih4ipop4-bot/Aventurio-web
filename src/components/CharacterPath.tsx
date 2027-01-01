import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { characters } from '../domain/characters'
import { pathForGuide, pathProgress, type Bilingual } from '../domain/characterPaths'
import type { GuideId } from '../domain/ageCategories'
import type { ActivityProgress } from '../domain/models'
import { ReadAloudButton } from './ReadAloudButton'

// UI chrome kept bilingual next to the path data (same pattern as the
// activity catalog titles), so RO/EN stay complete without growing i18n.
const ui = {
  eyebrow: { ro: 'TRASEUL PERSONAJULUI', en: 'CHARACTER PATH' },
  pathOf: { ro: 'Traseul lui', en: 'The path of' },
  progress: { ro: 'misiuni îndeplinite', en: 'missions done' },
  next: { ro: 'Următoarea misiune', en: 'Next mission' },
  done: { ro: 'Îndeplinită', en: 'Done' },
  go: { ro: 'Mergi la misiune', en: 'Go to the mission' },
  replay: { ro: 'Joacă din nou', en: 'Play again' },
  noProfile: {
    ro: 'Pornește un profil ca misiunile să se bifeze singure.',
    en: 'Start a profile so missions tick themselves off.'
  },
  freeNote: {
    ro: 'Traseul e o călătorie, nu o poartă: toate activitățile rămân deschise oricând.',
    en: 'The path is a journey, not a gate: every activity stays open any time.'
  }
} satisfies Record<string, Bilingual>

export function CharacterPath({ guideId, progress }: { guideId: GuideId; progress: ActivityProgress[] | null }) {
  const { i18n } = useTranslation()
  const lang: keyof Bilingual = i18n.language === 'en' ? 'en' : 'ro'
  const guide = characters.find((character) => character.id === guideId) ?? characters[0]
  const path = pathForGuide(guideId)
  const state = pathProgress(path, progress)
  let flatIndex = -1

  return (
    <section className="character-path" aria-labelledby="character-path-heading">
      <span className="eyebrow">{ui.eyebrow[lang]}</span>
      <h2 id="character-path-heading">
        {ui.pathOf[lang]} {guide.name}: {path.title[lang]}
      </h2>
      <div className="character-path-dialogue">
        <img src={guide.image} alt="" width={512} height={512} aria-hidden="true" />
        <p className="character-path-bubble" role="status">
          {state.complete ? path.dialogueFinale[lang] : path.dialogueIntro[lang]}
        </p>
        <ReadAloudButton text={state.complete ? path.dialogueFinale[lang] : path.dialogueIntro[lang]} />
      </div>
      <p className="character-path-progress" aria-live="polite">
        ⭐ {state.done} / {state.total} {ui.progress[lang]}
      </p>
      <div
        className="character-path-bar"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={state.total}
        aria-valuenow={state.done}
        aria-label={`${state.done} / ${state.total} ${ui.progress[lang]}`}
      >
        <span style={{ width: `${state.total === 0 ? 0 : (state.done / state.total) * 100}%` }} />
      </div>
      {progress === null && (
        <p className="character-path-note"><Link to="/parinti">{ui.noProfile[lang]}</Link></p>
      )}

      {path.chapters.map((chapter, chapterIndex) => (
        <div key={chapter.title.ro} className="character-path-chapter">
          <h3>
            {state.chaptersDone[chapterIndex] ? '✅ ' : '🗺️ '}
            {chapter.title[lang]}
          </h3>
          <ol className="character-path-stations">
            {chapter.missions.map((mission) => {
              flatIndex += 1
              const missionState = state.states[flatIndex]
              return (
                <li
                  key={mission.activityId}
                  className={`character-path-station is-${missionState}`}
                  aria-current={missionState === 'next' ? 'step' : undefined}
                >
                  <span className="character-path-station-icon" aria-hidden="true">
                    {missionState === 'done' ? '✅' : mission.icon}
                  </span>
                  <span className="character-path-station-copy">
                    <strong>{mission.title[lang]}</strong>
                    <small>{mission.objective[lang]}</small>
                    {missionState === 'next' && (
                      <span className="character-path-next-label">▶ {ui.next[lang]}</span>
                    )}
                    {missionState === 'done' && (
                      <span className="character-path-done-label">⭐ {ui.done[lang]}</span>
                    )}
                  </span>
                  <Link className="character-path-go" to={mission.section}>
                    {missionState === 'done' ? ui.replay[lang] : ui.go[lang]} ↗
                  </Link>
                  {missionState === 'next' && (
                    <span className="character-path-mission-dialogue">
                      <img src={guide.image} alt="" width={512} height={512} aria-hidden="true" />
                      <span className="character-path-bubble">{mission.dialogueBefore[lang]}</span>
                      <ReadAloudButton text={mission.dialogueBefore[lang]} />
                    </span>
                  )}
                </li>
              )
            })}
          </ol>
          {state.chaptersDone[chapterIndex] && !state.complete && (
            <div className="character-path-dialogue">
              <img src={guide.image} alt="" width={512} height={512} aria-hidden="true" />
              <p className="character-path-bubble" role="status">{chapter.dialogueEnd[lang]}</p>
              <ReadAloudButton text={chapter.dialogueEnd[lang]} />
            </div>
          )}
        </div>
      ))}
      <p className="character-path-note">{ui.freeNote[lang]}</p>
    </section>
  )
}
