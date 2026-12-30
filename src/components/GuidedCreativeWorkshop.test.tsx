import {beforeEach,describe,expect,it,vi} from 'vitest'
import {fireEvent,render,screen} from '@testing-library/react'
import {I18nextProvider} from 'react-i18next'
import i18n from '../i18n'
import {useAppStore} from '../state/useAppStore'
import {creativeChallenges,GuidedCreativeWorkshop} from './GuidedCreativeWorkshop'

vi.mock('../data/progressRepository',()=>({progressRepository:{listForProfile:vi.fn(async()=>[]),recordCompletion:vi.fn()}}))
import {progressRepository} from '../data/progressRepository'

beforeEach(async()=>{useAppStore.setState({activeProfileId:null,language:'ro',soundEnabled:false,voiceEnabled:false});vi.clearAllMocks();await i18n.changeLanguage('ro')})

describe('guided creative workshop',()=>{
 it('provides three bilingual creative missions for each age band',()=>{
  expect(creativeChallenges).toHaveLength(12)
  for(const age of ['early','preschool','primary','older']){const missions=creativeChallenges.filter(item=>item.age===age);expect(missions).toHaveLength(3);for(const mission of missions){expect(mission.titleRo).toBeTruthy();expect(mission.titleEn).toBeTruthy();expect(mission.promptRo).toBeTruthy();expect(mission.promptEn).toBeTruthy();expect(mission.stepsRo).toHaveLength(3);expect(mission.stepsEn).toHaveLength(3)}}
 })
 it('changes the age track and displays the selected creative brief',()=>{
  render(<I18nextProvider i18n={i18n}><GuidedCreativeWorkshop/></I18nextProvider>)
  expect(screen.getByText('Colajul din grădină')).toBeInTheDocument()
  fireEvent.change(screen.getByLabelText('Grupa de vârstă'),{target:{value:'primary'}})
  expect(screen.getByText('O bandă desenată')).toBeInTheDocument()
  expect(screen.getByText(/Creează o bandă desenată în trei cadre/)).toBeInTheDocument()
 })
 it('records a completed mission for the active child profile',async()=>{
  useAppStore.setState({activeProfileId:'child-1',language:'ro',soundEnabled:false,voiceEnabled:false})
  render(<I18nextProvider i18n={i18n}><GuidedCreativeWorkshop/></I18nextProvider>)
  fireEvent.click(await screen.findByRole('button',{name:'Am terminat creația'}))
  expect(progressRepository.recordCompletion).toHaveBeenCalledWith('child-1','creative-early-nature-collage',100)
  expect(await screen.findByRole('button',{name:'Misiune încheiată ✓'})).toBeDisabled()
 })
 it('localizes creative missions in English',async()=>{
  await i18n.changeLanguage('en')
  render(<I18nextProvider i18n={i18n}><GuidedCreativeWorkshop/></I18nextProvider>)
  expect(screen.getByText('Garden collage')).toBeInTheDocument()
  expect(screen.getByRole('button',{name:'I finished my creation'})).toBeInTheDocument()
 })
})
