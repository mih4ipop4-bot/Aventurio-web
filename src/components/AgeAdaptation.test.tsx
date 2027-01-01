import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import i18n from '../i18n'
import { useAppStore } from '../state/useAppStore'
import { GUIDE_STORAGE_KEY } from '../domain/ageCategories'
import { PercentQuestActivity } from './CatalogActivities5'
import { ClassRulesActivity } from './CivicActivities'

beforeEach(() => {
  localStorage.clear()
  useAppStore.setState({ activeProfileId: null, language: 'ro', soundEnabled: true })
  void i18n.changeLanguage('ro')
})

describe('age-adapted activities', () => {
  it('Gabriel (3–4) gets 3 memory pairs and the category badge', async () => {
    localStorage.setItem(GUIDE_STORAGE_KEY, 'gabriel')
    const { container } = render(<MemoryRouter initialEntries={['/jocuri/memory']}><App /></MemoryRouter>)
    expect(await screen.findByText(/adaptate pentru Gabriel • 3–4 ani/i)).toBeInTheDocument()
    expect(container.querySelectorAll('.memory-card')).toHaveLength(6)
  })

  it('Liana (8+) gets 6 memory pairs', async () => {
    localStorage.setItem(GUIDE_STORAGE_KEY, 'liana')
    const { container } = render(<MemoryRouter initialEntries={['/jocuri/memory']}><App /></MemoryRouter>)
    expect(await screen.findByText(/adaptate pentru Liana • 8\+ ani/i)).toBeInTheDocument()
    expect(container.querySelectorAll('.memory-card')).toHaveLength(12)
  })

  it('learning hub defaults to the guide age group', async () => {
    localStorage.setItem(GUIDE_STORAGE_KEY, 'gabriel')
    render(<MemoryRouter initialEntries={['/invatare']}><App /></MemoryRouter>)
    const select = await screen.findByLabelText(/grupa de vârstă/i) as HTMLSelectElement
    expect(select.value).toBe('early')
  })

  it('Gabriel (3–4) gets only 2 options in older-track quizzes, answer kept', () => {
    localStorage.setItem(GUIDE_STORAGE_KEY, 'gabriel')
    const { container } = render(<PercentQuestActivity />)
    const buttons = container.querySelectorAll('.answer-options button')
    expect(buttons).toHaveLength(2)
    expect(screen.getByRole('button', { name: '90 lei' })).toBeInTheDocument()
  })

  it('Liana (8+) gets all options in older-track quizzes', () => {
    localStorage.setItem(GUIDE_STORAGE_KEY, 'liana')
    const { container } = render(<PercentQuestActivity />)
    expect(container.querySelectorAll('.answer-options button')).toHaveLength(3)
  })

  it('Gabriel (3–4) builds a shorter class constitution', () => {
    localStorage.setItem(GUIDE_STORAGE_KEY, 'gabriel')
    render(<ClassRulesActivity />)
    expect(screen.getByText(/Alege cele 3 reguli corecte/i)).toBeInTheDocument()
  })
})
