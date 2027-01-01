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
  fireEvent.change(await screen.findByLabelText(/alege grupa de vârstă/i),{target:{value:'all'}})
  for (const age of [/3–4 ani/, /5–6 ani/, /7–10 ani/, /11–12 ani/]) {
   expect(screen.getAllByText(age).some(element=>element.classList.contains('eyebrow'))).toBe(true)
  }
 })
 it('makes all 31 Romanian letters available in the 5-6 age group',async()=>{\n  render(<MemoryRouter initialEntries={['/invatare']}><App/></MemoryRouter>)\n  fireEvent.change(await screen.findByLabelText(/alege grupa de vârstă/i),{target:{value:'preschool'}})\n  for(const letter of 'AĂÂBCDEFGHIÎJKLMNOPQRSȘTȚUVWXYZ'.split(''))expect(screen.getByRole('button',{name:letter})).toBeInTheDocument()\n })\n it('filters tracing content by the selected age group',async()=>{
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
 it('includes age-adaptive science and geography discovery',async()=>{
  render(<MemoryRouter initialEntries={['/invatare']}><App/></MemoryRouter>)
  fireEvent.change(await screen.findByLabelText(/alege grupa de vârstă/i),{target:{value:'all'}})
  expect(await screen.findAllByRole('heading',{name:/exploratori de știință și geografie/i})).toHaveLength(4)
  expect(screen.getAllByRole('button',{name:'Geografie'})).toHaveLength(4)
 })
 it('includes counting, vocabulary and logic activities',async()=>{
  render(<MemoryRouter initialEntries={['/invatare']}><App/></MemoryRouter>)
  expect(await screen.findByRole('heading',{name:/câte obiecte vezi/i})).toBeInTheDocument()
  expect(screen.getByRole('heading',{name:/descoperă cuvinte/i})).toBeInTheDocument()
  expect(screen.getByRole('heading',{name:/gândește și descoperă/i})).toBeInTheDocument()
 })
})
