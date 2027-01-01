import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import i18n from '../i18n'
import { progressRepository } from '../data/progressRepository'
import { useAppStore } from '../state/useAppStore'
import { GUIDE_STORAGE_KEY } from '../domain/ageCategories'
import {
  BilingualCrosswordGame, BlueprintMathActivity, CaesarCipherGame,
  ChoicesResponsibilityActivity, CircuitSandboxActivity, EcoStationActivity,
  GrammarArenaActivity, LogicBlocksActivity, MisinformationDetectivesStory,
  PercentQuestActivity, PlanetPosterActivity, WorldCapitalsActivity
} from './CatalogActivities5'

vi.mock('../data/progressRepository', () => ({ progressRepository: { recordCompletion: vi.fn() } }))
const record = vi.mocked(progressRepository.recordCompletion)

function renderActivity(node: React.ReactNode) {
  return render(<I18nextProvider i18n={i18n}>{node}</I18nextProvider>)
}

async function waitFeedbackGone() {
  await waitFor(() => expect(screen.queryByText(/Bravo/)).not.toBeInTheDocument(), { timeout: 3000 })
}

async function answerAll(answers: string[]) {
  for (const [index, answer] of answers.entries()) {
    fireEvent.click(screen.getByRole('button', { name: answer }))
    if (index < answers.length - 1) await waitFeedbackGone()
  }
}

beforeEach(() => {
  vi.clearAllMocks()
  window.localStorage.clear()
  window.localStorage.setItem(GUIDE_STORAGE_KEY, 'liana')
  useAppStore.setState({ activeProfileId: 'child-1', language: 'ro', soundEnabled: false })
  void i18n.changeLanguage('ro')
})

