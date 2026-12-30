import {beforeEach,describe,expect,it} from 'vitest'
import {fireEvent,render,screen,within} from '@testing-library/react'
import {MemoryRouter} from 'react-router-dom'
import App from '../App'
import i18n from '../i18n'
import {useAppStore} from '../state/useAppStore'
beforeEach(()=>{localStorage.clear();useAppStore.setState({activeProfileId:null,language:'ro',soundEnabled:true,voiceEnabled:true});void i18n.changeLanguage('ro')})
describe('extended learning activities',()=>{
 it('offers arithmetic with immediate answer feedback',async()=>{
  render(<MemoryRouter initialEntries={['/invatare']}><App/></MemoryRouter>)
  const heading=await screen.findByRole('heading',{name:/socotește și descoperă/i})
  const card=heading.closest('section')
  expect(card).not.toBeNull()
  fireEvent.click(within(card as HTMLElement).getByRole('button',{name:'2'}))
  expect(within(card as HTMLElement).getByText(/ai calculat corect/i)).toBeInTheDocument()
 })
 it('offers short reading comprehension with read-aloud support',async()=>{
  render(<MemoryRouter initialEntries={['/invatare']}><App/></MemoryRouter>)
  const heading=await screen.findByRole('heading',{name:/citim și înțelegem/i})
  const card=heading.closest('section')
  expect(card).not.toBeNull()
  expect(within(card as HTMLElement).getByText(/Mara a plantat o sămânță/i)).toBeInTheDocument()
  fireEvent.click(within(card as HTMLElement).getByRole('button',{name:/ascultă/i}))
  fireEvent.click(within(card as HTMLElement).getByRole('button',{name:'O floare galbenă'}))
  expect(within(card as HTMLElement).getByText(/ai înțeles povestea/i)).toBeInTheDocument()
 })
})
