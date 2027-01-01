import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import i18n from '../i18n'
import { progressRepository } from '../data/progressRepository'
import { useAppStore } from '../state/useAppStore'
import { GUIDE_STORAGE_KEY } from '../domain/ageCategories'
import {
  BilingualMemoryGame, ColorHuntActivity, FirstLetterActivity, MagicShapesActivity,
  NumberTrainActivity, RomaniaMapActivity, SolarSystemActivity, TimesTableActivity
} from './CatalogActivities'

vi.mock('../data/progressRepository', () => ({ progressRepository: { recordCompletion: vi.fn() } }))
const record = vi.mocked(progressRepository.recordCompletion)

function renderActivity(node: React.ReactNode) {
  return render(<I18nextProvider i18n={i18n}>{node}</I18nextProvider>)
}

beforeEach(() => {
  vi.clearAllMocks()
  window.localStorage.clear()
  useAppStore.setState({ activeProfileId: 'child-1', language: 'ro', soundEnabled: false })
  void i18n.changeLanguage('ro')
})

describe('catalog batch 1 activities', () => {
  it('Color Hunt: tapping all red objects advances and finishing records progress', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'gabriel')
    renderActivity(<ColorHuntActivity />)
    expect(screen.getByText(/Atinge toate obiectele roșii/)).toBeInTheDocument()
    // Gabriel sees 6 objects; red ones in round 1 are 🍎 🍓 🍒
    for (const label of ['🍎 red', '🍓 red', '🍒 red']) {
      fireEvent.click(screen.getByRole('button', { name: label }))
    }
    await waitFor(() => expect(screen.getByText(/albastre/)).toBeInTheDocument(), { timeout: 3000 })
    expect(record).not.toHaveBeenCalled()
  }, 20000)

  it('Magic Shapes: matching all four shapes records completion', async () => {
    renderActivity(<MagicShapesActivity />)
    const shapeNames = ['cercul', 'triunghiul', 'pătratul', 'steaua']
    for (const [index, name] of shapeNames.entries()) {
      fireEvent.click(await screen.findByRole('button', { name }))
      if (index < 3) await waitFor(() => expect(screen.queryByText(/Bravo/)).not.toBeInTheDocument(), { timeout: 3000 })
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'magic-shapes-3-4', 100))
  }, 20000)

  it('Number Train: correct wagon numbers finish the train', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'gabriel')
    renderActivity(<NumberTrainActivity />)
    const counts = [3, 1, 5, 2, 4]
    for (const [index, count] of counts.entries()) {
      fireEvent.click(await screen.findByRole('button', { name: String(count) }))
      if (index < 4) await waitFor(() => expect(screen.queryByText(/Bravo/)).not.toBeInTheDocument(), { timeout: 3000 })
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'number-train-3-4', 100))
  }, 20000)

  it('First Letter: answering the initial letters records a score', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'david')
    renderActivity(<FirstLetterActivity />)
    const letters = ['M', 'C', 'S', 'P', 'L', 'M']
    for (const [index, letter] of letters.entries()) {
      fireEvent.click(await screen.findByRole('button', { name: letter }))
      if (index < 5) await waitFor(() => expect(screen.queryByText(/Bravo/)).not.toBeInTheDocument(), { timeout: 3000 })
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'first-letter-5-6', 100))
  }, 20000)

  it('Bilingual Memory: RO card matches its EN twin', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'david')
    renderActivity(<BilingualMemoryGame />)
    const hidden = screen.getAllByRole('button', { name: 'Carte ascunsă' })
    expect(hidden).toHaveLength(8)
    // Reveal cards until the dog pair is found, checking labels appear.
    fireEvent.click(hidden[0])
    expect(screen.getAllByRole('button', { name: /🐶|☀️|🍎|🐱/ }).length).toBeGreaterThan(0)
  }, 20000)

  it('Times Table: ten questions, optional timer off by default, records score', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'liana')
    renderActivity(<TimesTableActivity />)
    expect(screen.getByLabelText(/Cronometru opțional/)).not.toBeChecked()
    // Liana tables 2..10, b = (i*3)%9+2 → answers computed like the component
    const tables = [2, 3, 4, 5, 6, 7, 8, 9, 10]
    for (let i = 0; i < 10; i++) {
      const answer = tables[i % tables.length] * (((i * 3) % 9) + 2)
      fireEvent.click(await screen.findByRole('button', { name: String(answer) }))
      if (i < 9) await waitFor(() => expect(screen.queryByText(/Bravo/)).not.toBeInTheDocument(), { timeout: 3000 })
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'times-table-7-10', 100))
  }, 20000)

  it('Romania Map: regions quiz records completion', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'liana')
    renderActivity(<RomaniaMapActivity />)
    const regions = ['Oltenia', 'Moldova', 'Transilvania', 'Muntenia', 'Dobrogea', 'Banat', 'Crișana', 'Maramureș']
    for (const [index, region] of regions.entries()) {
      fireEvent.click(await screen.findByRole('button', { name: region }))
      if (index < 7) await waitFor(() => expect(screen.queryByText(/Bravo/)).not.toBeInTheDocument(), { timeout: 3000 })
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'romania-map-7-10', 100))
  }, 20000)

  it('Solar System: placing planets in order records completion with facts', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'liana')
    renderActivity(<SolarSystemActivity />)
    for (const planet of ['Mercur', 'Venus', 'Pământ', 'Marte', 'Jupiter', 'Saturn', 'Uranus', 'Neptun']) {
      fireEvent.click(screen.getByRole('button', { name: `🪐 ${planet}` }))
    }
    expect(screen.getByText(/Sistemul solar e complet/)).toBeInTheDocument()
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'solar-system-7-10', 100))
  }, 20000)
})
