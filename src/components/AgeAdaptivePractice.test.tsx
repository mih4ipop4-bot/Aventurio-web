import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import i18n from '../i18n'
import { useAppStore } from '../state/useAppStore'
import { AgeAdaptivePractice, adaptivePracticeTracks } from './AgeAdaptivePractice'

vi.mock('../data/progressRepository', () => ({ progressRepository: { recordCompletion: vi.fn() } }))

beforeEach(async () => {
  useAppStore.setState({ activeProfileId: null, language: 'ro', soundEnabled: false, voiceEnabled: false })
  await i18n.changeLanguage('ro')
})

describe('age-adaptive reading and mathematics practice', () => {
  it('provides three bilingual reading and math challenges for every age band', () => {
    expect(Object.keys(adaptivePracticeTracks)).toEqual(['early', 'preschool', 'primary', 'older'])
    for (const track of Object.values(adaptivePracticeTracks)) {
      expect(track.reading).toHaveLength(3)
      expect(track.math).toHaveLength(3)
      for (const question of [...track.reading, ...track.math]) {
        expect(question.optionsRo).toHaveLength(3)
        expect(question.optionsEn).toHaveLength(3)
        expect(question.answer).toBeGreaterThanOrEqual(0)
        expect(question.answer).toBeLessThan(3)
        expect(question.promptRo.length).toBeGreaterThan(0)
        expect(question.promptEn.length).toBeGreaterThan(0)
        expect(question.explanationRo.length).toBeGreaterThan(0)
        expect(question.explanationEn.length).toBeGreaterThan(0)
      }
    }
  })

  it('shows reading comprehension for the selected age group and switches to mathematics', () => {
    render(<I18nextProvider i18n={i18n}><AgeAdaptivePractice ageGroup="primary" /></I18nextProvider>)
    expect(screen.getByText(/În fiecare sâmbătă, Daria merge la bibliotecă/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Matematică' }))
    expect(screen.getByText(/O carte are 96 de pagini/)).toBeInTheDocument()
    expect(screen.queryByText(/Daria merge la bibliotecă/)).not.toBeInTheDocument()
  })

  it('provides immediate feedback, explanations and a complete three-question run', () => {
    render(<I18nextProvider i18n={i18n}><AgeAdaptivePractice ageGroup="early" /></I18nextProvider>)
    const card = screen.getByRole('region', { name: /Citim, gândim și calculăm/ })
    fireEvent.click(within(card).getByRole('button', { name: 'O pisică' }))
    expect(within(card).getByText('Corect!')).toBeInTheDocument()
    expect(within(card).getByText(/Pisica este animalul/)).toBeInTheDocument()
    fireEvent.click(within(card).getByRole('button', { name: /Următorul exercițiu/ }))
    fireEvent.click(within(card).getByRole('button', { name: 'Ziua' }))
    fireEvent.click(within(card).getByRole('button', { name: /Următorul exercițiu/ }))
    fireEvent.click(within(card).getByRole('button', { name: 'Roșu' }))
    expect(within(card).getByText(/Ai terminat: 3 din 3/)).toBeInTheDocument()
    expect(within(card).getByRole('button', { name: /Reia exercițiile/ })).toBeInTheDocument()
  })

  it('localizes exercises in English', async () => {
    await i18n.changeLanguage('en')
    render(<I18nextProvider i18n={i18n}><AgeAdaptivePractice ageGroup="older" /></I18nextProvider>)
    expect(screen.getByText(/An article claims that a town reduced energy use/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Mathematics' })).toBeInTheDocument()
  })
})
