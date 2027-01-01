import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import i18n from '../i18n'
import { progressRepository } from '../data/progressRepository'
import { useAppStore } from '../state/useAppStore'
import { GUIDE_STORAGE_KEY } from '../domain/ageCategories'
import {
  BridgeOfNumbersActivity, CastleEnigmaActivity, CaveExpeditionStory,
  FractionPizzaActivity, HouseFromShapesActivity, KidsSudokuGame,
  LogicScaleGame, RainbowPaintActivity, SowerParableActivity
} from './CatalogActivities3'

vi.mock('../data/progressRepository', () => ({ progressRepository: { recordCompletion: vi.fn() } }))
const record = vi.mocked(progressRepository.recordCompletion)

function renderActivity(node: React.ReactNode) {
  return render(<I18nextProvider i18n={i18n}>{node}</I18nextProvider>)
}

async function waitFeedbackGone() {
  await waitFor(() => expect(screen.queryByText(/Bravo|deschide/)).not.toBeInTheDocument(), { timeout: 3000 })
}

beforeEach(() => {
  vi.clearAllMocks()
  window.localStorage.clear()
  useAppStore.setState({ activeProfileId: 'child-1', language: 'ro', soundEnabled: false })
  void i18n.changeLanguage('ro')
})

describe('catalog batch 3 activities', () => {
  it('Bridge of Numbers: repairing planks forwards and backwards records progress', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'david')
    renderActivity(<BridgeOfNumbersActivity />)
    for (const [index, answer] of ['9', '13', '18', '12'].entries()) {
      fireEvent.click(screen.getByRole('button', { name: answer }))
      if (index < 3) await waitFeedbackGone()
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'bridge-of-numbers-5-6', 100))
  }, 20000)

  it('Rainbow Paint: painting all five bands records progress', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'gabriel')
    renderActivity(<RainbowPaintActivity />)
    for (let band = 1; band <= 5; band++) {
      fireEvent.click(screen.getByRole('button', { name: new RegExp(`Pictează banda ${band}`) }))
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'finger-paint-rainbow-3-4', 100))
    expect(screen.getByRole('button', { name: /Salvează curcubeul/ })).toBeInTheDocument()
  })

  it('House from Shapes: placing pieces in order records progress', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'david')
    renderActivity(<HouseFromShapesActivity />)
    for (const name of [/pătratul/, /triunghiul/, /dreptunghiul pentru ușă/, /dreptunghiul pentru fereastră/, /cercul/]) {
      fireEvent.click(screen.getByRole('button', { name }))
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'house-from-shapes-5-6', 100))
  })

  it('Fraction Pizza: shading the right slices records progress', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'liana')
    renderActivity(<FractionPizzaActivity />)
    const rounds = [1, 1, 3, 2, 3, 6]
    for (const [index, shade] of rounds.entries()) {
      for (let slice = 1; slice <= shade; slice++) {
        fireEvent.click(screen.getByRole('button', { name: new RegExp(`^Felia ${slice}`) }))
      }
      fireEvent.click(screen.getByRole('button', { name: /Verifică/ }))
      if (index < rounds.length - 1) await waitFeedbackGone()
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'fraction-pizza-7-10', 100), { timeout: 3000 })
  }, 30000)

  it('Kids Sudoku: completing the 6x6 grid records progress', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'liana')
    renderActivity(<KidsSudokuGame />)
    // blanks -> solution symbol (1-based digit)
    const fills: Array<[number, string]> = [
      [1, '1'], [8, '5'], [15, '1'], [22, '2'], [29, '4'], [36, '2'],
      [6, '6'], [17, '6'], [28, '6'], [11, '2'], [26, '1'], [33, '5']
    ]
    for (const [cell, digit] of fills) {
      fireEvent.click(screen.getByRole('gridcell', { name: new RegExp(`^Căsuța ${cell}( |$| ·)`) }))
      fireEvent.click(screen.getByRole('button', { name: digit }))
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'kids-sudoku-7-10', 100))
  })

  it('Logic Scale: deducing equivalences records progress', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'liana')
    renderActivity(<LogicScaleGame />)
    const answers = ['6 nuci', '6 afine', '8 pere', '3 căpșune', '12 nuci']
    for (const [index, answer] of answers.entries()) {
      fireEvent.click(screen.getByRole('button', { name: answer }))
      if (index < answers.length - 1) await waitFeedbackGone()
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'logic-scale-7-10', 100))
  }, 20000)

  it('Sower Parable: walking the story to the good habit records progress', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'liana')
    renderActivity(<SowerParableActivity />)
    fireEvent.click(screen.getByRole('button', { name: /Ce ajută sămânța/ }))
    fireEvent.click(screen.getByRole('button', { name: /Ud planta/ }))
    fireEvent.click(screen.getByRole('button', { name: /Ce obicei bun/ }))
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'sower-parable-7-10', 100))
  })

  it('Cave Expedition: preparing and following the compass records progress', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'liana')
    renderActivity(<CaveExpeditionStory />)
    fireEvent.click(screen.getByRole('button', { name: /Lanternă, busolă/ }))
    fireEvent.click(screen.getByRole('button', { name: /Privește stalactitele/ }))
    fireEvent.click(screen.getByRole('button', { name: /Urmează busola/ }))
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'cave-expedition-7-10', 100))
  })

  it('Castle Enigma: solving the five rooms records progress', async () => {
    window.localStorage.setItem(GUIDE_STORAGE_KEY, 'liana')
    renderActivity(<CastleEnigmaActivity />)
    const answers = ['56', 'mic', 'Oltenia', '32', 'star']
    for (const [index, answer] of answers.entries()) {
      fireEvent.click(screen.getByRole('button', { name: answer }))
      if (index < answers.length - 1) await waitFeedbackGone()
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'castle-enigma-7-10', 100))
  }, 20000)
})
