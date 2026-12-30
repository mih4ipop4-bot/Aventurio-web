import { describe, expect, it, beforeEach } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import i18n from '../i18n'
import { curriculumTracks } from '../domain/curriculum'
import { CurriculumPath } from './CurriculumPath'
import { useAppStore } from '../state/useAppStore'

function completeEarlyNumeric() {
  fireEvent.change(screen.getByRole('spinbutton'), { target: { value: '3' } })
  fireEvent.click(screen.getByRole('button', { name: /Verifică răspunsul/ }))
}

function completeEarlyWord() {
  fireEvent.click(screen.getByRole('button', { name: 'M' }))
  fireEvent.click(screen.getByRole('button', { name: 'I' }))
  fireEvent.click(screen.getByRole('button', { name: 'A' }))
  fireEvent.click(screen.getByRole('button', { name: 'U' }))
  fireEvent.click(screen.getByRole('button', { name: /Verifică/ }))
}

function completeEarlyMatching() {
  fireEvent.click(screen.getByRole('button', { name: 'Pisică' }))
  fireEvent.click(screen.getByRole('button', { name: 'Căsuță' }))
  fireEvent.click(screen.getByRole('button', { name: 'Pește' }))
  fireEvent.click(screen.getByRole('button', { name: 'Apă' }))
  fireEvent.click(screen.getByRole('button', { name: 'Pasăre' }))
  fireEvent.click(screen.getByRole('button', { name: 'Cuib' }))
}

beforeEach(async () => {
  useAppStore.setState({ activeProfileId: null, language: 'ro', soundEnabled: true, voiceEnabled: true })
  await i18n.changeLanguage('ro')
})

