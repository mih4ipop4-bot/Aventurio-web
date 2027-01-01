import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { adventureMissions } from './AdventureWorld'
import { useAppStore } from '../state/useAppStore'
import { progressRepository } from '../data/progressRepository'
import { profileRepository } from '../data/profileRepository'

export function MissionDetailPage() {
  const { missionId } = useParams()
  const { i18n } = useTranslation()
  const en = i18n.language.startsWith('en')
  const mission = adventureMissions.find((item) => item.id === missionId)
  const profileId = useAppStore((state) => state.activeProfileId)
  const [done, setDone] = useState(false)
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | 'save-failed' | null>(null)
  const [saving, setSaving] = useState(false)
  const [profileAge, setProfileAge] = useState<number | null>(null)

  useEffect(() => {
    let cancelled = false
    setDone(false)
    setFeedback(null)
    if (!profileId) { setProfileAge(null); return }
    void Promise.all([profileRepository.list(), progressRepository.listForProfile(profileId)]).then(([profiles, items]) => {
      if (cancelled) return
      setProfileAge(profiles.find((profile) => profile.id === profileId)?.age ?? null)
      setDone(items.some((item) => item.completed && item.activityId === `adventure-mission-${missionId}`))
    }).catch(() => { if (!cancelled) setProfileAge(null) })
    return () => { cancelled = true }
  }, [profileId, missionId])

  if (!mission) return <Navigate to="/aventuri" replace />
  const title = en ? mission.title.en : mission.title.ro
  const completedLabel = en ? 'Mission completed!' : 'Misiune încheiată!'
  const ageMismatch = profileAge !== null && ((mission.age === 'early' && profileAge > 4) || (mission.age === 'preschool' && (profileAge < 5 || profileAge > 6)) || (mission.age === 'primary' && (profileAge < 7 || profileAge > 10)) || (mission.age === 'older' && profileAge < 11))

  async function answer(index: number) {
    if (!mission || done || saving) return
    if (index !== mission.answer) { setFeedback('wrong'); return }
    if (profileId) {
      setSaving(true)
      try {
        await progressRepository.recordCompletion(profileId, `adventure-mission-${mission.id}`, 100)
      } catch {
        setFeedback('save-failed')
        setSaving(false)
        return
      }
      setSaving(false)
    }
    setDone(true)
    setFeedback('correct')
  }

  return (
    <main className="app-shell mission-detail-page">
      <Link className="back-link" to="/aventuri">← {en ? 'All missions' : 'Toate misiunile'}</Link>
      <header className="mission-detail-hero">
        <span className="mission-detail-icon" aria-hidden="true">{mission.icon}</span>
        <span className="eyebrow">{en ? 'EXPLORER MISSION' : 'MISIUNE DE EXPLORATOR'}</span>
        <h1>{title}</h1>
        <p>{en ? mission.detail.en : mission.detail.ro}</p>
        <span className="mission-age-pill">{en ? ({early:'Ages 3–4',preschool:'Ages 5–6',primary:'Ages 7–10',older:'Ages 11–12'}[mission.age]) : ({early:'3–4 ani',preschool:'5–6 ani',primary:'7–10 ani',older:'11–12 ani'}[mission.age])}</span>
      </header>
      {ageMismatch && <p className="mission-age-note">{en ? 'This mission is designed for another age group. Ask an adult to check the selected profile.' : 'Această misiune este creată pentru o altă grupă de vârstă. Roagă un adult să verifice profilul selectat.'}</p>}
      <section className="mission-challenge-panel" aria-labelledby="mission-question">
        <span className="eyebrow">{en ? 'YOUR CHALLENGE' : 'PROVOCAREA TA'}</span>
        <h2 id="mission-question">{en ? mission.question.en : mission.question.ro}</h2>
        <div className="mission-detail-answers">
          {mission.options.map((option, index) => <button key={index} type="button" disabled={done || saving || ageMismatch} onClick={() => void answer(index)}>{en ? option.en : option.ro}</button>)}
        </div>
        {feedback === 'wrong' && <p className="mission-detail-feedback" role="status">{en ? 'Not quite. Try another answer!' : 'Nu chiar. Mai încearcă o dată!'}</p>}
        {feedback === 'save-failed' && <p className="mission-detail-feedback error" role="alert">{en ? 'Progress could not be saved. Please try again.' : 'Progresul nu a putut fi salvat. Încearcă din nou.'}</p>}
        {feedback === 'correct' && <div className="mission-success" role="status"><strong>⭐ {completedLabel}</strong><p>{en ? mission.explanation.en : mission.explanation.ro}</p></div>}
        {done && feedback !== 'correct' && <p className="mission-detail-feedback">{completedLabel}</p>}
      </section>
      <nav className="mission-detail-nav" aria-label={en ? 'Continue exploring' : 'Continuă explorarea'}>
        <Link to="/aventuri">{en ? '← Mission map' : '← Harta misiunilor'}</Link>
        <Link to="/jocuri">{en ? 'Explore games →' : 'Descoperă jocurile →'}</Link>
      </nav>
    </main>
  )
}
