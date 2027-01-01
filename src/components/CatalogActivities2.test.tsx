import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import i18n from '../i18n'
import { progressRepository } from '../data/progressRepository'
import { useAppStore } from '../state/useAppStore'
import { GUIDE_STORAGE_KEY } from '../domain/ageCategories'
import {
  AbacusMathActivity, AnimalSoundsActivity, ClapSyllablesActivity, HedgehogStory,
  KindnessSharedActivity, MayaBeeStory, OddOneOutGame, TellingTimeActivity, WhoMadeSunActivity
} from './CatalogActivities2'

vi.mock('../data/progressRepository', () => ({ progressRepository: { recordCompletion: vi.fn() } }))
const record = vi.mocked(progressRepository.recordCompletion)

function renderActivity(node: React.ReactNode) {
  return render(<I18nextProvider i18n={i18n}>{node}</I18nextProvider>)
}

async function waitFeedbackGone() {
  await waitFor(() => expect(screen.queryByText(/Bravo|crește|Mulțumim/)).not.toBeInTheDocument(), { timeout: 3000 })
}

beforeEach(() => {
  vi.clearAllMocks()
  window.localStorage.clear()
  useAppStore.setState({ activeProfileId: 'child-1', language: 'ro', soundEnabled: false })
  void i18n.changeLanguage('ro')
})

describe('catalog batch 2 activities', () => {
  it('Animal Sounds: listen then tap the right animals records progress', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'gabriel')
    renderActivity(<AnimalSoundsActivity />)
    const animals = ['vacă', 'pisică', 'bufniță', 'câine']
    for (const [index, name] of animals.entries()) {
      fireEvent.click(screen.getByRole('button', { name: /Ascultă sunetul/ }))
      fireEvent.click(screen.getByRole('button', { name }))
      if (index < 3) await waitFeedbackGone()
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'animal-sounds-3-4', 100))
  }, 20000)

  it('Odd One Out: tapping the different item each round records progress', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'gabriel')
    renderActivity(<OddOneOutGame />)
    const odd = ['🚗 3', '🍌 2', '🐟 4', '⚽ 1']
    for (const [index, name] of odd.entries()) {
      fireEvent.click(screen.getByRole('button', { name }))
      if (index < 3) await waitFeedbackGone()
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'odd-one-out-3-4', 100))
  }, 20000)

  it('Clap Syllables: drum taps matching syllables record a score', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'david')
    renderActivity(<ClapSyllablesActivity />)
    const syllables = [2, 2, 3, 3, 2, 3]
    for (const [index, count] of syllables.entries()) {
      for (let i = 0; i < count; i++) fireEvent.click(screen.getByRole('button', { name: 'Apasă toba' }))
      fireEvent.click(screen.getByRole('button', { name: /Am terminat/ }))
      if (index < 5) await waitFeedbackGone()
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'clap-syllables-5-6', 100))
  }, 20000)

  it('Abacus Math: moving beads to the answer records a score', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'david')
    renderActivity(<AbacusMathActivity />)
    const answers = [7, 7, 12, 8, 14, 10]
    for (const [index, answer] of answers.entries()) {
      fireEvent.click(screen.getByRole('button', { name: String(answer) }))
      fireEvent.click(screen.getByRole('button', { name: /Verifică/ }))
      if (index < 5) await waitFeedbackGone()
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'abacus-math-5-6', 100))
  }, 20000)

  it('Telling Time: reading the clock records a score', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'david')
    renderActivity(<TellingTimeActivity />)
    const times = ['8:00', '12:00', '15:00', '20:00', '7:00', '18:00']
    for (const [index, time] of times.entries()) {
      fireEvent.click(screen.getByRole('button', { name: time }))
      if (index < 5) await waitFeedbackGone()
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'telling-time-5-6', 100))
  }, 20000)

  it('Hedgehog story: choices reach the ending and record progress', async () => {
    renderActivity(<HedgehogStory />)
    fireEvent.click(screen.getByRole('button', { name: /Întreabă veverița/ }))
    fireEvent.click(screen.getByRole('button', { name: /Mergi cu veverița/ }))
    fireEvent.click(screen.getByRole('button', { name: /Ia frunza cu grijă/ }))
    expect(screen.getByText(/și-a regăsit frunza/)).toBeInTheDocument()
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'hedgehog-leaf-3-4', 100))
  }, 20000)

  it('Maya story: littered field teaches, clean field finishes and records', async () => {
    renderActivity(<MayaBeeStory />)
    fireEvent.click(screen.getByRole('button', { name: /Câmpul cu gunoaie/ }))
    expect(screen.getByText(/Natura curată ne ajută/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Du-te la câmpul curat/ }))
    fireEvent.click(screen.getByRole('button', { name: /Du polenul la stup/ }))
    expect(screen.getByText(/păstra mereu natura curată/)).toBeInTheDocument()
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'maya-bee-5-6', 100))
  }, 20000)

  it('Who Made the Sun: waking nature records gratitude progress', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'gabriel')
    renderActivity(<WhoMadeSunActivity />)
    for (const name of ['soarele', 'florile', 'copacii', 'păsările']) {
      fireEvent.click(screen.getByRole('button', { name }))
    }
    expect(screen.getByText(/Toată creația s-a trezit/)).toBeInTheDocument()
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'who-made-sun-3-4', 100))
  }, 20000)

  it('Kindness Shared: kind choices finish and record progress', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'david')
    renderActivity(<KindnessSharedActivity />)
    const kind = [/Îi dau un măr/, /Îl ajut să se ridice/, /Îi împrumut un creion/]
    for (const [index, name] of kind.entries()) {
      fireEvent.click(screen.getByRole('button', { name }))
      if (index < 2) await waitFeedbackGone()
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'kindness-shared-5-6', 100))
  }, 20000)
})
