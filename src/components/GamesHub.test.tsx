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
 it('opens Word Detective and allows retry after an incorrect answer',async()=>{
  render(<MemoryRouter initialEntries={['/jocuri']}><App/></MemoryRouter>)
  fireEvent.click(await screen.findByRole('button',{name:/detectivul de cuvinte|word detective/i}))
  expect(screen.getByRole('heading',{name:/detectivul de cuvinte|word detective/i})).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button',{name:/câine|dog/i}))
  expect(screen.getByText(/nu chiar\. mai încearcă|not quite\. try once more/i)).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button',{name:/încearcă din nou|try again/i}))
  fireEvent.click(screen.getByRole('button',{name:/mașină|car/i}))
  expect(screen.getByText(/corect! ai observat foarte bine|correct! great observation/i)).toBeInTheDocument()
 })
})
