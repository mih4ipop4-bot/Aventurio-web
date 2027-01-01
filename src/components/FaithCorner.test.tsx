import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { FaithCorner } from './FaithCorner'
import i18n from '../i18n'
import { useAppStore } from '../state/useAppStore'
import { progressRepository } from '../data/progressRepository'
import { explorerStars } from '../domain/explorerStars'
import type { ActivityProgress } from '../domain/models'

vi.mock('../data/progressRepository', () => ({
  progressRepository: { listForProfile: vi.fn(), recordCompletion: vi.fn() }
}))

const list = vi.mocked(progressRepository.listForProfile)
const record = vi.mocked(progressRepository.recordCompletion)
const entry = (profileId: string, activityId: string, score: number): ActivityProgress => ({
  id: `${profileId}:${activityId}`, profileId, activityId, completed: true, score,
  updatedAt: '2027-01-01T00:00:00.000Z'
})

beforeEach(() => {
  localStorage.clear(); void i18n.changeLanguage('ro')
  useAppStore.setState({ activeProfileId: null })
  list.mockReset(); record.mockReset()
  list.mockResolvedValue([]); record.mockResolvedValue(undefined)
})

describe('Faith corner progress', () => {
  it('records prayer and kind deed completions for the active profile', async () => {
    useAppStore.setState({ activeProfileId: 'child-1' })
    render(<FaithCorner />)
    fireEvent.click(await screen.findByRole('button', { name: /am spus rugăciunea/i }))
    const deeds = screen.getAllByRole('button', { name: /am făcut asta azi/i })
    fireEvent.click(deeds[0])
    expect(record).toHaveBeenCalledWith('child-1', 'faith-prayer', 100)
    expect(record).toHaveBeenCalledWith('child-1', 'faith-kindness', 100)
    await waitFor(() => expect(screen.getAllByRole('button', { name: /bravo! făcut/i })).toHaveLength(2))
    // The island badge and total grow from these records.
    const stars = explorerStars([entry('child-1', 'faith-prayer', 100), entry('child-1', 'faith-kindness', 100)])
    expect(stars.byIsland.faith).toBe(6)
    expect(stars.total).toBe(6)
  })

  it('shows already completed faith activities as done for the profile', async () => {
    useAppStore.setState({ activeProfileId: 'child-1' })
    list.mockResolvedValue([entry('child-1', 'faith-gratitude', 100)])
    render(<FaithCorner />)
    await waitFor(() => expect(screen.getByRole('button', { name: /bravo! făcut/i })).toBeDisabled())
    expect(record).not.toHaveBeenCalled()
  })

  it('does not mark an activity complete when persistence fails and allows retry', async () => {
    useAppStore.setState({ activeProfileId: 'child-1' })
    record.mockRejectedValueOnce(new Error('IndexedDB write failed'))
    render(<FaithCorner />)
    const prayer = await screen.findByRole('button', { name: /am spus rugăciunea/i })
    fireEvent.click(prayer)
    expect(await screen.findByRole('alert')).toHaveTextContent(/nu a putut fi salvată/i)
    expect(screen.getByRole('button', { name: /am spus rugăciunea/i })).toBeEnabled()
    record.mockResolvedValueOnce(undefined)
    fireEvent.click(screen.getByRole('button', { name: /am spus rugăciunea/i }))
    await waitFor(() => expect(screen.getByRole('button', { name: /bravo! făcut/i })).toBeDisabled())
    expect(record).toHaveBeenCalledTimes(2)
  })

  it('without an active profile nothing is recorded and nothing breaks', async () => {
    render(<FaithCorner />)
    fireEvent.click(await screen.findByRole('button', { name: /am spus rugăciunea/i }))
    expect(record).not.toHaveBeenCalled()
    expect(list).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { name: /bravo! făcut/i })).toBeInTheDocument()
  })
})
