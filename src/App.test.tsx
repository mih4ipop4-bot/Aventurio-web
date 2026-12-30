import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App'
describe('Aventurio starter', () => {
  it('renders the Romanian landing page and learning areas', () => {
    render(<MemoryRouter><App /></MemoryRouter>)
    expect(screen.getByRole('heading', { name: /fiecare zi ascunde/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /unde mergem astăzi/i })).toBeInTheDocument()
    expect(screen.getByText('Jocuri istețe')).toBeInTheDocument()
    expect(screen.getByText('Atelier creativ')).toBeInTheDocument()
  })
})
