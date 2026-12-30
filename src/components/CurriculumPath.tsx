import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { curriculumTracks } from '../domain/curriculum'
import { progressRepository } from '../data/progressRepository'
import { useAppStore } from '../state/useAppStore'
import { ReadAloudButton } from './ReadAloudButton'
import { playUiSound } from '../utils/sound'

type Props = { ageGroup: string }
export function CurriculumPath({ ageGroup }: Props) {
  const { i18n } = useTranslation()
  const language = i18n.language.startsWith('en') ? 'en' : 'ro'
  const profileId = useAppStore(state => state.activeProfileId)
  const soundEnabled = useAppStore(state => state.soundEnabled)
  const track = useMemo(() => curriculumTracks.find(item => item.id === ageGroup) ?? curriculumTracks[0], [ageGroup])
  const [completed, setCompleted] = useState<string[]>([])
  const [activeLevelId, setActiveLevelId] = useState<string | null>(null)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [selectedSequence, setSelectedSequence] = useState<number[]>([])
  const [selectedMatchLeft, setSelectedMatchLeft] = useState<number | null>(null)
  const [matchedPairs, setMatchedPairs] = useState<number[]>([])
  const [matchError, setMatchError] = useState(false)
  const [wordSelection, setWordSelection] = useState<number[]>([])
  const [wordError, setWordError] = useState(false)
  const [numericInput, setNumericInput] = useState('')
  const [numericError, setNumericError] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)
  const [result, setResult] = useState<'passed' | 'retry' | null>(null)
  const [saving, setSaving] = useState(false)
  const activeLevel = track.levels.find(level => level.id === activeLevelId)
  const question = activeLevel?.questions[questionIndex]
  const requiredCorrect = activeLevel ? Math.ceil(activeLevel.questions.length * 2 / 3) : 0
  const copy = (ro: string, en: string) => language === 'en' ? en : ro

  useEffect(() => {
    let cancelled = false
    setActiveLevelId(null)
    setQuestionIndex(0)
    setSelectedAnswer(null)
    setSelectedSequence([])
    setSelectedMatchLeft(null)
    setMatchedPairs([])
    setMatchError(false)
    setWordSelection([])
    setWordError(false)
    setNumericInput('')
    setNumericError(false)
    setCorrectCount(0)
    setResult(null)
    if (!profileId) { setCompleted([]); return }
    void progressRepository.listForProfile(profileId).then(items => {
      if (!cancelled) setCompleted(items.filter(item => item.completed && item.score >= 67 && item.activityId.startsWith('curriculum-' + track.id + '-')).map(item => item.activityId.replace('curriculum-' + track.id + '-', '')))
    })
    return () => { cancelled = true }
  }, [profileId, track])

  const startLevel = (id: string) => {
    setActiveLevelId(id)
    setQuestionIndex(0)
    setSelectedAnswer(null)
    setSelectedSequence([])
    setSelectedMatchLeft(null)
    setMatchedPairs([])
    setMatchError(false)
    setWordSelection([])
    setWordError(false)
    setNumericInput('')
    setNumericError(false)
    setCorrectCount(0)
    setResult(null)
  }
  const chooseAnswer = (answer: number) => {
    if (selectedAnswer !== null || result !== null || !question) return
    setSelectedAnswer(answer)
    const isCorrect = answer === question.answer
    playUiSound(soundEnabled, isCorrect ? 'success' : 'tap')
    if (isCorrect) setCorrectCount(value => value + 1)
  }
  const chooseSequenceItem = (item: number) => {
    if (!question || selectedAnswer !== null || selectedSequence.includes(item)) return
    const next = [...selectedSequence, item]
    setSelectedSequence(next)
    if (next.length === (question.sequenceAnswer?.length ?? 0)) {
      const correct = next.every((value, index) => value === question.sequenceAnswer?.[index])
      setSelectedAnswer(-2)
      if (correct) setCorrectCount(value => value + 1)
      playUiSound(soundEnabled, correct ? 'success' : 'tap')
    }
  }
  const chooseWordLetter = (index: number) => {
    if (!question || selectedAnswer !== null || wordSelection.includes(index)) return
    setWordSelection(items => [...items, index])
    setWordError(false)
  }
  const verifyWord = () => {
    if (!question || selectedAnswer !== null) return
    const letters = language === 'en' ? question.wordLettersEn : question.wordLettersRo
    const target = language === 'en' ? question.wordAnswerEn : question.wordAnswerRo
    if (!letters || !target || wordSelection.length !== letters.length) return
    const attempt = wordSelection.map(index => letters[index]).join('')
    if (attempt === target) {
      setSelectedAnswer(-4)
      setCorrectCount(value => value + 1)
      setWordError(false)
      playUiSound(soundEnabled, 'success')
    } else {
      setWordError(true)
      playUiSound(soundEnabled, 'tap')
    }
  }
  const verifyNumeric = () => {
    if (!question || selectedAnswer !== null || !numericInput.trim()) return
    const parsed = Number(numericInput)
    if (Number.isFinite(parsed) && parsed === question.numericAnswer) {
      setSelectedAnswer(-5)
      setCorrectCount(value => value + 1)
      setNumericError(false)
      playUiSound(soundEnabled, 'success')
    } else {
      setNumericError(true)
      playUiSound(soundEnabled, 'tap')
    }
  }
  const chooseMatchingRight = (rightIndex: number) => {
    if (!question || selectedMatchLeft === null || selectedAnswer !== null || matchedPairs.includes(rightIndex)) return
    if (selectedMatchLeft === rightIndex) {
      const next = [...matchedPairs, rightIndex]
      setMatchedPairs(next)
      setMatchError(false)
      playUiSound(soundEnabled, 'success')
      if (next.length === (question.matchingPairsRo?.length ?? 0)) {
        setSelectedAnswer(-3)
        setCorrectCount(value => value + 1)
      }
    } else {
      setMatchError(true)
      playUiSound(soundEnabled, 'tap')
    }
    setSelectedMatchLeft(null)
  }
  const advance = async () => {
    if (!activeLevel || selectedAnswer === null) return
    if (questionIndex < activeLevel.questions.length - 1) {
      setQuestionIndex(value => value + 1)
      setSelectedAnswer(null)
      setSelectedSequence([])
      setSelectedMatchLeft(null)
      setMatchedPairs([])
      setMatchError(false)
      setWordSelection([])
      setWordError(false)
      setNumericInput('')
      setNumericError(false)
      return
    }
    const finalScore = Math.round((correctCount / activeLevel.questions.length) * 100)
    const passed = correctCount >= requiredCorrect
    setResult(passed ? 'passed' : 'retry')
    if (passed) {
      setCompleted(items => items.includes(activeLevel.id) ? items : [...items, activeLevel.id])
      if (profileId) {
        setSaving(true)
        try { await progressRepository.recordCompletion(profileId, 'curriculum-' + track.id + '-' + activeLevel.id, finalScore) }
        finally { setSaving(false) }
      }
    }
  }

  if (activeLevel && question) {
    const isCorrect = question.kind === 'sequence' ? selectedSequence.every((value, index) => value === question.sequenceAnswer?.[index]) && selectedSequence.length === (question.sequenceAnswer?.length ?? 0) : question.kind === 'matching' ? matchedPairs.length === (question.matchingPairsRo?.length ?? 0) : question.kind === 'word' ? selectedAnswer === -4 : question.kind === 'numeric' ? selectedAnswer === -5 : selectedAnswer === question.answer
    return <section className="curriculum-path learning-card" aria-label={copy('Nivel în desfășurare', 'Level in progress')}>
      <div className="curriculum-topline"><span className="eyebrow">{copy('MISIUNE DE ÎNVĂȚARE', 'LEARNING MISSION')}</span><button type="button" className="curriculum-back" onClick={() => setActiveLevelId(null)}>{copy('← Înapoi la niveluri', '← Back to levels')}</button></div>
      <h2>{language === 'en' ? activeLevel.titleEn : activeLevel.titleRo}</h2>
      <p className="curriculum-subject">{language === 'en' ? activeLevel.subjectEn : activeLevel.subjectRo} · {copy('Întrebarea', 'Question')} {questionIndex + 1}/{activeLevel.questions.length}</p>
      <div className="curriculum-progress"><span style={{ width: ((questionIndex + (selectedAnswer === null ? 0 : 1)) / activeLevel.questions.length * 100) + '%' }} /></div>
      {result === null ? <>
        <h3 className="curriculum-question">{language === 'en' ? question.promptEn : question.promptRo}</h3>
        <ReadAloudButton text={language === 'en' ? question.promptEn : question.promptRo} />
        {question.kind === 'sequence' ? <><p className="curriculum-instruction">{copy('Selectează elementele în ordinea corectă.', 'Select the items in the correct order.')}</p><div className="curriculum-options curriculum-sequence">{(language === 'en' ? question.optionsEn : question.optionsRo).map((option, index) => <button type="button" key={option} disabled={selectedAnswer !== null || selectedSequence.includes(index)} className={selectedSequence.includes(index) ? 'selected' : ''} onClick={() => chooseSequenceItem(index)}><span>{selectedSequence.includes(index) ? selectedSequence.indexOf(index) + 1 : '＋'}</span>{option}</button>)}</div><p className="curriculum-sequence-progress">{copy('Pași selectați:', 'Steps selected:')} {selectedSequence.length}/{question.sequenceAnswer?.length ?? 0}</p></> : question.kind === 'matching' ? <><p className="curriculum-instruction">{copy('Alege un element din stânga, apoi perechea lui din dreapta.', 'Choose an item on the left, then its match on the right.')}</p><div className="curriculum-matching"><div className="curriculum-match-column"><span>{copy('Elemente','Items')}</span>{(language === 'en' ? question.matchingPairsEn : question.matchingPairsRo)?.map((pair,index)=><button type="button" key={pair[0]} disabled={selectedAnswer !== null || matchedPairs.includes(index)} className={selectedMatchLeft === index ? 'selected' : ''} onClick={()=>{setSelectedMatchLeft(index);setMatchError(false)}}>{pair[0]}</button>)}</div><div className="curriculum-match-column"><span>{copy('Perechi','Matches')}</span>{(question.matchingOrder ?? [0,1,2]).map(index=>{const pair=(language === 'en' ? question.matchingPairsEn : question.matchingPairsRo)?.[index];return pair ? <button type="button" key={pair[1]} disabled={selectedAnswer !== null || matchedPairs.includes(index) || selectedMatchLeft === null} className={matchedPairs.includes(index) ? 'matched' : ''} onClick={()=>chooseMatchingRight(index)}>{pair[1]}</button> : null})}</div></div><p className="curriculum-sequence-progress">{copy('Perechi găsite:', 'Pairs matched:')} {matchedPairs.length}/{question.matchingPairsRo?.length ?? 0}</p>{matchError && <p className="curriculum-match-error" role="status">{copy('Nu se potrivesc. Mai încearcă!', 'Not a match. Try again!')}</p>}</> : question.kind === 'word' ? <><p className="curriculum-instruction">{copy('Atinge literele în ordinea corectă pentru a forma cuvântul.', 'Tap the letters in the correct order to build the word.')}</p><div className="curriculum-word-answer" aria-label={copy('Cuvântul format','Built word')}>{wordSelection.map((index,position)=>{const letters=language === 'en' ? question.wordLettersEn : question.wordLettersRo;return <span key={position}>{letters?.[index]}</span>})}{Array.from({length:Math.max(0,(language === 'en' ? question.wordLettersEn : question.wordLettersRo)?.length ?? 0)-wordSelection.length},(_,index)=><span className="empty" key={'empty-'+index}>·</span>)}</div><div className="curriculum-word-tiles">{(language === 'en' ? question.wordLettersEn : question.wordLettersRo)?.map((letter,index)=><button type="button" key={index} disabled={selectedAnswer !== null || wordSelection.includes(index)} className={wordSelection.includes(index) ? 'used' : ''} onClick={()=>chooseWordLetter(index)}>{letter}</button>)}</div><div className="curriculum-word-actions">{selectedAnswer === null && wordSelection.length > 0 && <button type="button" className="curriculum-word-reset" onClick={()=>{setWordSelection([]);setWordError(false)}}>{copy('Șterge și încearcă din nou','Clear and try again')}</button>}{selectedAnswer === null && wordSelection.length === (language === 'en' ? question.wordLettersEn : question.wordLettersRo)?.length && <button type="button" className="learning-action" onClick={verifyWord}>{copy('Verifică','Check')} →</button>}</div>{wordError && <p className="curriculum-match-error" role="status">{copy('Ordinea nu este corectă. Poți rearanja literele și încerca din nou.','That order is not correct. Rearrange the letters and try again.')}</p>}</> : question.kind === 'numeric' ? <><p className="curriculum-instruction">{copy('Scrie răspunsul numeric. Poți încerca din nou dacă greșești.', 'Enter the number. You can try again if it is incorrect.')}</p><label className="curriculum-numeric-label" htmlFor="curriculum-numeric-answer">{copy('Răspunsul tău','Your answer')}</label><input id="curriculum-numeric-answer" className="curriculum-numeric-input" type="number" inputMode="numeric" step="1" value={numericInput} disabled={selectedAnswer !== null} onChange={event=>{setNumericInput(event.target.value);setNumericError(false)}} onKeyDown={event=>{if(event.key==='Enter')verifyNumeric()}}/><div className="curriculum-word-actions">{selectedAnswer === null && numericInput.trim() !== '' && <button type="button" className="learning-action" onClick={verifyNumeric}>{copy('Verifică răspunsul','Check answer')} →</button>}</div>{numericError && <p className="curriculum-match-error" role="status">{copy('Nu este răspunsul corect. Verifică operația și încearcă din nou.','That is not correct. Check your calculation and try again.')}</p>}</> : <div className={'curriculum-options' + (question.kind === 'true-false' ? ' curriculum-true-false' : '')}>{(language === 'en' ? question.optionsEn : question.optionsRo).map((option, index) => <button type="button" key={option} disabled={selectedAnswer !== null} className={selectedAnswer === index ? (isCorrect ? 'correct' : 'incorrect') : ''} onClick={() => chooseAnswer(index)}>{option}</button>)}</div>}
        {selectedAnswer !== null && <div className="curriculum-feedback" role="status"><strong>{isCorrect ? copy('Corect! Bravo!', 'Correct! Well done!') : copy('Mai încearcă data viitoare!', 'Keep practising!')}</strong><span>{language === 'en' ? question.explanationEn : question.explanationRo}</span><button type="button" className="learning-action" onClick={() => void advance()}>{questionIndex === activeLevel.questions.length - 1 ? copy('Vezi rezultatul', 'See result') : copy('Următoarea întrebare', 'Next question')} →</button></div>}
      </> : <div className="curriculum-result" role="status"><span className="curriculum-result-icon">{result === 'passed' ? '🏆' : '💪'}</span><h3>{result === 'passed' ? copy('Nivel trecut!', 'Level completed!') : copy('Mai exersăm?', 'Try again?')}</h3><p>{copy('Ai răspuns corect la', 'You answered correctly')} {correctCount} {copy('din', 'out of')} {activeLevel.questions.length} {copy('întrebări.', 'questions.')} {result === 'passed' ? copy('Ai câștigat o stea și ai deblocat următorul nivel!', 'You earned a star and unlocked the next level!') : copy(`Ai nevoie de cel puțin ${requiredCorrect} răspunsuri corecte. Reia misiunea!`, `You need at least ${requiredCorrect} correct answers. Try the mission again!`)}</p><button type="button" className="learning-action" onClick={() => setActiveLevelId(null)}>{copy('Înapoi la traseu', 'Back to path')} →</button></div>}
      {saving && <p role="status">{copy('Salvăm progresul…', 'Saving progress…')}</p>}
    </section>
  }

  const unlockedCount = track.levels.filter((_, index) => index === 0 || completed.includes(track.levels[index - 1].id)).length
  return <section className="curriculum-path" aria-labelledby="curriculum-heading">
    <div className="curriculum-heading"><div><span className="eyebrow">{copy('TRASEUL TĂU DE ÎNVĂȚARE', 'YOUR LEARNING PATH')} · {language === 'en' ? track.ageEn : track.ageRo}</span><h2 id="curriculum-heading">{copy('Misiuni și niveluri', 'Missions and levels')}</h2><p>{copy('Învață pas cu pas. Rezolvă provocările pentru a câștiga stele și a deschide următoarea misiune.', 'Learn step by step. Solve challenges to earn stars and unlock the next mission.')}</p></div><div className="curriculum-score"><strong>{completed.length}/{track.levels.length}</strong><span>{copy('niveluri', 'levels')}</span></div></div>
    {!profileId && <p className="curriculum-profile-note">{copy('Poți explora primul nivel fără profil. Pentru salvarea stelelor și deblocarea traseului, un părinte trebuie să selecteze profilul copilului din zona Părinți.', 'You can try the first level without a profile. To save stars and unlock the path, a parent must select the child profile in the Parents area.')}</p>}
    <div className="curriculum-levels">{track.levels.map((level, index) => {
      const isDone = completed.includes(level.id)
      const unlocked = index === 0 || completed.includes(track.levels[index - 1].id)
      return <article className={'curriculum-level' + (isDone ? ' is-complete' : '') + (!unlocked ? ' is-locked' : '')} key={level.id}>
        <div className="curriculum-level-icon">{unlocked ? level.icon : '🔒'}</div><div className="curriculum-level-copy"><span>{copy('NIVELUL', 'LEVEL')} {index + 1} · {language === 'en' ? level.subjectEn : level.subjectRo}</span><h3>{language === 'en' ? level.titleEn : level.titleRo}</h3><small>{level.questions.length} {copy('provocări', 'challenges')}</small></div>
        <div className="curriculum-level-action">{isDone ? <span className="curriculum-star" aria-label={copy('Nivel finalizat', 'Level completed')}>⭐</span> : <button type="button" disabled={!unlocked} onClick={() => startLevel(level.id)}>{unlocked ? copy('Începe', 'Start') : copy('Blocat', 'Locked')}</button>}</div>
      </article>
    })}</div>
    <p className="curriculum-unlocked">{copy('Niveluri disponibile:', 'Available levels:')} {unlockedCount} / {track.levels.length}</p>
  </section>
}
