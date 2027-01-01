import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ReadAloudButton } from './ReadAloudButton'
import { progressRepository } from '../data/progressRepository'
import { useAppStore } from '../state/useAppStore'
import { KindnessSharedActivity, WhoMadeSunActivity } from './CatalogActivities2'
import { SowerParableActivity } from './CatalogActivities3'
import { ChoicesResponsibilityActivity } from './CatalogActivities5'

/**
 * Faith corner progress.
 *
 * The page has four gentle, real moments of completion: saying the short
 * prayer and doing today's kind deed for each of the three values
 * (kindness, gratitude, forgiveness). Each writes one completion through
 * the same progressRepository the rest of the app uses, with score 100
 * (a completed moment, like story/creative completions), so the home map
 * island and the parents' dashboard count it with the usual star rule.
 *
 * recordCompletion stores one record per profile+activityId (put), so
 * repeating a deed on later days refreshes the same record instead of
 * inflating stars endlessly: at most 4 faith activities × 3 stars.
 * Without an active profile nothing is recorded and no error is shown,
 * exactly like the other activity pages; the done state is local only.
 */
const values = [
  { id: 'faith-kindness', icon: '💛', titleKey: 'faithPage.kindness', textKey: 'faithPage.kindnessText' },
  { id: 'faith-gratitude', icon: '🙏', titleKey: 'faithPage.gratitude', textKey: 'faithPage.gratitudeText' },
  { id: 'faith-forgiveness', icon: '🤝', titleKey: 'faithPage.forgiveness', textKey: 'faithPage.forgivenessText' }
] as const

export function FaithCorner() {
  const { t } = useTranslation()
  const activeProfileId = useAppStore((s) => s.activeProfileId)
  const [done, setDone] = useState<string[]>([])
  const [pending, setPending] = useState<string[]>([])
  const [saveError, setSaveError] = useState(false)
  const prayerTitle = t('faithPage.prayerTitle')
  const prayerText = t('faithPage.prayerText')

  useEffect(() => {
    setDone([])
    if (!activeProfileId) return
    let cancelled = false
    void progressRepository.listForProfile(activeProfileId)
      .then((items) => {
        if (!cancelled) {
          setDone(items.filter((item) => item.completed && item.activityId.startsWith('faith-')).map((item) => item.activityId))
        }
      })
      .catch(() => { if (!cancelled) setDone([]) })
    return () => { cancelled = true }
  }, [activeProfileId])

  async function complete(activityId: string) {
    if (done.includes(activityId) || pending.includes(activityId)) return
    setSaveError(false)
    if (!activeProfileId) {
      setDone((current) => [...current, activityId])
      return
    }
    setPending((current) => [...current, activityId])
    try {
      // Persist first: never show a completed activity before IndexedDB confirms it.
      await progressRepository.recordCompletion(activeProfileId, activityId, 100)
      setDone((current) => [...current, activityId])
    } catch {
      setSaveError(true)
    } finally {
      setPending((current) => current.filter((id) => id !== activityId))
    }
  }

  const doneButton = (activityId: string, label: string) => (
    <button
      type="button"
      className="faith-done-button"
      disabled={done.includes(activityId) || pending.includes(activityId)}
      aria-pressed={done.includes(activityId)}
      onClick={() => complete(activityId)}
    >
      {done.includes(activityId) ? `⭐ ${t('faithPage.done')}` : pending.includes(activityId) ? t('faithPage.saving') : label}
    </button>
  )

  return (
    <main className="app-shell faith-page">
      <div className="module-intro">
        <span className="eyebrow">{t('faithPage.eyebrow')}</span>
        <h1>{t('faithPage.title')}</h1>
        <p>{t('faithPage.description')}</p>
      </div>
      <section className="faith-card prayer-card">
        <div className="faith-icon">🕊️</div>
        <span className="eyebrow">{t('faithPage.prayerEyebrow')}</span>
        <h2>{prayerTitle}</h2>
        <p>{prayerText}</p>
        <ReadAloudButton text={prayerTitle + '. ' + prayerText} />
        {doneButton('faith-prayer', t('faithPage.prayerDone'))}
      </section>
      {saveError && <p className="error-message" role="alert">{t('faithPage.saveError')}</p>}
      <section className="faith-values">
        <h2>{t('faithPage.valuesTitle')}</h2>
        <div className="value-grid">
          {values.map((value) => (
            <article key={value.id}>
              <span>{value.icon}</span>
              <h3>{t(value.titleKey)}</h3>
              <p>{t(value.textKey)}</p>
              {doneButton(value.id, t('faithPage.deedDone'))}
            </article>
          ))}
        </div>
      </section>
      <WhoMadeSunActivity />
      <KindnessSharedActivity />
      <SowerParableActivity />
      <ChoicesResponsibilityActivity />
    </main>
  )
}
