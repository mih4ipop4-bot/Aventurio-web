import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import i18n from '../i18n'
import { profileRepository } from '../data/profileRepository'
import { progressRepository } from '../data/progressRepository'
import { useAppStore } from '../state/useAppStore'
import { AdventureWorld } from './AdventureWorld'
import { MissionDetailPage } from './MissionDetailPage'

vi.mock('../data/profileRepository', () => ({ profileRepository: { list: vi.fn() } }))
vi.mock('../data/progressRepository', () => ({ progressRepository: { listForProfile: vi.fn(), recordCompletion: vi.fn() } }))
const profiles = vi.mocked(profileRepository)
const progress = vi.mocked(progressRepository)
const profile = { id: 'child-1', name: 'Gabriel', age: 4, avatar: '🦊', createdAt: '2026-01-01T00:00:00.000Z', updatedAt: '2026-01-01T00:00:00.000Z' }

beforeEach(() => {
  vi.clearAllMocks()
  useAppStore.setState({ activeProfileId: 'child-1', language: 'ro' })
  profiles.list.mockResolvedValue([profile])
  progress.listForProfile.mockResolvedValue([])
  progress.recordCompletion.mockResolvedValue()
  void i18n.changeLanguage('ro')
})

function renderMap() {
  return render(<I18nextProvider i18n={i18n}><MemoryRouter initialEntries={['/aventuri']}><AdventureWorld /></MemoryRouter></I18nextProvider>)
}
function renderMission() {
  return render(<I18nextProvider i18n={i18n}><MemoryRouter initialEntries={['/aventuri/misiuni/forest-colours']}><Routes><Route path="/aventuri/misiuni/:missionId" element={<MissionDetailPage />} /></Routes></MemoryRouter></I18nextProvider>)
}

describe('age-adaptive adventure mission pages', () => {
  it('shows only the active child age band and links to separate mission pages', async () => {
    renderMap()
    expect(await screen.findByRole('heading', { name: '3–4 ani' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Culorile pădurii/ })).toHaveAttribute('href', '/aventuri/misiuni/forest-colours')
    expect(screen.queryByRole('heading', { name: '5–6 ani' })).not.toBeInTheDocument()
  })
  it('renders the challenge on its own page and persists a correct completion', async () => {
    renderMission()
    expect(await screen.findByRole('heading', { name: 'Culorile pădurii' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Ce culoare are de obicei iarba?' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Verde' }))
    expect(await screen.findByText('Așa este! Iarba sănătoasă este de obicei verde.')).toBeInTheDocument()
    await waitFor(() => expect(progress.recordCompletion).toHaveBeenCalledWith('child-1', 'adventure-mission-forest-colours', 100))
  })
  it('restores saved progress on the individual mission page', async () => {
    progress.listForProfile.mockResolvedValue([{ id: 'child-1:adventure-mission-forest-colours', profileId: 'child-1', activityId: 'adventure-mission-forest-colours', completed: true, score: 100, updatedAt: '2026-01-01T00:00:00.000Z' }])
    renderMission()
    expect(await screen.findByText('Misiune încheiată!')).toBeInTheDocument()
  })
  it('shows the age-specific mission directory when no child profile is selected', async () => {
    useAppStore.setState({ activeProfileId: null })
    renderMap()
    expect(await screen.findByRole('heading', { name: '5–6 ani' })).toBeInTheDocument()
  })
})
