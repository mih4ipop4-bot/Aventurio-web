import { beforeEach, describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { JunoHome } from './JunoHome'
import i18n from '../i18n'

beforeEach(() => { localStorage.clear(); void i18n.changeLanguage('ro') })

describe('Juno home interface', () => {
  it('shows the island map linking to the real sections', () => {
    render(<MemoryRouter><JunoHome /></MemoryRouter>)
    expect(screen.getByRole('heading', { name: /fiecare zi ascunde/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /lumea aventurilor/i })).toHaveAttribute('href', '/aventuri')
    expect(screen.getAllByRole('link', { name: /jocuri istețe/i }).some((link) => link.getAttribute('href') === '/jocuri')).toBe(true)
    expect(screen.getByRole('link', { name: /învățare/i })).toHaveAttribute('href', '/invatare')
    expect(screen.getByRole('link', { name: /atelier creativ/i })).toHaveAttribute('href', '/atelier')
    expect(screen.getAllByRole('link', { name: /povești/i }).some((link) => link.getAttribute('href') === '/povesti')).toBe(true)
    expect(screen.getByRole('link', { name: /colțul credinței/i })).toHaveAttribute('href', '/credinta')
    expect(screen.getByRole('link', { name: /părinți/i })).toHaveAttribute('href', '/parinti')
  })

  it('changes the guide greeting and remembers the choice', () => {
    render(<MemoryRouter><JunoHome /></MemoryRouter>)
    expect(screen.getByRole('status')).toHaveTextContent(/sunt David/i)
    fireEvent.click(screen.getByRole('button', { name: /Liana/ }))
    expect(screen.getByRole('status')).toHaveTextContent(/sunt Liana/i)
    expect(localStorage.getItem('aventurio-juno-guide')).toBe('liana')
  })

  it('toggles night mode', () => {
    const { container } = render(<MemoryRouter><JunoHome /></MemoryRouter>)
    fireEvent.click(screen.getByRole('button', { name: /noapte/i }))
    expect(container.querySelector('.juno-night')).not.toBeNull()
    expect(localStorage.getItem('aventurio-juno-night')).toBe('1')
  })
})
