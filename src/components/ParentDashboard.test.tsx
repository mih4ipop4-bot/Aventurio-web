import {beforeEach,describe,expect,it,vi} from 'vitest'
import {fireEvent,render,screen,waitFor} from '@testing-library/react'
import {ParentDashboard} from './ParentDashboard'
import {verifyParentPin} from '../domain/parentPin'
import {db} from '../data/db'
import {profileRepository} from '../data/profileRepository'
import {progressRepository} from '../data/progressRepository'
import {settingsRepository} from '../data/settingsRepository'
import {useAppStore} from '../state/useAppStore'
import '../i18n'
vi.mock('../domain/parentPin',()=>({createParentPin:vi.fn(),verifyParentPin:vi.fn().mockResolvedValue(true)}))
beforeEach(async()=>{
 await Promise.all([db.profiles.clear(),db.progress.clear(),db.settings.clear()])
 await settingsRepository.save({language:'ro',soundEnabled:true,voiceEnabled:true,reducedMotion:false,dailyLimitMinutes:60,parentPinHash:'hash',parentPinSalt:'salt'})
 const now=new Date().toISOString()
 await profileRepository.save({id:'child-filter',name:'David',age:8,avatar:'🦊',createdAt:now,updatedAt:now})
 await progressRepository.recordCompletion('child-filter','logic-quiz-basic',100)
 await progressRepository.recordCompletion('child-filter','story-adventure-kind-forest',80)
 useAppStore.setState({activeProfileId:'child-filter',language:'ro',soundEnabled:true,voiceEnabled:true})
})
describe('parent progress area filter',()=>{
 it('shows only activities from the selected category',async()=>{
  render(<ParentDashboard/>)
  fireEvent.change(await screen.findByLabelText('PIN'),{target:{value:'1234'}})
  fireEvent.click(screen.getByRole('button',{name:/deblochează zona părinților/i}))
  expect(await screen.findByText('Provocare de logică')).toBeInTheDocument()
  expect(screen.getByText('Poveste cu alegeri')).toBeInTheDocument()
  fireEvent.change(screen.getByLabelText('Filtrează după domeniu'),{target:{value:'Povești'}})
  expect(screen.getByText('Poveste cu alegeri')).toBeInTheDocument()
  await waitFor(()=>expect(screen.queryByText('Provocare de logică')).not.toBeInTheDocument())
 })
})


describe('child profile progress isolation',()=>{
 it('ignores a slower progress response after switching to another child',async()=>{
  const now=new Date().toISOString()
  await profileRepository.save({id:'child-second',name:'Liana',age:7,avatar:'🦄',createdAt:now,updatedAt:now})
  const staleItems=await progressRepository.listForProfile('child-filter')
  const originalList=progressRepository.listForProfile.bind(progressRepository)
  let resolveFirst!:(items:Awaited<ReturnType<typeof progressRepository.listForProfile>>)=>void
  const firstLoad=new Promise<Awaited<ReturnType<typeof progressRepository.listForProfile>>>(resolve=>{resolveFirst=resolve})
  vi.spyOn(progressRepository,'listForProfile').mockImplementation((profileId)=>profileId==='child-filter'?firstLoad:originalList(profileId))
  render(<ParentDashboard/>)
  fireEvent.change(await screen.findByLabelText('PIN'),{target:{value:'1234'}})
  fireEvent.click(screen.getByRole('button',{name:/deblochează zona părinților/i}))
  const lianaName=await screen.findByText('Liana')
  const lianaButton=lianaName.closest('button')
  expect(lianaButton).not.toBeNull()
  fireEvent.click(lianaButton!)
  expect(await screen.findByText('Progresul va apărea aici după primele activități.')).toBeInTheDocument()
  resolveFirst(staleItems)
  await waitFor(()=>expect(screen.getByText('Progresul va apărea aici după primele activități.')).toBeInTheDocument())
  expect(screen.queryByText('Provocare de logică')).not.toBeInTheDocument()
 })
})

