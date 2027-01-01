import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import i18n from '../i18n'
import { useAppStore } from '../state/useAppStore'
import { GUIDE_STORAGE_KEY } from '../domain/ageCategories'

beforeEach(() => {
  localStorage.clear()
  localStorage.setItem(GUIDE_STORAGE_KEY, 'david')
  useAppStore.setState({ activeProfileId: null, language: 'ro', soundEnabled: true })
  void i18n.changeLanguage('ro')
})

describe('individual game pages', () => {
  it('shows a compact directory with links to individual games', async () => {
    render(<MemoryRouter initialEntries={['/jocuri']}><App /></MemoryRouter>)
    expect(await screen.findByRole('heading', { name: 'Alege un joc!' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /jocul memoriei/i })).toHaveAttribute('href', '/jocuri/memory')
    expect(screen.getByRole('link', { name: /șiruri și modele/i })).toHaveAttribute('href', '/jocuri/pattern')
    expect(screen.getByRole('link', { name: /detectivul de cuvinte/i })).toHaveAttribute('href', '/jocuri/detective')
  })
  it('opens the memory game on its own page', async () => {
    render(<MemoryRouter initialEntries={['/jocuri/memory']}><App /></MemoryRouter>)
    expect(await screen.findByRole('heading', { name: /găsește perechile/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /biblioteca de jocuri/i })).toHaveAttribute('href', '/jocuri')
  })
  it('opens the pattern game on its own page and accepts a correct answer', async () => {
    render(<MemoryRouter initialEntries={['/jocuri/pattern']}><App /></MemoryRouter>)
    expect(await screen.findByRole('heading', { name: /what comes next|ce urmează/i })).toBeInTheDocument()
    expect(screen.getByText('🍎 🍐 🍎 🍐 ?')).toBeInTheDocument()
    await screen.getByRole('button',{name:'🍎'}).click()
    expect(screen.getByText(/corect/i)).toBeInTheDocument()
  })
  it('opens the logic quiz on its own page', async () => {
    render(<MemoryRouter initialEntries={['/jocuri/logic']}><App /></MemoryRouter>)
    expect(await screen.findByRole('heading', { name: /gândește și descoperă|think and discover/i })).toBeInTheDocument()
  })
  it('opens Word Detective on its own page', async () => {
    render(<MemoryRouter initialEntries={['/jocuri/detective']}><App /></MemoryRouter>)
    expect(await screen.findAllByText('Detectivul de cuvinte')).toHaveLength(2)
    expect(document.querySelector('.game-detail-heading h1')).toHaveTextContent('Detectivul de cuvinte')
    expect(document.querySelector('.game-detail-page .learning-card.logic-card')).toBeInTheDocument()
  })
})
