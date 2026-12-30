import {beforeEach,describe,expect,it,vi} from 'vitest'
import {fireEvent,render,screen} from '@testing-library/react'
import {I18nextProvider} from 'react-i18next'
import i18n from '../i18n'
import {useAppStore} from '../state/useAppStore'
import {progressRepository} from '../data/progressRepository'
import {adventureStories,StoryAdventure} from './StoryAdventure'
vi.mock('../data/progressRepository',()=>({progressRepository:{recordCompletion:vi.fn()}}))
beforeEach(async()=>{useAppStore.setState({activeProfileId:null,language:'ro',soundEnabled:false,voiceEnabled:false});vi.clearAllMocks();await i18n.changeLanguage('ro')})
describe('interactive story adventures',()=>{
 it('provides three bilingual stories with two meaningful choices each',()=>{expect(adventureStories).toHaveLength(5);for(const story of adventureStories){expect(story.choices).toHaveLength(2);expect(story.title.ro).toBeTruthy();expect(story.title.en).toBeTruthy();expect(story.intro.ro).toBeTruthy();expect(story.intro.en).toBeTruthy();for(const choice of story.choices){expect(choice.result.ro).toBeTruthy();expect(choice.result.en).toBeTruthy();expect(choice.lesson.ro).toBeTruthy();expect(choice.lesson.en).toBeTruthy()}}})
 it('shows the consequence and learning message after a choice',()=>{render(<I18nextProvider i18n={i18n}><StoryAdventure/></I18nextProvider>);fireEvent.click(screen.getByRole('button',{name:/O privește de la distanță/}));expect(screen.getByText(/Adultul observă că pasărea/)).toBeInTheDocument();expect(screen.getByText('Ai ales grija și prudența față de animale.')).toBeInTheDocument()})
 it('switches stories and resets the previous choice',()=>{render(<I18nextProvider i18n={i18n}><StoryAdventure/></I18nextProvider>);fireEvent.click(screen.getByRole('button',{name:/O privește de la distanță/}));fireEvent.click(screen.getByRole('button',{name:/Harta pierdută/}));expect(screen.getByText(/Liana și Gabriel găsesc o hartă/)).toBeInTheDocument();expect(screen.getByRole('button',{name:/Cer ajutorul unui adult/})).toBeInTheDocument()})
 it('saves completed story choices for the active child profile',()=>{useAppStore.setState({activeProfileId:'child-1',language:'ro',soundEnabled:false,voiceEnabled:false});render(<I18nextProvider i18n={i18n}><StoryAdventure/></I18nextProvider>);fireEvent.click(screen.getByRole('button',{name:/O privește de la distanță/}));expect(progressRepository.recordCompletion).toHaveBeenCalledWith('child-1','story-adventure-kind-forest',100)})
 it('localizes stories in English',async()=>{await i18n.changeLanguage('en');render(<I18nextProvider i18n={i18n}><StoryAdventure/></I18nextProvider>);expect(screen.getByText('The Secret of the Friendly Forest')).toBeInTheDocument();expect(screen.getByRole('button',{name:/He watches from a distance/})).toBeInTheDocument()})
 it('includes the new pollinator and river-care stories with meaningful outcomes',()=>{
  render(<I18nextProvider i18n={i18n}><StoryAdventure/></I18nextProvider>)
  fireEvent.click(screen.getByRole('button',{name:/Micul ajutor al albinelor/}))
  fireEvent.click(screen.getByRole('button',{name:/Plantează flori potrivite/}))
  expect(screen.getByText(/Florile oferă nectar/)).toBeInTheDocument()
  expect(screen.getByText(/rolul polenizatorilor/)).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button',{name:/Misiunea râului curat/}))
  expect(screen.getByText(/Gabriel vede câteva ambalaje/)).toBeInTheDocument()
 })
})
