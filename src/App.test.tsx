import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App'
import './i18n'

describe('Aventurio application foundation', () => {
  it('renders the home page and learning areas', () => {
    render(<MemoryRouter><App /></MemoryRouter>)
    expect(screen.getByRole('heading', { name: /fiecare zi ascunde/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /unde mergem astăzi/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /jocuri istețe/i })).toHaveAttribute('href', '/jocuri')
    expect(screen.getByRole('link', { name: /atelier creativ/i })).toHaveAttribute('href', '/atelier')
    expect(screen.getByRole('heading', { name: /cunoaște echipa aventurio/i })).toBeInTheDocument()
    expect(screen.getByText('David')).toBeInTheDocument()
    expect(screen.getByText('Liana')).toBeInTheDocument()
    expect(screen.getByText('Gabriel')).toBeInTheDocument()
  })

  it('opens interactive learning activities on the learning route', async () => {
    render(<MemoryRouter initialEntries={['/invatare']}><App /></MemoryRouter>)
    expect(await screen.findByRole('heading', { name: /urmărește litera l/i })).toBeInTheDocument()
    expect(await screen.findByRole('heading', { name: /câte steluțe vezi/i })).toBeInTheDocument()
  })

  it('renders the parent area on its own route', async () => {
    render(<MemoryRouter initialEntries={['/parinti']}><App /></MemoryRouter>)
    expect(await screen.findByRole('heading', { name: /zona părinților/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/prenumele copilului/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /creează profil/i })).toBeInTheDocument()
  })
})
