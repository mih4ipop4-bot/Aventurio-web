import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import i18n from '../i18n'
import { useAppStore } from '../state/useAppStore'
import { GUIDE_STORAGE_KEY } from '../domain/ageCategories'

beforeEach(() => {
  localStorage.clear()
  useAppStore.setState({ activeProfileId: null, language: 'ro', soundEnabled: true })
  void i18n.changeLanguage('ro')
})

describe('age-adapted activities', () => {
  it('Gabriel (3–4) gets 3 memory pairs and the category badge', async () => {
    localStorage.setItem(GUIDE_STORAGE_KEY, 'gabriel')
    const { container } = render(<MemoryRouter initialEntries={['/jocuri']}><App /></MemoryRouter>)
    expect(await screen.findByText(/adaptate pentru Gabriel • 3–4 ani/i)).toBeInTheDocument()
    expect(container.querySelectorAll('.memory-card')).toHaveLength(6)
  })

  it('Liana (7+) gets 6 memory pairs', async () => {
    localStorage.setItem(GUIDE_STORAGE_KEY, 'liana')
    const { container } = render(<MemoryRouter initialEntries={['/jocuri']}><App /></MemoryRouter>)
    expect(await screen.findByText(/adaptate pentru Liana • 7\+ ani/i)).toBeInTheDocument()
    expect(container.querySelectorAll('.memory-card')).toHaveLength(12)
  })

  it('learning hub defaults to the guide age group', async () => {
    localStorage.setItem(GUIDE_STORAGE_KEY, 'gabriel')
    render(<MemoryRouter initialEntries={['/invatare']}><App /></MemoryRouter>)
    const select = await screen.findByLabelText(/grupa de vârstă/i) as HTMLSelectElement
    expect(select.value).toBe('early')
  })
})
