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
