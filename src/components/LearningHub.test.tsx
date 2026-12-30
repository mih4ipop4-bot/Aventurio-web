import {beforeEach,describe,expect,it} from 'vitest'
import {fireEvent,render,screen} from '@testing-library/react'
import {MemoryRouter} from 'react-router-dom'
import App from '../App'
import i18n from '../i18n'
import {useAppStore} from '../state/useAppStore'
beforeEach(()=>{localStorage.clear();useAppStore.setState({activeProfileId:null,language:'ro',soundEnabled:true});void i18n.changeLanguage('ro')})

describe('learning hub',()=>{
 it('shows selectable letter and number tracing lessons',async()=>{
  render(<MemoryRouter initialEntries={['/invatare']}><App/></MemoryRouter>)
  expect(await screen.findByRole('heading',{name:/urmărește litera l/i})).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button',{name:'V'}))
  expect(screen.getByRole('heading',{name:/urmărește litera v/i})).toBeInTheDocument()
  fireEvent.click(screen.getAllByRole('button',{name:'1'})[0])
  expect(screen.getByRole('heading',{name:/urmărește cifra 1/i})).toBeInTheDocument()
 })
 it('shows all four age-specific curriculum paths when all ages are selected',async()=>{
  render(<MemoryRouter initialEntries={['/invatare']}><App/></MemoryRouter>)
  expect(await screen.findByText(/3–4 ani/)).toBeInTheDocument()
  expect(screen.getByText(/5–6 ani/)).toBeInTheDocument()
  expect(screen.getByText(/7–10 ani/)).toBeInTheDocument()
  expect(screen.getByText(/11–12 ani/)).toBeInTheDocument()
 })
 it('filters tracing content by the selected age group',async()=>{
  render(<MemoryRouter initialEntries={['/invatare']}><App/></MemoryRouter>)
  await screen.findByRole('heading',{name:/urmărește litera l/i})
  fireEvent.change(screen.getByLabelText(/alege grupa de vârstă/i),{target:{value:'older'}})
  expect(screen.getByRole('button',{name:'M'})).toBeInTheDocument()
  expect(screen.getByRole('button',{name:'S'})).toBeInTheDocument()
 })
 it('offers the complete Romanian alphabet for primary learners',async()=>{
  render(<MemoryRouter initialEntries={['/invatare']}><App/></MemoryRouter>)
  await screen.findByRole('heading',{name:/urmărește litera l/i})
  fireEvent.change(screen.getByLabelText(/alege grupa de vârstă/i),{target:{value:'primary'}})
  for(const letter of ['A','Ă','Â','Î','Ș','Ț','Z'])expect(screen.getByRole('button',{name:letter})).toBeInTheDocument()
 })
 it('includes counting, vocabulary and logic activities',async()=>{
  render(<MemoryRouter initialEntries={['/invatare']}><App/></MemoryRouter>)
  expect(await screen.findByRole('heading',{name:/câte obiecte vezi/i})).toBeInTheDocument()
  expect(screen.getByRole('heading',{name:/descoperă cuvinte/i})).toBeInTheDocument()
  expect(screen.getByRole('heading',{name:/gândește și descoperă/i})).toBeInTheDocument()
 })
})
