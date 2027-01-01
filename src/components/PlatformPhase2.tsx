import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { ActivityProgress } from '../domain/models'
import { categoryForGuide, type GuideId } from '../domain/ageCategories'
import {
  dailyAdventure, dailyActivityId, diplomaSvg, downloadSvg, passportBadges,
  readAdventureDays, recordAdventureDay, sudokuSheetSvg, tracingSheetSvg,
  type DailyQuestion
} from '../domain/platformPhase2'
import { progressRepository } from '../data/progressRepository'

/**
 * Daily Adventure: 3–5 minutes — one language exercise, one logic/maths
 * exercise and one curiosity, chosen deterministically for today and the
 * guide's age category. Finishing earns a star (real progress record) and
 * adds today to the cumulative adventure-days set. Missing a day never
 * takes anything away.
 */
export function DailyAdventure({ guideId, profileId, progress, onCompleted }: {
  guideId: GuideId
  profileId: string | null
  progress: ActivityProgress[] | null
  onCompleted?: () => void
}) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language.startsWith('en') ? 'en' : 'ro'
  const adventure = useMemo(
    () => dailyAdventure(new Date(), categoryForGuide(guideId).id),
    [guideId]
  )
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [wrong, setWrong] = useState(false)
  const [finished, setFinished] = useState(false)
  const [days, setDays] = useState<string[]>(() => readAdventureDays(profileId))

  useEffect(() => { setDays(readAdventureDays(profileId)) }, [profileId])

  const alreadyDone = finished
    || days.includes(adventure.dayKey)
    || (progress?.some((item) => item.completed && item.activityId === dailyActivityId(adventure.dayKey)) ?? false)

  const questions: DailyQuestion[] = [adventure.language, adventure.logic]
  const question = step < 2 ? questions[step] : null

  async function finish() {
    setFinished(true)
    setDays(recordAdventureDay(profileId, adventure.dayKey))
    if (profileId) {
      try {
        await progressRepository.recordCompletion(profileId, dailyActivityId(adventure.dayKey), 100)
        onCompleted?.()
      } catch { /* the warm message still shows */ }
    }
  }

  function choose(index: number) {
    if (!question || picked !== null) return
    if (index === question.answer) {
      setPicked(index)
      setWrong(false)
    } else {
      setWrong(true)
    }
  }

  function next() {
    setPicked(null)
    setWrong(false)
    if (step >= 2) void finish()
    else setStep(step + 1)
  }

  return (
    <section className="daily-adventure" aria-labelledby="daily-adventure-title">
      <div className="daily-adventure-copy">
        <h2 id="daily-adventure-title">🌅 {t('phase2.dailyTitle')}</h2>
        <p>{t('phase2.dailyHint')}</p>
        {days.length > 0 && <p className="daily-days">🗓️ {t('phase2.dailyDays', { count: days.length })}</p>}
      </div>
      {!open && !alreadyDone && (
        <button type="button" className="daily-start" onClick={() => setOpen(true)}>
          {t('phase2.dailyStart')}
        </button>
      )}
      {!open && alreadyDone && <p className="daily-done" role="status">{t('phase2.dailyDone')}</p>}
      {open && !finished && (
        <div className="daily-panel">
          <p className="daily-step">{t('phase2.dailyStep', { step: step + 1 })}</p>
          {question ? (
            <>
              <p className="daily-kind">{t(step === 0 ? 'phase2.dailyLanguage' : 'phase2.dailyLogic')}</p>
              <p className="daily-prompt">{question.prompt[lang]}</p>
              <div className="daily-options">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    type="button"
                    className={picked === index ? 'daily-option correct' : 'daily-option'}
                    aria-pressed={picked === index}
                    onClick={() => choose(index)}
                  >
                    {option[lang]}
                  </button>
                ))}
              </div>
              {wrong && picked === null && <p className="daily-feedback" role="status">💡 {t('phase2.dailyTryAgain')}</p>}
              {picked !== null && (
                <>
                  <p className="daily-feedback" role="status">🎉 {question.praise[lang]}</p>
                  <button type="button" className="daily-next" onClick={next}>{t('phase2.dailyNext')} →</button>
                </>
              )}
            </>
          ) : (
            <>
              <p className="daily-kind">{t('phase2.dailyCuriosity')}</p>
              <p className="daily-prompt">{adventure.curiosity[lang]}</p>
              <button type="button" className="daily-next" onClick={next}>{t('phase2.dailyFinish')} ⭐</button>
            </>
          )}
        </div>
      )}
      {finished && (
        <p className="daily-done" role="status">
          {t(profileId ? 'phase2.dailyComplete' : 'phase2.dailyCompleteNoProfile')}
        </p>
      )}
    </section>
  )
}

/**
 * Explorer Passport v1: thematic bilingual badges derived from real
 * progress — earned vs to-discover, no coins, no loot. Printable diploma
 * and sheets are generated locally as SVG.
 */
export function ExplorerPassport({ progress, profileName, totalStars }: {
  progress: ActivityProgress[] | null
  profileName: string | null
  totalStars: number
}) {
  const { t, i18n } = useTranslation()
  const lang = i18n.language.startsWith('en') ? 'en' : 'ro'
  const badges = passportBadges(progress ?? [])
  const earned = badges.filter((badge) => badge.earned).length

  return (
    <section className="passport" aria-labelledby="passport-title">
      <h2 id="passport-title">🛂 {t('phase2.passportTitle')}</h2>
      <p className="passport-hint">{t('phase2.passportHint')}</p>
      <p className="passport-count">🏅 {t('phase2.passportCount', { earned, total: badges.length })}</p>
      <div className="passport-grid">
        {badges.map((badge) => (
          <article key={badge.id} className={`passport-badge${badge.earned ? ' earned' : ' locked'}`}>
            <span className="passport-icon" aria-hidden="true">{badge.earned ? badge.icon : '🔒'}</span>
            <strong>{badge.title[lang]}</strong>
            <small>{badge.description[lang]}</small>
            <span className="passport-state">
              {badge.earned
                ? `✅ ${t('phase2.passportEarned')}`
                : `${t('phase2.passportLocked')} • ${t('phase2.passportProgress', { current: badge.current, target: badge.target })}`}
            </span>
          </article>
        ))}
      </div>
      <div className="passport-print">
        <button
          type="button"
          onClick={() => downloadSvg('aventurio-diploma.svg', diplomaSvg(profileName ?? 'Explorator', totalStars, lang))}
        >
          {t('phase2.diploma')}
        </button>
        <button type="button" onClick={() => downloadSvg('aventurio-fisa-trasare.svg', tracingSheetSvg(lang))}>
          {t('phase2.tracingSheet')}
        </button>
        <button type="button" onClick={() => downloadSvg('aventurio-fisa-sudoku.svg', sudokuSheetSvg(lang))}>
          {t('phase2.sudokuSheet')}
        </button>
      </div>
    </section>
  )
}
