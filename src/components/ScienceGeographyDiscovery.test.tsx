import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import i18n from '../i18n'
import { useAppStore } from '../state/useAppStore'
import { progressRepository } from '../data/progressRepository'
import { ScienceGeographyDiscovery, scienceGeographyTracks } from './ScienceGeographyDiscovery'

vi.mock('../data/progressRepository', () => ({ progressRepository: { recordCompletion: vi.fn() } }))

beforeEach(async () => {
  useAppStore.setState({ activeProfileId: null, language: 'ro', soundEnabled: false, voiceEnabled: false })
  await i18n.changeLanguage('ro')
})

describe('age-adaptive science and geography discovery', () => {
  it('provides three bilingual challenges in both subjects for every age band', () => {
    expect(Object.keys(scienceGeographyTracks)).toEqual(['early', 'preschool', 'primary', 'older'])
    for (const track of Object.values(scienceGeographyTracks)) {
      expect(track.science).toHaveLength(3)
      expect(track.geography).toHaveLength(3)
      for (const question of [...track.science, ...track.geography]) {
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

  it('switches from science to geography and resets the activity', () => {
    render(<I18nextProvider i18n={i18n}><ScienceGeographyDiscovery ageGroup="primary" /></I18nextProvider>)
    expect(screen.getByText(/Cum se numește trecerea apei lichide/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Geografie' }))
    expect(screen.getByText(/Ce punct cardinal indică direcția/)).toBeInTheDocument()
    expect(screen.getByText(/Exercițiul 1 \/ 3/)).toBeInTheDocument()
  })

  it('provides feedback, explanations, score and replay', () => {
    render(<I18nextProvider i18n={i18n}><ScienceGeographyDiscovery ageGroup="early" /></I18nextProvider>)
    const card = screen.getByRole('region', { name: /Exploratori de știință și geografie/ })
    fireEvent.click(within(card).getByRole('button', { name: 'Rădăcina' }))
    expect(within(card).getByText('Corect!')).toBeInTheDocument()
    expect(within(card).getByText(/Rădăcinile ajută planta/)).toBeInTheDocument()
    fireEvent.click(within(card).getByRole('button', { name: /Următorul exercițiu/ }))
    fireEvent.click(within(card).getByRole('button', { name: 'Câinele' }))
    fireEvent.click(within(card).getByRole('button', { name: /Următorul exercițiu/ }))
    fireEvent.click(within(card).getByRole('button', { name: 'Un curcubeu' }))
    expect(within(card).getByText(/Ai terminat: 3 din 3/)).toBeInTheDocument()
    expect(within(card).getByRole('button', { name: /Reia exercițiile/ })).toBeInTheDocument()
  })

  it('saves the completed subject score to the active child profile', () => {
    useAppStore.setState({ activeProfileId: 'child-1' })
    render(<I18nextProvider i18n={i18n}><ScienceGeographyDiscovery ageGroup="early" /></I18nextProvider>)
    const card = screen.getByRole('region', { name: /Exploratori de știință și geografie/ })
    fireEvent.click(within(card).getByRole('button', { name: 'Rădăcina' }))
    fireEvent.click(within(card).getByRole('button', { name: /Următorul exercițiu/ }))
    fireEvent.click(within(card).getByRole('button', { name: 'Câinele' }))
    fireEvent.click(within(card).getByRole('button', { name: /Următorul exercițiu/ }))
    fireEvent.click(within(card).getByRole('button', { name: 'Un curcubeu' }))
    expect(progressRepository.recordCompletion).toHaveBeenCalledWith('child-1', 'discovery-early-science', 100)
  })

  it('localizes the discovery activity in English', async () => {
    await i18n.changeLanguage('en')
    render(<I18nextProvider i18n={i18n}><ScienceGeographyDiscovery ageGroup="older" /></I18nextProvider>)
    expect(screen.getByText(/Why can high biodiversity make an ecosystem more resilient/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Geography' })).toBeInTheDocument()
  })
})
