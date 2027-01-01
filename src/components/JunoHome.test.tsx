import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { JunoHome } from './JunoHome'
import i18n from '../i18n'
import { useAppStore } from '../state/useAppStore'
import { progressRepository } from '../data/progressRepository'
import { profileRepository } from '../data/profileRepository'
import type { ActivityProgress } from '../domain/models'

vi.mock('../data/progressRepository', () => ({ progressRepository: { listForProfile: vi.fn() } }))
vi.mock('../data/profileRepository', () => ({ profileRepository: { list: vi.fn() } }))

const progress = vi.mocked(progressRepository.listForProfile)
const profiles = vi.mocked(profileRepository.list)
const record = (profileId: string, activityId: string, score: number): ActivityProgress => ({
  id: `${profileId}:${activityId}`, profileId, activityId, completed: true, score,
  updatedAt: '2027-01-01T00:00:00.000Z'
})
const profile = (id: string, name: string) => ({
  id, name, age: 6, avatar: '🦊', createdAt: '2027-01-01T00:00:00.000Z', updatedAt: '2027-01-01T00:00:00.000Z'
})

beforeEach(() => {
  localStorage.clear(); void i18n.changeLanguage('ro')
  useAppStore.setState({ activeProfileId: null })
  progress.mockReset(); profiles.mockReset()
  progress.mockResolvedValue([]); profiles.mockResolvedValue([])
})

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

  it('shows the real character portraits for the guides and team cards', () => {
    const { container } = render(<MemoryRouter><JunoHome /></MemoryRouter>)
    const sources = [...container.querySelectorAll('img')].map((img) => img.getAttribute('src') ?? '')
    for (const name of ['david', 'liana', 'gabriel']) {
      expect(sources.some((src) => src.includes(name))).toBe(true)
    }
    // guide face + 3 picker thumbs + 3 team cards
    expect(sources.length).toBeGreaterThanOrEqual(7)
  })

  it('shows real stars from the active profile progress, with island badges', async () => {
    useAppStore.setState({ activeProfileId: 'child-1' })
    profiles.mockResolvedValue([profile('child-1', 'Ana')])
    progress.mockResolvedValue([
      record('child-1', 'memory-match', 100),
      record('child-1', 'math-add-subtract-basic', 75),
      record('child-1', 'story-glowing-seed', 40)
    ])
    render(<MemoryRouter><JunoHome /></MemoryRouter>)
    expect(await screen.findByText(/ai strâns 6 stele/i)).toBeInTheDocument()
    expect(progress).toHaveBeenCalledWith('child-1')
    expect(screen.getByLabelText('3 stele câștigate aici')).toBeInTheDocument()
    expect(screen.getByLabelText('2 stele câștigate aici')).toBeInTheDocument()
    expect(screen.getByLabelText('1 stele câștigate aici')).toBeInTheDocument()
  })

  it('keeps stars isolated per profile', async () => {
    profiles.mockResolvedValue([profile('child-1', 'Ana'), profile('child-2', 'Ben')])
    progress.mockImplementation(async (profileId: string) =>
      profileId === 'child-1' ? [record('child-1', 'memory-match', 100)] : [])
    useAppStore.setState({ activeProfileId: 'child-2' })
    render(<MemoryRouter><JunoHome /></MemoryRouter>)
    expect(await screen.findByText(/prima ta stea te așteaptă/i)).toBeInTheDocument()
    expect(screen.queryByText(/ai strâns/i)).not.toBeInTheDocument()
    expect(progress).toHaveBeenCalledWith('child-2')
  })

  it('shows a warm zero state for a profile without stars', async () => {
    useAppStore.setState({ activeProfileId: 'child-1' })
    profiles.mockResolvedValue([profile('child-1', 'Ana')])
    progress.mockResolvedValue([])
    render(<MemoryRouter><JunoHome /></MemoryRouter>)
    expect(await screen.findByText(/Ana, prima ta stea/i)).toBeInTheDocument()
  })

  it('without an active profile shows no invented number and links to profiles', () => {
    render(<MemoryRouter><JunoHome /></MemoryRouter>)
    expect(screen.getByRole('link', { name: /alege un profil de explorator/i })).toHaveAttribute('href', '/parinti')
    expect(progress).not.toHaveBeenCalled()
  })

  it('keeps secondary progress content collapsed until requested', () => {
    const { container } = render(<MemoryRouter><JunoHome /></MemoryRouter>)
    const disclosure = container.querySelector('details.juno-home-more')
    expect(disclosure).not.toBeNull()
    expect(disclosure).not.toHaveAttribute('open')
    expect(disclosure?.querySelector('.character-path')).not.toBeNull()
  })

  it('toggles night mode', () => {
    const { container } = render(<MemoryRouter><JunoHome /></MemoryRouter>)
    fireEvent.click(screen.getByRole('button', { name: /noapte/i }))
    expect(container.querySelector('.juno-night')).not.toBeNull()
    expect(localStorage.getItem('aventurio-juno-night')).toBe('1')
  })
})
