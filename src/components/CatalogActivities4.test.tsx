import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import i18n from '../i18n'
import { progressRepository } from '../data/progressRepository'
import { useAppStore } from '../state/useAppStore'
import { GUIDE_STORAGE_KEY } from '../domain/ageCategories'
import {
  CarpathianReadingActivity, SpaceshipDesignActivity,
  StatesOfMatterActivity, WordDetectiveGridActivity
} from './CatalogActivities4'

vi.mock('../data/progressRepository', () => ({ progressRepository: { recordCompletion: vi.fn() } }))
const record = vi.mocked(progressRepository.recordCompletion)

function renderActivity(node: React.ReactNode) {
  return render(<I18nextProvider i18n={i18n}>{node}</I18nextProvider>)
}

async function waitFeedbackGone() {
  await waitFor(() => expect(screen.queryByText(/Bravo/)).not.toBeInTheDocument(), { timeout: 3000 })
}

beforeEach(() => {
  vi.clearAllMocks()
  window.localStorage.clear()
  window.localStorage.setItem(GUIDE_STORAGE_KEY, 'liana')
  useAppStore.setState({ activeProfileId: 'child-1', language: 'ro', soundEnabled: false })
  void i18n.changeLanguage('ro')
})

describe('catalog batch 4 activities', () => {
  it('Word Detective grid: finding all words in 3 themes records progress', async () => {
    renderActivity(<WordDetectiveGridActivity />)
    // placements: word i on row 2i, starts [1,3,0,2] clamped to fit
    const themes: Array<Array<[string, number, number]>> = [
      [['URS', 0, 1], ['LUP', 2, 3], ['BRAD', 4, 0], ['PIN', 6, 2]],
      [['LUNA', 0, 1], ['MARTE', 2, 3], ['SOARE', 4, 0], ['COMETA', 6, 2]],
      [['MEDIC', 0, 1], ['PILOT', 2, 3], ['BRUTAR', 4, 0], ['FERMIER', 6, 1]]
    ]
    for (const [themeIndex, words] of themes.entries()) {
      for (const [word, row, start] of words) {
        for (let k = 0; k < word.length; k++) {
          fireEvent.click(screen.getByRole('gridcell', {
            name: `Litera ${word[k]}, rândul ${row + 1}, coloana ${start + k + 1}`
          }))
        }
      }
      if (themeIndex < themes.length - 1) await waitFeedbackGone()
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'word-detective-grid-7-10', 100), { timeout: 3000 })
  }, 30000)

  it('Carpathian Reading: answering all questions records progress', async () => {
    renderActivity(<CarpathianReadingActivity />)
    const answers = [
      'Adevărat', 'Doarme mult în bârlog', 'Doi ani',
      'Fals', 'După smocurile de pe urechi', 'Singuratic',
      'Adevărat', 'Iarbă și flori de munte', 'Pe stânci înalte'
    ]
    for (const [index, answer] of answers.entries()) {
      fireEvent.click(screen.getByRole('button', { name: answer }))
      if (index < answers.length - 1) await waitFeedbackGone()
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'reading-carpathians-7-10', 100), { timeout: 3000 })
  }, 30000)

  it('States of Matter: ice, vapor, liquid, ice records progress', async () => {
    renderActivity(<StatesOfMatterActivity />)
    const cool = () => fireEvent.click(screen.getByRole('button', { name: /Răcește/ }))
    const heat = () => fireEvent.click(screen.getByRole('button', { name: /Încălzește/ }))
    cool() // 20 -> 0°C ice
    await waitFeedbackGone()
    heat(); heat(); heat(); heat(); heat() // 0 -> 100°C vapor
    await waitFeedbackGone()
    cool() // 100 -> 80°C liquid
    await waitFeedbackGone()
    cool(); cool(); cool(); cool() // 80 -> 0°C ice
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'states-of-matter-7-10', 100), { timeout: 3000 })
  }, 30000)

  it('Spaceship Design: choosing every part records progress and offers save', async () => {
    renderActivity(<SpaceshipDesignActivity />)
    expect(screen.getByText('wing')).toBeInTheDocument()
    expect(screen.getByText('cockpit')).toBeInTheDocument()
    expect(screen.getByText('booster')).toBeInTheDocument()
    const steps: Array<[RegExp, RegExp]> = [
      [/corpul roșu/, /aripa/],
      [/aripa albastru/, /cabina/],
      [/cabina verde/, /motorul/],
      [/motorul portocaliu/, /emblema/]
    ]
    for (const [choice, next] of steps) {
      fireEvent.click(screen.getByRole('button', { name: choice }))
      await waitFor(() => expect(screen.getByText(next)).toBeInTheDocument(), { timeout: 3000 })
    }
    fireEvent.click(screen.getByRole('button', { name: /emblemă stea/ }))
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'spaceship-design-7-10', 100))
    await waitFor(() => expect(screen.getByRole('button', { name: /Salvează nava spațială/ })).toBeInTheDocument(), { timeout: 3000 })
  }, 30000)
})
