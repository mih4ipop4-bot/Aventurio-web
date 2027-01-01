import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { CharacterPath } from './CharacterPath'
import i18n from '../i18n'
import type { ActivityProgress } from '../domain/models'

const item = (activityId: string): ActivityProgress => ({
  id: `child-1:${activityId}`, profileId: 'child-1', activityId,
  completed: true, score: 100, updatedAt: '2027-01-01T00:00:00.000Z'
})

beforeEach(() => { void i18n.changeLanguage('ro') })

describe('CharacterPath', () => {
  it('shows Gabriel’s path with intro dialogue, objective and next mission highlighted', () => {
    render(
      <MemoryRouter>
        <CharacterPath guideId="gabriel" progress={[]} />
      </MemoryRouter>
    )
    expect(screen.getByRole('heading', { name: /traseul lui gabriel: prima mea aventură/i })).toBeInTheDocument()
    expect(screen.getByText(/salut! sunt gabriel/i)).toBeInTheDocument()
    expect(screen.getByText(/următoarea misiune/i)).toBeInTheDocument()
    expect(screen.getByText(/cuvintele frumoase deschid uși/i)).toBeInTheDocument()
    expect(screen.getByText(/0 \/ 7 misiuni îndeplinite/i)).toBeInTheDocument()
    // Free access: every station links to its section, nothing is locked.
    expect(screen.getAllByRole('link', { name: /mergi la misiune/i })).toHaveLength(7)
  })

  it('ticks finished missions from real progress and moves the highlight', () => {
    render(
      <MemoryRouter>
        <CharacterPath guideId="david" progress={[item('first-letter-5-6')]} />
      </MemoryRouter>
    )
    expect(screen.getByRole('heading', { name: /traseul lui david: descoperitorul/i })).toBeInTheDocument()
    expect(screen.getByText(/1 \/ 8 misiuni îndeplinite/i)).toBeInTheDocument()
    expect(screen.getByText(/cuvintele se pot cânta pe bucăți/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /joacă din nou/i })).toBeInTheDocument()
  })

  it('changing the guide changes the path, with English dialogues', async () => {
    await i18n.changeLanguage('en')
    render(
      <MemoryRouter>
        <CharacterPath guideId="liana" progress={null} />
      </MemoryRouter>
    )
    expect(screen.getByRole('heading', { name: /the path of liana: the knowledge seeker/i })).toBeInTheDocument()
    expect(screen.getByText(/my path has 8 missions/i)).toBeInTheDocument()
    expect(screen.getByText(/start a profile/i)).toBeInTheDocument()
  })

  it('shows the finale dialogue when the whole path is done', () => {
    const all = [
      'civic-magic-words-3-4', 'color-hunt-3-4', 'magic-shapes-3-4',
      'animal-sounds-3-4', 'civic-sharing-3-4', 'hedgehog-leaf-3-4', 'who-made-sun-3-4'
    ].map(item)
    render(
      <MemoryRouter>
        <CharacterPath guideId="gabriel" progress={all} />
      </MemoryRouter>
    )
    expect(screen.getByText(/ai terminat aventura mea/i)).toBeInTheDocument()
    expect(screen.getByText(/7 \/ 7 misiuni îndeplinite/i)).toBeInTheDocument()
    expect(screen.queryByText(/următoarea misiune/i)).not.toBeInTheDocument()
  })
})