describe('catalog 11–12 track activities', () => {
  it('Percent Quest: solving all problems records progress', async () => {
    renderActivity(<PercentQuestActivity />)
    await answerAll(['90 lei', '8', '25 lei', '30', '60 lei', '150'])
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'percent-quest-11-12', 100), { timeout: 3000 })
  }, 30000)

  it('Blueprint Math: area and perimeter rounds record progress', async () => {
    renderActivity(<BlueprintMathActivity />)
    await answerAll(['12 m²', '14 m', '25 m²', '16 m', '28 m²', '22 m'])
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'blueprint-math-11-12', 100), { timeout: 3000 })
  }, 30000)

  it('Grammar Arena: parts of speech and tenses record progress', async () => {
    renderActivity(<GrammarArenaActivity />)
    await answerAll(['Verb', 'Adjectiv', 'played', 'Pronume', 'is raining', 'Substantiv'])
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'grammar-arena-11-12', 100), { timeout: 3000 })
  }, 30000)

  it('Circuit Sandbox: closing the circuit with copper lights the bulb and records progress', async () => {
    renderActivity(<CircuitSandboxActivity />)
    fireEvent.click(screen.getByRole('button', { name: /Baterie/ }))
    fireEvent.click(screen.getByRole('button', { name: /Fire/ }))
    fireEvent.click(screen.getByRole('button', { name: /Întrerupător pornit/ }))
    fireEvent.click(screen.getByRole('button', { name: /Bețișor de lemn/ }))
    expect(screen.getByText(/izolator/)).toBeInTheDocument()
    expect(record).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: /Fir de cupru/ }))
    expect(screen.getByText(/Becul s-a aprins/)).toBeInTheDocument()
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'circuit-sandbox-11-12', 100))
  })

  it('World Capitals: hints and correct capitals record progress', async () => {
    renderActivity(<WorldCapitalsActivity />)
    fireEvent.click(screen.getByRole('button', { name: /Dă-mi un indiciu/ }))
    expect(screen.getByText(/Europa/)).toBeInTheDocument()
    await answerAll(['București', 'Paris', 'Tokyo', 'Cairo', 'Brasília', 'Canberra'])
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'world-capitals-11-12', 100), { timeout: 3000 })
  }, 30000)

  it('Logic Blocks: program with REPEAT guides the robot to the star', async () => {
    renderActivity(<LogicBlocksActivity />)
    const add = (name: RegExp) => fireEvent.click(screen.getByRole('button', { name }))
    add(/ÎNAINTE/); add(/ÎNAINTE/); add(/REPETĂ/)
    add(/DREAPTA/)
    add(/ÎNAINTE/); add(/ÎNAINTE/); add(/REPETĂ/)
    fireEvent.click(screen.getByRole('button', { name: /RULEAZĂ/ }))
    expect(screen.getByText(/Robotul a ajuns la stea/)).toBeInTheDocument()
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'logic-blocks-11-12', 100))
  })

  it('Eco Station 2040: five green decisions record progress', async () => {
    renderActivity(<EcoStationActivity />)
    const choices = [/Panouri solare/, /Filtrez și refolosesc apa/, /Sortez și reciclez/, /Adun apa de ploaie/, /Copaci și legume/]
    for (const [index, choice] of choices.entries()) {
      fireEvent.click(screen.getByRole('button', { name: choice }))
      if (index < choices.length - 1) {
        await waitFor(() => expect(screen.getByText(new RegExp(`Decizia ${index + 2}/5`))).toBeInTheDocument(), { timeout: 3000 })
      }
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'eco-station-2040-11-12', expect.any(Number)), { timeout: 3000 })
  }, 30000)

  it('Bilingual Crossword: filling all words records progress', async () => {
    renderActivity(<BilingualCrosswordGame />)
    await answerAll(['DOG', 'SUN', 'BOOK', 'APPLE'])
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'bilingual-crossword-11-12', 100), { timeout: 3000 })
  }, 30000)

  it('Caesar Cipher: decoding all words records progress', async () => {
    renderActivity(<CaesarCipherGame />)
    const answers = ['STEA', 'LUNA', 'CARTE', 'PRIETEN']
    for (const [index, answer] of answers.entries()) {
      fireEvent.click(screen.getByRole('button', { name: answer }))
      if (index < answers.length - 1) {
        await waitFor(() => expect(screen.queryByText(/Decodificat/)).not.toBeInTheDocument(), { timeout: 3000 })
      }
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'caesar-cipher-11-12', 100), { timeout: 3000 })
  }, 30000)

  it('Misinformation Detectives: safe choices record progress', async () => {
    renderActivity(<MisinformationDetectivesStory />)
    const choices = [/Nu apăs/, /Verific pe site-ul școlii/, /Poza poate fi trucată/]
    for (const [index, choice] of choices.entries()) {
      fireEvent.click(screen.getByRole('button', { name: choice }))
      if (index < choices.length - 1) {
        await waitFor(() => expect(screen.getByText(new RegExp(`Scenariul ${index + 2}/3`))).toBeInTheDocument(), { timeout: 3000 })
      }
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'misinformation-detectives-11-12', 100), { timeout: 3000 })
  }, 30000)

  it('Planet Poster: theme plus emblem records progress', async () => {
    renderActivity(<PlanetPosterActivity />)
    fireEvent.click(screen.getByRole('button', { name: /Protejează apa/ }))
    fireEvent.click(screen.getByRole('button', { name: 'emblemă 🌍' }))
    expect(screen.getByText(/Posterul tău bilingv/)).toBeInTheDocument()
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'planet-poster-11-12', 100))
  })

  it('Choices and Responsibility: kind choices record progress', async () => {
    renderActivity(<ChoicesResponsibilityActivity />)
    const choices = [/Îl duc la un adult/, /Îl invit să joace/, /Spun adevărul/]
    for (const [index, choice] of choices.entries()) {
      fireEvent.click(screen.getByRole('button', { name: choice }))
      if (index < choices.length - 1) {
        await waitFor(() => expect(screen.getByText(new RegExp(`Scenariul ${index + 2}/3`))).toBeInTheDocument(), { timeout: 3000 })
      }
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'choices-responsibility-11-12', 100), { timeout: 3000 })
  }, 30000)
})