describe('AVENTURIO progressive curriculum', () => {
  it('provides four age tracks with eight multi-question levels each', () => {
    expect(curriculumTracks.map(track => track.id)).toEqual(['early', 'preschool', 'primary', 'older'])
    for (const track of curriculumTracks) {
      expect(track.levels).toHaveLength(8)
      for (const level of track.levels) {
        expect(level.questions.length).toBeGreaterThanOrEqual(3)
        for (const question of level.questions) {
          expect(question.answer).toBeGreaterThanOrEqual(0)
          expect(question.answer).toBeLessThan(question.optionsRo.length)
          if (question.kind !== 'word') expect(question.optionsRo).toHaveLength(question.optionsEn.length)
        }
      }
    }
  })

  it('provides 32 age-specific levels and more than 100 bilingual challenges', () => {
    expect(curriculumTracks.reduce((total, track) => total + track.levels.length, 0)).toBe(32)
    expect(curriculumTracks.reduce((total, track) => total + track.levels.reduce((sum, level) => sum + level.questions.length, 0), 0)).toBe(201)
    for (const track of curriculumTracks) for (const level of track.levels) expect(level.questions.every(question => question.kind === 'word' || question.optionsRo.length === question.optionsEn.length)).toBe(true)
  })

  it('includes true/false and ordered-step challenges in every age track', () => {
    for (const track of curriculumTracks) {
      expect(track.levels[0].questions.some(question => question.kind === 'true-false')).toBe(true)
      const sequence = track.levels[0].questions.find(question => question.kind === 'sequence')
      expect(sequence?.sequenceAnswer).toHaveLength(3)
      expect([...sequence!.sequenceAnswer!].sort()).toEqual([0, 1, 2])
    }
  })


  it('provides a complete ordered-process challenge in every one of the 32 levels', () => {
    for (const track of curriculumTracks) {
      for (const level of track.levels) {
        const challenge = level.questions.find(question => question.kind === 'sequence')
        expect(challenge?.sequenceAnswer?.length).toBeGreaterThanOrEqual(3)
        expect(challenge).toBeDefined()
        expect(challenge!.sequenceAnswer).toHaveLength(challenge!.optionsRo.length)
        expect([...challenge!.sequenceAnswer!].sort()).toEqual(challenge!.optionsRo.map((_,index)=>index))
      }
    }
  })

  it('includes matching-pair challenges in every age track', () => {
    for (const track of curriculumTracks) {
      const matching = track.levels[0].questions.find(question => question.kind === 'matching')
      expect(matching?.matchingPairsRo).toHaveLength(3)
      expect(matching?.matchingPairsEn).toHaveLength(3)
      expect([...matching!.matchingOrder!].sort()).toEqual([0, 1, 2])
    }
  })



  it('provides a bilingual interactive matching activity in every one of the 32 levels', () => {
    for (const track of curriculumTracks) {
      for (const level of track.levels) {
        const challenge = level.questions.find(question => question.kind === 'matching')
        expect(challenge?.matchingPairsRo).toHaveLength(3)
        expect(challenge?.matchingPairsEn).toHaveLength(3)
        expect(challenge?.matchingPairsRo?.every(pair => pair.every(value => value.trim().length > 0))).toBe(true)
        expect(challenge?.matchingPairsEn?.every(pair => pair.every(value => value.trim().length > 0))).toBe(true)
        expect([...challenge!.matchingOrder!].sort()).toEqual([0,1,2])
      }
    }
  })


  it('provides a bilingual three-pair matching challenge in every one of the 32 levels', () => {
    for (const track of curriculumTracks) {
      for (const level of track.levels) {
        const challenge = level.questions.find(question => question.kind === 'matching')
        expect(challenge?.matchingPairsRo).toHaveLength(3)
        expect(challenge?.matchingPairsEn).toHaveLength(3)
        expect([...challenge!.matchingOrder!].sort()).toEqual([0, 1, 2])
      }
    }
  })

  it('includes bilingual word-building challenges with complete letter sets in every age track', () => {
    for (const track of curriculumTracks) {
      const challenge = track.levels[0].questions.find(question => question.kind === 'word')
      expect(challenge?.wordLettersRo?.length).toBeGreaterThan(2)
      expect(challenge?.wordLettersEn?.length).toBeGreaterThan(2)
      expect(challenge?.wordLettersRo?.length).toBe(challenge?.wordAnswerRo?.length)
      expect(challenge?.wordLettersEn?.length).toBe(challenge?.wordAnswerEn?.length)
      expect([...challenge!.wordLettersRo!].sort()).toEqual([...challenge!.wordAnswerRo!].sort())
      expect([...challenge!.wordLettersEn!].sort()).toEqual([...challenge!.wordAnswerEn!].sort())
    }
  })

  it('scores a word only after the letters are arranged correctly and allows retry', async () => {
    render(<I18nextProvider i18n={i18n}><CurriculumPath ageGroup="early" /></I18nextProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'Începe' }))
    fireEvent.click(screen.getByRole('button', { name: 'Galben' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Portocaliu' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Frunza' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Fals' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: /Umezim mâinile/ }))
    fireEvent.click(screen.getByRole('button', { name: /Punem săpun/ }))
    fireEvent.click(screen.getByRole('button', { name: /Clătim mâinile/ }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    completeEarlyMatching()
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'U' }))
    fireEvent.click(screen.getByRole('button', { name: 'M' }))
    fireEvent.click(screen.getByRole('button', { name: 'A' }))
    fireEvent.click(screen.getByRole('button', { name: 'I' }))
    fireEvent.click(screen.getByRole('button', { name: /Verifică/ }))
    expect(screen.getByText('Ordinea nu este corectă. Poți rearanja literele și încerca din nou.')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Șterge și încearcă din nou' }))
    completeEarlyWord()
    expect(screen.getByText('Corect! Bravo!')).toBeInTheDocument()
  })


  it('includes numeric-response challenges with age-appropriate answers in every track', () => {
    const expected = [3, 9, 56, 60]
    curriculumTracks.forEach((track,index) => {
      const challenge = track.levels[0].questions.find(question => question.kind === 'numeric')
      expect(challenge?.numericAnswer).toBe(expected[index])
      expect(challenge?.promptRo.length).toBeGreaterThan(10)
      expect(challenge?.promptEn.length).toBeGreaterThan(10)
    })
  })


  it('provides at least one practical numeric problem in every one of the 32 levels', () => {
    for (const track of curriculumTracks) {
      expect(track.levels).toHaveLength(8)
      for (const level of track.levels) {
        const numeric = level.questions.find(question => question.kind === 'numeric')
        expect(numeric?.numericAnswer).toBeGreaterThan(0)
      }
    }
  })

  it('does not score an incorrect numeric answer and allows a corrected retry', async () => {
    render(<I18nextProvider i18n={i18n}><CurriculumPath ageGroup="early" /></I18nextProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'Începe' }))
    fireEvent.click(screen.getByRole('button', { name: 'Galben' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Portocaliu' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Frunza' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Fals' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: /Umezim mâinile/ }))
    fireEvent.click(screen.getByRole('button', { name: /Punem săpun/ }))
    fireEvent.click(screen.getByRole('button', { name: /Clătim mâinile/ }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    completeEarlyMatching()
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    completeEarlyWord()
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.change(screen.getByRole('spinbutton'), { target: { value: '4' } })
    fireEvent.click(screen.getByRole('button', { name: /Verifică răspunsul/ }))
    expect(screen.getByText('Nu este răspunsul corect. Verifică operația și încearcă din nou.')).toBeInTheDocument()
    expect(screen.queryByText('Corect! Bravo!')).not.toBeInTheDocument()
    fireEvent.change(screen.getByRole('spinbutton'), { target: { value: '3' } })
    fireEvent.click(screen.getByRole('button', { name: /Verifică răspunsul/ }))
    expect(screen.getByText('Corect! Bravo!')).toBeInTheDocument()
  })

  it('unlocks the next level only after a passing challenge score', async () => {
    render(<I18nextProvider i18n={i18n}><CurriculumPath ageGroup="early" /></I18nextProvider>)
    expect(screen.getByRole('button', { name: 'Începe' })).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: 'Blocat' })).toHaveLength(7)

    fireEvent.click(screen.getByRole('button', { name: 'Începe' }))
    fireEvent.click(screen.getByRole('button', { name: 'Galben' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Portocaliu' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Frunza' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Fals' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: /Umezim mâinile/ }))
    fireEvent.click(screen.getByRole('button', { name: /Punem săpun/ }))
    fireEvent.click(screen.getByRole('button', { name: /Clătim mâinile/ }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    completeEarlyMatching()
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    completeEarlyWord()
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    completeEarlyNumeric()
    fireEvent.click(screen.getByRole('button', { name: /vezi rezultatul/i }))

    expect(await screen.findByText('Nivel trecut!')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /înapoi la traseu/i }))
    expect(screen.getAllByRole('button', { name: 'Începe' })).toHaveLength(1)
    expect(screen.getAllByRole('button', { name: 'Blocat' })).toHaveLength(6)
    expect(screen.getByText('⭐')).toBeInTheDocument()
  })


  it('scores ordered-step challenges only when all steps are selected in the right order', async () => {
    render(<I18nextProvider i18n={i18n}><CurriculumPath ageGroup="early" /></I18nextProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'Începe' }))
    fireEvent.click(screen.getByRole('button', { name: 'Galben' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Portocaliu' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Frunza' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Fals' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: /Umezim mâinile/ }))
    fireEvent.click(screen.getByRole('button', { name: /Punem săpun/ }))
    fireEvent.click(screen.getByRole('button', { name: /Clătim mâinile/ }))
    expect(screen.getByText('Corect! Bravo!')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    completeEarlyMatching()
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    completeEarlyWord()
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    completeEarlyNumeric()
    fireEvent.click(screen.getByRole('button', { name: /vezi rezultatul/i }))
    expect(await screen.findByText('Nivel trecut!')).toBeInTheDocument()
  })


  it('scores matching pairs only after every pair is matched correctly', async () => {
    render(<I18nextProvider i18n={i18n}><CurriculumPath ageGroup="early" /></I18nextProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'Începe' }))
    fireEvent.click(screen.getByRole('button', { name: 'Galben' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Portocaliu' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Frunza' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Fals' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: /Umezim mâinile/ }))
    fireEvent.click(screen.getByRole('button', { name: /Punem săpun/ }))
    fireEvent.click(screen.getByRole('button', { name: /Clătim mâinile/ }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Pisică' }))
    fireEvent.click(screen.getByRole('button', { name: 'Apă' }))
    expect(screen.getByText('Nu se potrivesc. Mai încearcă!')).toBeInTheDocument()
    expect(screen.getByText('Perechi găsite: 0/3')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Pisică' }))
    fireEvent.click(screen.getByRole('button', { name: 'Căsuță' }))
    fireEvent.click(screen.getByRole('button', { name: 'Pește' }))
    fireEvent.click(screen.getByRole('button', { name: 'Apă' }))
    fireEvent.click(screen.getByRole('button', { name: 'Pasăre' }))
    fireEvent.click(screen.getByRole('button', { name: 'Cuib' }))
    expect(screen.getByText('Corect! Bravo!')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    completeEarlyWord()
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    completeEarlyNumeric()
    fireEvent.click(screen.getByRole('button', { name: /vezi rezultatul/i }))
    expect(await screen.findByText('Nivel trecut!')).toBeInTheDocument()
  })

  it('does not unlock the next level after a failing score', async () => {
    render(<I18nextProvider i18n={i18n}><CurriculumPath ageGroup="early" /></I18nextProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'Începe' }))
    fireEvent.click(screen.getByRole('button', { name: 'Albastru' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Portocaliu' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Căpșuna' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Adevărat' }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    fireEvent.click(screen.getByRole('button', { name: /Punem săpun/ }))
    fireEvent.click(screen.getByRole('button', { name: /Umezim mâinile/ }))
    fireEvent.click(screen.getByRole('button', { name: /Clătim mâinile/ }))
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    completeEarlyMatching()
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    completeEarlyWord()
    fireEvent.click(screen.getByRole('button', { name: /următoarea întrebare/i }))
    completeEarlyNumeric()
    fireEvent.click(screen.getByRole('button', { name: /vezi rezultatul/i }))
    expect(await screen.findByText('Mai exersăm?')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /înapoi la traseu/i }))
    expect(screen.getAllByRole('button', { name: 'Blocat' })).toHaveLength(7)
  })
})
