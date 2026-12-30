import {beforeEach,describe,expect,it,vi} from 'vitest'
import {fireEvent,render,screen,waitFor} from '@testing-library/react'
import {I18nextProvider} from 'react-i18next'
import i18n from '../i18n'
import {profileRepository} from '../data/profileRepository'
import {progressRepository} from '../data/progressRepository'
import {useAppStore} from '../state/useAppStore'
import {AdventureWorld} from './AdventureWorld'

vi.mock('../data/profileRepository',()=>({profileRepository:{list:vi.fn()}}))
vi.mock('../data/progressRepository',()=>({progressRepository:{listForProfile:vi.fn(),recordCompletion:vi.fn()}}))
const profiles=vi.mocked(profileRepository)
const progress=vi.mocked(progressRepository)
beforeEach(()=>{vi.clearAllMocks();useAppStore.setState({activeProfileId:'child-1',language:'ro'});profiles.list.mockResolvedValue([{id:'child-1',name:'David',age:4,avatar:'🦊',createdAt:'2026-01-01T00:00:00.000Z',updatedAt:'2026-01-01T00:00:00.000Z'}]);progress.listForProfile.mockResolvedValue([]);progress.recordCompletion.mockResolvedValue();void i18n.changeLanguage('ro')})
function renderAdventure(){return render(<I18nextProvider i18n={i18n}><AdventureWorld/></I18nextProvider>)}

describe('age-adaptive adventure missions',()=>{
 it('shows only the active child age band and interactive missions',async()=>{renderAdventure();expect(await screen.findByRole('heading',{name:'3–4 ani'})).toBeInTheDocument();expect(screen.getByRole('heading',{name:'Culorile pădurii'})).toBeInTheDocument();expect(screen.queryByRole('heading',{name:'Micul grădinar'})).not.toBeInTheDocument()})
 it('gives feedback and persists a correct completion for the active profile',async()=>{renderAdventure();fireEvent.click(await screen.findByRole('button',{name:/Culorile pădurii/}));fireEvent.click(screen.getByRole('button',{name:'Verde'}));expect(await screen.findByText(/Iarba sănătoasă este de obicei verde/)).toBeInTheDocument();await waitFor(()=>expect(progress.recordCompletion).toHaveBeenCalledWith('child-1','adventure-mission-forest-colours',100))})
 it('does not save an incorrect answer',async()=>{renderAdventure();fireEvent.click(await screen.findByRole('button',{name:/Culorile pădurii/}));fireEvent.click(screen.getByRole('button',{name:'Albastru'}));expect(await screen.findByText('Mai încearcă!')).toBeInTheDocument();expect(progress.recordCompletion).not.toHaveBeenCalled()})
 it('offers every age track when no child profile is selected',async()=>{useAppStore.setState({activeProfileId:null});renderAdventure();expect(await screen.findByRole('heading',{name:'11–12 ani'})).toBeInTheDocument();expect(screen.getByRole('heading',{name:'Detectivul informațiilor'})).toBeInTheDocument()})
 it('restores saved progress for the selected child',async()=>{progress.listForProfile.mockResolvedValue([{id:'child-1:adventure-mission-forest-colours',profileId:'child-1',activityId:'adventure-mission-forest-colours',completed:true,score:100,updatedAt:'2026-01-01T00:00:00.000Z'}]);renderAdventure();expect(await screen.findByText('1 / 3')).toBeInTheDocument()})
})