describe('parent data access before PIN unlock',()=>{
 it('does not load child profiles or progress until the correct PIN is entered',async()=>{
  const profileList=vi.spyOn(profileRepository,'list')
  const progressList=vi.spyOn(progressRepository,'listForProfile')
  render(<ParentDashboard/>)
  expect(await screen.findByLabelText('PIN')).toBeInTheDocument()
  await waitFor(()=>expect(profileList).not.toHaveBeenCalled())
  expect(progressList).not.toHaveBeenCalled()
  fireEvent.change(screen.getByLabelText('PIN'),{target:{value:'1234'}})
  fireEvent.click(screen.getByRole('button',{name:/deblochează zona părinților/i}))
  await waitFor(()=>expect(profileList).toHaveBeenCalled())
  await waitFor(()=>expect(progressList).toHaveBeenCalledWith('child-filter'))
  expect(screen.getByRole('heading',{name:'Zona părinților'})).toBeInTheDocument()
  expect(document.querySelector('.profile-list')).toHaveTextContent('David')
 })
})

describe('parent PIN credential integrity',()=>{
 it('does not offer PIN setup when only one stored credential is present',async()=>{
  await settingsRepository.save({language:'ro',soundEnabled:true,voiceEnabled:true,reducedMotion:false,dailyLimitMinutes:60,parentPinHash:'hash'})
  render(<ParentDashboard/>)
  expect(await screen.findByRole('alert')).toHaveTextContent('Configurația PIN-ului este incompletă')
  expect(screen.queryByRole('button',{name:/salvează pin-ul/i})).not.toBeInTheDocument()
  expect(screen.queryByRole('button',{name:/deblochează zona părinților/i})).not.toBeInTheDocument()
  expect(await profileRepository.list()).toHaveLength(1)
 })
})

describe('parent PIN input',()=>{
 it('removes non-digit characters before verifying the PIN',async()=>{
  render(<ParentDashboard/>)
  const pinInput=await screen.findByLabelText('PIN')
  fireEvent.change(pinInput,{target:{value:'12a34'}})
  expect(pinInput).toHaveValue('1234')
  fireEvent.click(screen.getByRole('button',{name:/deblochează zona părinților/i}))
  await waitFor(()=>expect(verifyParentPin).toHaveBeenCalledWith('1234','salt','hash'))
 })
})


describe('family backup restore confirmation',()=> {
 it('requires explicit confirmation before replacing existing family data',async()=>{
  render(<ParentDashboard/>)
  fireEvent.change(await screen.findByLabelText('PIN'),{target:{value:'1234'}})
  fireEvent.click(screen.getByRole('button',{name:/deblochează zona părinților/i}))
  const exportedAt=new Date().toISOString()
  const backup={format:'aventurio-family-backup',version:1,exportedAt,profiles:[{id:'child-restored',name:'Liana',age:7,avatar:'🦄',createdAt:exportedAt,updatedAt:exportedAt}],progress:[],settings:{language:'ro',soundEnabled:true,voiceEnabled:true,reducedMotion:false,dailyLimitMinutes:60}}
  const file=new File([JSON.stringify(backup)],'family-backup.json',{type:'application/json'})
  fireEvent.change(await screen.findByLabelText('Alege un fișier de backup'),{target:{files:[file]}})
  expect(await screen.findAllByText(/Copie validă/)).toHaveLength(2)
  fireEvent.click(screen.getByRole('button',{name:'Înlocuiește datele locale și restaurează'}))
  expect(await screen.findByRole('alertdialog')).toBeInTheDocument()
  expect((await profileRepository.list()).map(profile=>profile.id)).toEqual(['child-filter'])
  fireEvent.click(screen.getByRole('button',{name:'Anulează'}))
  expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
  expect((await profileRepository.list()).map(profile=>profile.id)).toEqual(['child-filter'])
  fireEvent.click(screen.getByRole('button',{name:'Înlocuiește datele locale și restaurează'}))
  fireEvent.click(screen.getByRole('button',{name:'Confirmă restaurarea'}))
  await waitFor(async()=>expect((await profileRepository.list()).map(profile=>profile.id)).toEqual(['child-restored']))
 })
})
