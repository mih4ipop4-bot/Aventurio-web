import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { I18nextProvider } from 'react-i18next'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import i18n from '../i18n'
import { progressRepository } from '../data/progressRepository'
import { useAppStore } from '../state/useAppStore'
import { GUIDE_STORAGE_KEY } from '../domain/ageCategories'
import { passportBadges } from '../domain/platformPhase2'
import type { ActivityProgress } from '../domain/models'
import {
  CivicHub, CivicOfflineMissions, ClassRulesActivity, CommunityHelpersActivity,
  DigitalCitizenActivity, EmergencyHelperActivity, GoodFriendActivity,
  JuniorMayorActivity, MagicWordsActivity, RecyclingActivity,
  RightsDutiesActivity, SafeCrossingActivity, SharingTimeActivity,
  VolunteeringActivity, VotingActivity
} from './CivicActivities'

vi.mock('../data/progressRepository', () => ({ progressRepository: { recordCompletion: vi.fn() } }))
const record = vi.mocked(progressRepository.recordCompletion)

function renderActivity(node: React.ReactNode) {
  return render(<I18nextProvider i18n={i18n}>{node}</I18nextProvider>)
}

async function waitFeedbackGone() {
  await waitFor(() => expect(screen.queryByText(/Bravo/)).not.toBeInTheDocument(), { timeout: 3000 })
}

async function answerAll(answers: string[]) {
  for (const [index, answer] of answers.entries()) {
    fireEvent.click(screen.getByRole('button', { name: answer }))
    if (index < answers.length - 1) await waitFeedbackGone()
  }
}

beforeEach(() => {
  vi.clearAllMocks()
  window.localStorage.clear()
  window.localStorage.setItem(GUIDE_STORAGE_KEY, 'liana')
  useAppStore.setState({ activeProfileId: 'child-1', language: 'ro', soundEnabled: false })
  void i18n.changeLanguage('ro')
})

