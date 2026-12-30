import {beforeEach,describe,expect,it} from 'vitest'
import {fireEvent,render,screen} from '@testing-library/react'
import {MemoryRouter} from 'react-router-dom'
import App from '../App'
import i18n from '../i18n'
import {useAppStore} from '../state/useAppStore'
beforeEach(()=>{localStorage.clear();useAppStore.setState({activeProfileId:null,language:'ro',soundEnabled:true});void i18n.changeLanguage('ro')})
describe('games library',()=>{
 it('switches between memory and pattern games',async()=>{
  render(<MemoryRouter initialEntries={['/jocuri']}><App/></MemoryRouter>)
  expect(await screen.findByRole('heading',{name:/găsește perechile/i})).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button',{name:/ce urmează/i}))
  expect(screen.getByRole('heading',{name:/what comes next|ce urmează/i})).toBeInTheDocument()
  expect(screen.getByText('🔺 🔵 🔺 🔵 ?')).toBeInTheDocument()
 })
 it('records a correct pattern response in the active game state',async()=>{
  render(<MemoryRouter initialEntries={['/jocuri']}><App/></MemoryRouter>)
  fireEvent.click(await screen.findByRole('button',{name:/what comes next|ce urmează/i}))
  fireEvent.click(screen.getByRole('button',{name:'🔺'}))
  expect(screen.getByText(/corect/i)).toBeInTheDocument()
 })
 it('opens the logic quiz and gives answer feedback',async()=>{
  render(<MemoryRouter initialEntries={['/jocuri']}><App/></MemoryRouter>)
  fireEvent.click(await screen.findByRole('button',{name:/gândește și descoperă|think and discover/i}))
  expect(screen.getByRole('heading',{name:/gândește și descoperă|think and discover/i})).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button',{name:'🔴'}))
  expect(screen.getByText(/exact! ai observat foarte bine|exactly! great observation/i)).toBeInTheDocument()
 })
})
