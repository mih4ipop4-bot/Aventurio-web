import { useEffect, useRef, useState, type FormEvent } from 'react'
import { profileRepository } from '../data/profileRepository'
import { progressRepository } from '../data/progressRepository'
import type { ActivityProgress, ChildProfile } from '../domain/models'
import { useAppStore } from '../state/useAppStore'

const avatars = ['🦊', '🐼', '🐻', '🐰', '🦁', '🐸', '🦄', '🐨']

export function ParentDashboard() {
  const [profiles, setProfiles] = useState<ChildProfile[]>([])
  const [progress, setProgress] = useState<ActivityProgress[]>([])
  const [name, setName] = useState('')
  const [age, setAge] = useState(6)
  const [avatar, setAvatar] = useState(avatars[0])
  const [error, setError] = useState('')
  const [editingProfileId, setEditingProfileId] = useState<string | null>(null)
  const mounted = useRef(true)
  const activeProfileId = useAppStore((state) => state.activeProfileId)
  const setActiveProfile = useAppStore((state) => state.setActiveProfile)
  const activeProfile = profiles.find((profile) => profile.id === activeProfileId) ?? null

  async function refreshProfiles() {
    const items = await profileRepository.list()
    if (!mounted.current) return
    setProfiles(items)
    if (activeProfileId && !items.some((item) => item.id === activeProfileId)) setActiveProfile(null)
    if (!activeProfileId && items.length > 0) setActiveProfile(items[0].id)
  }

  useEffect(() => {
    mounted.current = true
    void refreshProfiles()
    return () => { mounted.current = false }
  }, [])

  useEffect(() => {
    if (!activeProfileId) { setProgress([]); return }
    void progressRepository.listForProfile(activeProfileId).then((items) => {
      if (mounted.current) setProgress(items)
    })
  }, [activeProfileId, profiles.length])

  async function addProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanName = name.trim()
    if (!cleanName) { setError('Scrie prenumele copilului.'); return }
    const now = new Date().toISOString()
    const existing = profiles.find((item) => item.id === editingProfileId)
    const profile: ChildProfile = {
      id: existing?.id ?? crypto.randomUUID(),
      name: cleanName,
      age,
      avatar,
      createdAt: existing?.createdAt ?? now,
      updatedAt: now
    }
    try {
      await profileRepository.save(profile)
      setName('')
      setEditingProfileId(null)
      setError('')
      setActiveProfile(profile.id)
      await refreshProfiles()
    } catch {
      setError('Profilul nu a putut fi salvat. Verifică datele și încearcă din nou.')
    }
  }

  function editProfile(profile: ChildProfile) {
    setEditingProfileId(profile.id)
    setName(profile.name)
    setAge(profile.age)
    setAvatar(profile.avatar)
    setError('')
  }

  async function removeProfile(profile: ChildProfile) {
    await profileRepository.remove(profile.id)
    if (activeProfileId === profile.id) setActiveProfile(null)
    await refreshProfiles()
  }

  return <main className="app-shell parent-dashboard">
    <div className="parent-intro"><span className="eyebrow">SPAȚIUL FAMILIEI</span><h1>Zona părinților</h1><p>Profilurile și progresul sunt păstrate local pe acest dispozitiv.</p></div>
    <div className="parent-layout">
      <section className="parent-panel">
        <div className="parent-panel-heading"><div><span className="eyebrow">MICII EXPLORATORI</span><h2>Profilurile copiilor</h2></div><span>👨‍👩‍👧‍👦</span></div>
        {profiles.length === 0 ? <p className="empty-profiles">Încă nu există profiluri. Creează primul profil pentru a începe să salvezi progresul.</p> :
          <div className="profile-list">{profiles.map((profile) => <article className={`profile-item ${activeProfileId === profile.id ? 'active' : ''}`} key={profile.id}>
            <button type="button" className="profile-select" onClick={() => setActiveProfile(profile.id)}><span className="profile-avatar">{profile.avatar}</span><span className="profile-copy"><strong>{profile.name}</strong><small>{profile.age} ani {activeProfileId === profile.id ? '• Profil activ' : ''}</small></span></button>
            <div className="profile-actions"><button type="button" className="profile-edit" onClick={() => editProfile(profile)}>Editează</button><button type="button" className="profile-delete" aria-label={`Șterge profilul ${profile.name}`} onClick={() => void removeProfile(profile)}>Șterge</button></div>
          </article>)}</div>}
        <form className="profile-form" onSubmit={(event) => void addProfile(event)}>
          <h3>{editingProfileId ? 'Editează profilul' : 'Adaugă un profil nou'}</h3>
          <label htmlFor="child-name">Prenumele copilului</label>
          <input id="child-name" value={name} onChange={(event) => setName(event.target.value)} maxLength={40} placeholder="Ex.: Alex" required />
          <label htmlFor="child-age">Vârsta</label>
          <select id="child-age" value={age} onChange={(event) => setAge(Number(event.target.value))}>{Array.from({ length: 10 }, (_, index) => index + 3).map((value) => <option value={value} key={value}>{value} ani</option>)}</select>
          <span className="avatar-label">Alege un avatar</span>
          <div className="avatar-picker">{avatars.map((item) => <button type="button" key={item} className={avatar === item ? 'chosen' : ''} onClick={() => setAvatar(item)} aria-label={`Avatar ${item}`} aria-pressed={avatar === item}>{item}</button>)}</div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button type="submit" className="learning-action">{editingProfileId ? 'Salvează modificările' : '+ Creează profil'}</button>
          {editingProfileId && <button type="button" className="profile-cancel" onClick={() => { setEditingProfileId(null); setName(''); setError('') }}>Anulează editarea</button>}
        </form>
      </section>
      <section className="parent-panel progress-panel">
        <div className="parent-panel-heading"><div><span className="eyebrow">EVOLUȚIE ȘI RECOMPENSE</span><h2>Progresul copilului</h2></div><span>🏆</span></div>
        {!activeProfile ? <p className="empty-profiles">Selectează sau creează un profil pentru a vedea progresul activităților.</p> : <>
          <div className="active-child"><span>{activeProfile.avatar}</span><div><strong>{activeProfile.name}</strong><small>{activeProfile.age} ani • profil selectat</small></div></div>
          <div className="progress-stats"><div><strong>{progress.filter((item) => item.completed).length}</strong><span>activități încheiate</span></div><div><strong>{progress.filter((item) => item.completed).length} ⭐</strong><span>steluțe câștigate</span></div></div>
          <h3 className="recent-title">Activități recente</h3>
          {progress.length === 0 ? <p className="empty-profiles">Progresul va apărea aici după primele activități.</p> : <ul className="progress-list">{progress.map((item) => <li key={item.id}><span>🌟</span><span>{item.activityId === 'memory-match' ? 'Găsește perechile' : item.activityId}</span><strong>{item.score}%</strong></li>)}</ul>}
        </>}
        <p className="privacy-note">🔒 Date locale pe acest dispozitiv. Zona părinților nu reprezintă autentificare securizată.</p>
      </section>
    </div>
  </main>
}
