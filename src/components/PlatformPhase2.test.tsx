import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { DailyAdventure, ExplorerPassport } from './PlatformPhase2'
import { dailyAdventure, readAdventureDays } from '../domain/platformPhase2'
import { progressRepository } from '../data/progressRepository'
import i18n from '../i18n'
import type { ActivityProgress } from '../domain/models'

vi.mock('../data/progressRepository', () => ({
  progressRepository: { recordCompletion: vi.fn(), listForProfile: vi.fn() }
}))
const record = vi.mocked(progressRepository.recordCompletion)

const item = (activityId: string, score: number): ActivityProgress => ({
  id: `child-1:${activityId}`, profileId: 'child-1', activityId,
  completed: true, score, updatedAt: '2027-01-01T00:00:00.000Z'
})

beforeEach(() => {
  localStorage.clear()
  void i18n.changeLanguage('ro')
  record.mockReset()
  record.mockResolvedValue(undefined)
})

describe('Daily Adventure', () => {
  it('plays language + logic + curiosity, earns a star and records the day', async () => {
    const adventure = dailyAdventure(new Date(), 'preschool')
    render(<DailyAdventure guideId="david" profileId="child-1" progress={[]} />)
    fireEvent.click(screen.getByRole('button', { name: /începe aventura de azi/i }))

    const answerCurrent = (question: typeof adventure.language) => {
      fireEvent.click(screen.getByRole('button', { name: question.options[question.answer].ro }))
      fireEvent.click(screen.getByRole('button', { name: /continuă/i }))
    }
    answerCurrent(adventure.language)
    answerCurrent(adventure.logic)
    expect(screen.getByText(adventure.curiosity.ro)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /termină aventura/i }))

    expect(await screen.findByText(/ai câștigat o stea/i)).toBeInTheDocument()
    expect(record).toHaveBeenCalledWith('child-1', `daily-adventure-${adventure.dayKey}`, 100)
    expect(readAdventureDays('child-1')).toEqual([adventure.dayKey])
  })

  it('a wrong answer is gentle and lets the child retry', () => {
    const adventure = dailyAdventure(new Date(), 'early')
    render(<DailyAdventure guideId="gabriel" profileId={null} progress={null} />)
    fireEvent.click(screen.getByRole('button', { name: /începe aventura de azi/i }))
    const wrong = adventure.language.options.findIndex((_, index) => index !== adventure.language.answer)
    fireEvent.click(screen.getByRole('button', { name: adventure.language.options[wrong].ro }))
    expect(screen.getByText(/mai încearcă, ești aproape/i)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: adventure.language.options[adventure.language.answer].ro }))
    expect(screen.getByText((content) => content.includes(adventure.language.praise.ro))).toBeInTheDocument()
  })

  it('shows done state when today is already recorded', () => {
    const adventure = dailyAdventure(new Date(), 'preschool')
    render(
      <DailyAdventure
        guideId="david"
        profileId="child-1"
        progress={[item(`daily-adventure-${adventure.dayKey}`, 100)]}
      />
    )
    expect(screen.getByText(/aventura de azi e gata/i)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /începe aventura/i })).not.toBeInTheDocument()
  })
})

describe('Explorer Passport', () => {
  it('shows earned and locked badges with bilingual titles', () => {
    render(
      <ExplorerPassport
        progress={[item('solar-system-7-10', 100), item('spaceship-design-7-10', 100)]}
        profileName="Ana"
        totalStars={6}
      />
    )
    expect(screen.getByText('Explorator Spațial')).toBeInTheDocument()
    expect(screen.getByText(/câștigată/i)).toBeInTheDocument()
    expect(screen.getAllByText(/de descoperit/i).length).toBeGreaterThan(0)
    expect(screen.getByRole('button', { name: /descarcă diploma/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /fișă sudoku/i })).toBeInTheDocument()
  })
})
