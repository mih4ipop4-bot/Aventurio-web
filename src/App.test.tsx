import {beforeEach,describe,expect,it} from 'vitest'
import {render,screen} from '@testing-library/react'
import {MemoryRouter} from 'react-router-dom'
import App from './App'
import i18n from './i18n'
import {useAppStore} from './state/useAppStore'
beforeEach(()=>{localStorage.clear();useAppStore.setState({activeProfileId:null,language:'ro',soundEnabled:true});void i18n.changeLanguage('ro')})
describe('Aventurio application foundation',()=>{
 it('renders the home page and learning areas',()=>{
  render(<MemoryRouter><App/></MemoryRouter>)
  expect(screen.getByRole('heading',{name:/fiecare zi ascunde/i})).toBeInTheDocument()
  expect(screen.getByRole('heading',{name:/unde mergem astăzi/i})).toBeInTheDocument()
  expect(screen.getAllByRole('link',{name:/jocuri istețe/i}).some(link=>link.getAttribute('href')==='/jocuri')).toBe(true)
  expect(screen.getByRole('link',{name:/atelier creativ/i})).toHaveAttribute('href','/atelier')
  expect(screen.getByRole('heading',{name:/cunoaște echipa aventurio/i})).toBeInTheDocument()
  expect(screen.getAllByText('David').length).toBeGreaterThan(0)
  expect(screen.getAllByText('Liana').length).toBeGreaterThan(0)
  expect(screen.getAllByText('Gabriel').length).toBeGreaterThan(0)
 })
 it('opens interactive learning activities on the learning route',async()=>{
  render(<MemoryRouter initialEntries={['/invatare']}><App/></MemoryRouter>)
  expect(await screen.findByRole('heading',{name:/urmărește litera l/i})).toBeInTheDocument()
  expect(await screen.findByRole('heading',{name:/câte obiecte vezi/i})).toBeInTheDocument()
 })
 it('opens the adventure, creative, story and faith modules',async()=>{
  const routes=[{path:'/aventuri',heading:/harta micilor aventuri/i},{path:'/atelier',heading:/desenează o lume minunată/i},{path:'/povesti',heading:/o poveste prinde viață/i},{path:'/credinta',heading:/bunătate, recunoștință și credință/i}]
  for(const route of routes){const{unmount}=render(<MemoryRouter initialEntries={[route.path]}><App/></MemoryRouter>);expect(await screen.findByRole('heading',{name:route.heading})).toBeInTheDocument();unmount()}
 })
 it('opens each adventure mission on its own route',async()=>{
  render(<MemoryRouter initialEntries={['/aventuri/misiuni/forest-colours']}><App/></MemoryRouter>)
  expect(await screen.findByRole('heading',{name:'Culorile pădurii'})).toBeInTheDocument()
  expect(screen.getByRole('link',{name:/toate misiunile/i})).toHaveAttribute('href','/aventuri')
 })
 it('keeps the special adventure and civic activity collection reachable',async()=>{
  render(<MemoryRouter initialEntries={['/aventuri/activitati']}><App/></MemoryRouter>)
  expect(await screen.findByRole('heading',{name:/activități speciale/i})).toBeInTheDocument()
  expect(screen.getByRole('heading',{name:/micii cetățeni/i})).toBeInTheDocument()
 })
 it('opens each game on its own route',async()=>{
  render(<MemoryRouter initialEntries={['/jocuri/pattern']}><App/></MemoryRouter>)
  expect(await screen.findByRole('heading',{name:'Șiruri și modele'})).toBeInTheDocument()
  expect(screen.getByRole('link',{name:/toate jocurile/i})).toHaveAttribute('href','/jocuri')
 })
 it('shows the parent PIN setup before opening family settings',async()=>{
  render(<MemoryRouter initialEntries={['/parinti']}><App/></MemoryRouter>)
  expect(await screen.findByRole('heading',{name:/configurează accesul părinților/i})).toBeInTheDocument()
  expect(screen.getByLabelText('PIN')).toBeInTheDocument()
  expect(screen.getByLabelText(/confirmă pin-ul/i)).toBeInTheDocument()
 })
})
