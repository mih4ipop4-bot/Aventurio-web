import { useMemo, useState } from 'react'
import { useAppStore } from '../state/useAppStore'
import { progressRepository } from '../data/progressRepository'
import { learningAgeGroups, traceLessons } from '../domain/learningContent'
import { LetterTracingActivity } from './LetterTracingActivity'
import { CountingActivity } from './CountingActivity'
import { VocabularyActivity } from './VocabularyActivity'
import { LogicQuizActivity } from './LogicQuizActivity'

export function LearningHub() {
  const [ageGroup, setAgeGroup] = useState('all')
  const [selectedLessonId, setSelectedLessonId] = useState('trace-L')
  const activeProfileId = useAppStore((state) => state.activeProfileId)
  const group = learningAgeGroups.find((item) => item.id === ageGroup) ?? learningAgeGroups[0]
  const availableLessons = useMemo(() => traceLessons.filter((lesson) => lesson.minAge <= group.max && lesson.maxAge >= group.min), [group])
  const selectedLesson = availableLessons.find((lesson) => lesson.id === selectedLessonId) ?? availableLessons[0] ?? traceLessons[0]

  async function completeLesson(activityId: string) {
    if (activeProfileId) await progressRepository.recordCompletion(activeProfileId, activityId, 100)
  }

  return <main className="app-shell learning-page">
    <div className="learning-intro"><span className="eyebrow">DESCOPERIM ÎMPREUNĂ</span><h1>Învățăm prin joacă!</h1><p>Litere, numere, cuvinte și mici provocări pentru minți curioase.</p></div>
    <div className="age-filter"><label htmlFor="learning-age">Alege grupa de vârstă</label><select id="learning-age" value={ageGroup} onChange={(event) => { setAgeGroup(event.target.value); setSelectedLessonId('trace-L') }}>{learningAgeGroups.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></div>
    <section className="letter-library" aria-label="Litere și cifre de exersat"><div className="letter-library-heading"><div><span className="eyebrow">TRASEAZĂ ȘI ÎNVAȚĂ</span><h2>Alege o literă sau o cifră</h2></div><span>{availableLessons.length} lecții</span></div><div className="letter-picker">{availableLessons.map((lesson) => <button type="button" key={lesson.id} className={selectedLesson.id === lesson.id ? 'selected' : ''} onClick={() => setSelectedLessonId(lesson.id)} aria-pressed={selectedLesson.id === lesson.id}>{lesson.character}</button>)}</div></section>
    <div className="learning-grid"><LetterTracingActivity key={selectedLesson.id} lesson={selectedLesson} onComplete={(id) => void completeLesson(id)} /><CountingActivity /><VocabularyActivity /><LogicQuizActivity /></div>
  </main>
}