describe('Micii Cetățeni civic module', () => {
  it('Magic Words: polite scenes record progress', async () => {
    renderActivity(<MagicWordsActivity />)
    await answerAll(['Te rog', 'Mulțumesc', 'Iartă-mă', 'Bună ziua!'])
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'civic-magic-words-3-4', 100), { timeout: 3000 })
  }, 30000)

  it('Sharing Time: turns and sharing record progress', async () => {
    renderActivity(<SharingTimeActivity />)
    await answerAll(['Ne dăm pe rând', 'Îi dau și lui', 'Aștept rândul meu', 'Bucuroși amândoi'])
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'civic-sharing-3-4', 100), { timeout: 3000 })
  }, 30000)

  it('Community Helpers: jobs matched record progress', async () => {
    renderActivity(<CommunityHelpersActivity />)
    await answerAll(['Pompierul', 'Medicul', 'Polițistul', 'Învățătoarea', 'Gunoierul'])
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'civic-helpers-3-4', 100), { timeout: 3000 })
  }, 30000)

  it('Safe Crossing: traffic light rules record progress', async () => {
    renderActivity(<SafeCrossingActivity />)
    await answerAll(['Aștept pe trotuar', 'Privesc stânga-dreapta', 'Pe zebră, cu un adult', 'Aștept verdele', 'Mergând calm, privind în jur'])
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'civic-safe-crossing-5-6', 100), { timeout: 3000 })
  }, 30000)

  it('Recycling: sorting all items records progress', async () => {
    renderActivity(<RecyclingActivity />)
    await answerAll(['🔵 Hârtie', '🟤 Biodegradabil', '🟡 Plastic/metal', '🟢 Sticlă', '🔵 Hârtie', '🟡 Plastic/metal', '🟤 Biodegradabil', '🟢 Sticlă'])
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'civic-recycling-5-6', 100), { timeout: 3000 })
  }, 30000)

  it('Good Friend: kind choices record progress', async () => {
    renderActivity(<GoodFriendActivity />)
    await answerAll(['Îl ajut să le adune', 'Îl invit la joacă', 'Îl întreb ce s-a întâmplat', 'Ai jucat bine, mai încercăm?', 'Spun: e în regulă'])
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'civic-good-friend-5-6', 100), { timeout: 3000 })
  }, 30000)

  it('Class Rules: picking the 5 fair rules records progress, unfair ones do not stick', async () => {
    renderActivity(<ClassRulesActivity />)
    fireEvent.click(screen.getByRole('button', { name: 'Luăm lucrurile altora fără voie' }))
    expect(screen.getByText(/nu ar ajuta clasa/)).toBeInTheDocument()
    for (const rule of ['Ascultăm când vorbește altcineva', 'Ne respectăm unii pe alții', 'Ajutăm colegul care are nevoie', 'Păstrăm ordinea și curățenia', 'Venim la timp și pregătiți']) {
      fireEvent.click(screen.getByRole('button', { name: rule }))
    }
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'civic-class-rules-7-10', 100))
    expect(screen.getByText(/Constituția clasei e gata/)).toBeInTheDocument()
  })

  it('Rights & Duties: matched pairs record progress', async () => {
    renderActivity(<RightsDutiesActivity />)
    await answerAll(['Să învăț și să respect profesorii', 'Să mă joc fără să rănesc pe nimeni', 'Să mă spăl pe mâini și să dorm destul', 'Să vorbesc respectuos și să ascult', 'Să reciclez și să păstrez curățenia'])
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'civic-rights-duties-7-10', 100), { timeout: 3000 })
  }, 30000)

  it('Junior Mayor: balanced budget with every project funded records progress', async () => {
    renderActivity(<JuniorMayorActivity />)
    fireEvent.click(screen.getByRole('button', { name: 'Aprobă bugetul' }))
    expect(screen.getByText(/Mai ai 10 stele/)).toBeInTheDocument()
    for (const project of ['Parc', 'Bibliotecă', 'Piste de biciclete', 'Spital']) {
      fireEvent.click(screen.getByRole('button', { name: `Adaugă o stea la ${project}` }))
      fireEvent.click(screen.getByRole('button', { name: `Adaugă o stea la ${project}` }))
    }
    fireEvent.click(screen.getByRole('button', { name: 'Adaugă o stea la Parc' }))
    fireEvent.click(screen.getByRole('button', { name: 'Adaugă o stea la Spital' }))
    fireEvent.click(screen.getByRole('button', { name: 'Aprobă bugetul' }))
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'civic-junior-mayor-7-10', 100))
  })

  it('Emergency 112: real emergencies only, records progress', async () => {
    renderActivity(<EmergencyHelperActivity />)
    await answerAll(['Când e o urgență adevărată', 'Chem un adult și sunăm la 112', 'Cine sunt, unde sunt, ce s-a întâmplat', 'Nu, cer ajutor unui adult', 'Pentru că ține linia ocupată pentru cine are nevoie'])
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'civic-emergency-112-7-10', 100), { timeout: 3000 })
  }, 30000)

  it('Voting: majority, consensus and respect record progress', async () => {
    renderActivity(<VotingActivity />)
    await answerAll(['Pădurea, prin majoritate', 'Accept decizia și particip', 'Toți sunt de acord cu o soluție', 'Cu argumente și exemple', 'Îl ascult, chiar dacă nu sunt de acord'])
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'civic-voting-11-12', 100), { timeout: 3000 })
  }, 30000)

  it('Digital Citizen: safe choices record progress', async () => {
    renderActivity(<DigitalCitizenActivity />)
    await answerAll(['O frază lungă doar a mea', 'Nu răspund și anunț un adult', 'Cyberbullying — anunț un adult', 'Nu dau click, verific cu un adult', 'Adresa, parola, locul unde sunt acum'])
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'civic-digital-citizen-11-12', 100), { timeout: 3000 })
  }, 30000)

  it('Volunteering: cause plus 3-step plan records progress', async () => {
    renderActivity(<VolunteeringActivity />)
    fireEvent.click(screen.getByRole('button', { name: /Plantare de copaci/ }))
    await answerAll(['Aleg ziua, locul și vorbesc cu un adult', 'Materiale necesare și apă pentru echipă', 'Mulțumesc echipei și notez ce am învățat'])
    await waitFor(() => expect(record).toHaveBeenCalledWith('child-1', 'civic-volunteering-11-12', 100), { timeout: 3000 })
  }, 30000)

  it('Offline missions: ticking all three earns the daily star once', async () => {
    renderActivity(<CivicOfflineMissions />)
    fireEvent.click(screen.getByRole('button', { name: /Astăzi am sortat reciclarea/ }))
    fireEvent.click(screen.getByRole('button', { name: /Am mulțumit/ }))
    expect(record).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: /Am ajutat la strânsul mesei/ }))
    await waitFor(() => expect(record).toHaveBeenCalledTimes(1))
    expect(record.mock.calls[0][0]).toBe('child-1')
    expect(String(record.mock.calls[0][1])).toMatch(/^civic-offline-missions-\d{4}-\d{2}-\d{2}$/)
    expect(screen.getByText(/Toate misiunile offline/)).toBeInTheDocument()
  })

  it('Civic hub: card lists activities and switches between them', () => {
    renderActivity(<CivicHub />)
    expect(screen.getByRole('heading', { name: /Micii Cetățeni/ })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Reciclăm împreună/ }))
    expect(screen.getByText(/Unde îl aruncăm/)).toBeInTheDocument()
  })

  it('Passport: civic badges derive from civic progress', () => {
    const item = (activityId: string): ActivityProgress => ({
      id: `child-1:${activityId}`, profileId: 'child-1', activityId, completed: true, score: 100, updatedAt: '2027-01-01T00:00:00.000Z'
    } as ActivityProgress)
    const badges = passportBadges([
      item('civic-recycling-5-6'), item('eco-station-2040-11-12'),
      item('civic-safe-crossing-5-6'), item('civic-emergency-112-7-10'),
      item('civic-digital-citizen-11-12'), item('misinformation-detectives-11-12'),
      item('civic-magic-words-3-4'), item('civic-sharing-3-4'), item('civic-good-friend-5-6')
    ])
    for (const id of ['eco-hero', 'careful-pedestrian', 'digital-citizen', 'reliable-friend']) {
      expect(badges.find((b) => b.id === id)?.earned).toBe(true)
    }
    expect(badges).toHaveLength(14)
  })
})
