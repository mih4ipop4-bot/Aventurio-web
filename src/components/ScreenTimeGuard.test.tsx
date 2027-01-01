import {afterEach,beforeEach,describe,expect,it,vi} from 'vitest'
import {fireEvent,render,screen,waitFor} from '@testing-library/react'
import {MemoryRouter} from 'react-router-dom'
import {ScreenTimeGuard} from './ScreenTimeGuard'
import {settingsRepository} from '../data/settingsRepository'
import {db} from '../data/db'
import '../i18n'
function todayKey(){const now=new Date();return `aventurio-screen-time-${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`}
beforeEach(async()=>{Object.defineProperty(document,'visibilityState',{configurable:true,value:'visible'});localStorage.clear();await db.settings.clear();await settingsRepository.save({language:'ro',soundEnabled:true,voiceEnabled:true,reducedMotion:false,dailyLimitMinutes:1})})
afterEach(async()=>{vi.restoreAllMocks();await db.settings.clear()})
describe('daily screen-time guard',()=>{
 it('blocks child activities when the configured daily limit is reached',async()=>{
  render(<MemoryRouter initialEntries={['/']}><ScreenTimeGuard tickIntervalMs={20}><p>Child activities</p></ScreenTimeGuard></MemoryRouter>)
  expect(screen.getByText('Child activities')).toBeInTheDocument()
  await waitFor(()=>expect(screen.getByRole('alertdialog')).toBeInTheDocument(),{timeout:2000})
  expect(screen.getByText(/Aventura de azi s-a terminat/i)).toBeInTheDocument()
  expect(screen.getByText(/Ne revedem mâine/i)).toBeInTheDocument()
 })
 it('keeps the parent area available after the child limit is reached',()=>{
  localStorage.setItem(todayKey(),'1')
  render(<MemoryRouter initialEntries={['/parinti']}><ScreenTimeGuard tickIntervalMs={20}><p>Parent controls</p></ScreenTimeGuard></MemoryRouter>)
  expect(screen.getByText('Parent controls')).toBeInTheDocument()
 })
 it('does not count time while the document is hidden',async()=>{
  Object.defineProperty(document,'visibilityState',{configurable:true,value:'hidden'})
  render(<MemoryRouter initialEntries={['/']}><ScreenTimeGuard tickIntervalMs={20}><p>Child activities</p></ScreenTimeGuard></MemoryRouter>)
  await new Promise(resolve=>window.setTimeout(resolve,100))
  expect(screen.getByText('Child activities')).toBeInTheDocument()
  expect(localStorage.getItem(todayKey())??'0').toBe('0')
 })
 it('does not block activities when the parent disables the daily limit',async()=>{
  await settingsRepository.save({language:'ro',soundEnabled:true,voiceEnabled:true,reducedMotion:false,dailyLimitMinutes:0})
  render(<MemoryRouter initialEntries={['/']}><ScreenTimeGuard tickIntervalMs={20}><p>Unlimited activities</p></ScreenTimeGuard></MemoryRouter>)
  await new Promise(resolve=>window.setTimeout(resolve,100))
  expect(screen.getByText('Unlimited activities')).toBeInTheDocument()
  expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
 })
 it('applies a changed daily limit without requiring a reload',async()=>{
  await settingsRepository.save({language:'ro',soundEnabled:true,voiceEnabled:true,reducedMotion:false,dailyLimitMinutes:0})
  render(<MemoryRouter initialEntries={['/']}><ScreenTimeGuard tickIntervalMs={20}><p>Child activities</p></ScreenTimeGuard></MemoryRouter>)
  await waitFor(()=>expect(screen.getByText('Child activities')).toBeInTheDocument())
  await settingsRepository.save({language:'ro',soundEnabled:true,voiceEnabled:true,reducedMotion:false,dailyLimitMinutes:1})
  window.dispatchEvent(new Event('aventurio-settings-changed'))
  await waitFor(()=>expect(screen.getByRole('alertdialog')).toBeInTheDocument(),{timeout:2000})
 })

 it('synchronizes the daily usage limit when another tab updates local storage',async()=>{
  render(<MemoryRouter initialEntries={['/']}><ScreenTimeGuard tickIntervalMs={60_000}><p>Child activities</p></ScreenTimeGuard></MemoryRouter>)
  expect(screen.getByText('Child activities')).toBeInTheDocument()
  window.dispatchEvent(new StorageEvent('storage',{key:todayKey(),newValue:'1'}))
  await waitFor(()=>expect(screen.getByRole('alertdialog')).toBeInTheDocument())
  expect(screen.getByText(/Aventura de azi s-a terminat/i)).toBeInTheDocument()
  expect(screen.getByText(/Ne revedem mâine/i)).toBeInTheDocument()
 })
 it('reconciles persisted usage when a suspended tab becomes visible again',async()=>{
  Object.defineProperty(document,'visibilityState',{configurable:true,value:'hidden'})
  render(<MemoryRouter initialEntries={['/']}><ScreenTimeGuard tickIntervalMs={60_000}><p>Child activities</p></ScreenTimeGuard></MemoryRouter>)
  expect(screen.getByText('Child activities')).toBeInTheDocument()
  localStorage.setItem(todayKey(),'1')
  Object.defineProperty(document,'visibilityState',{configurable:true,value:'visible'})
  document.dispatchEvent(new Event('visibilitychange'))
  await waitFor(()=>expect(screen.getByRole('alertdialog')).toBeInTheDocument())
 })
 it('counts shared screen time only once when two tabs are open',async()=>{
  render(<MemoryRouter initialEntries={['/']}><><ScreenTimeGuard tickIntervalMs={20}><p>First tab</p></ScreenTimeGuard><ScreenTimeGuard tickIntervalMs={20}><p>Second tab</p></ScreenTimeGuard></></MemoryRouter>)
  await new Promise(resolve=>window.setTimeout(resolve,110))
  const usage=Number(localStorage.getItem(todayKey())??0)
  expect(usage).toBeGreaterThan(0)
  expect(usage).toBeLessThanOrEqual(7)
 })
 it('releases its leadership lease when the tab becomes hidden',async()=>{
  render(<MemoryRouter initialEntries={['/']}><ScreenTimeGuard tickIntervalMs={20}><p>Child activities</p></ScreenTimeGuard></MemoryRouter>)
  const leaseKey=`${todayKey()}-leader`
  await waitFor(()=>expect(localStorage.getItem(leaseKey)).not.toBeNull())
  Object.defineProperty(document,'visibilityState',{configurable:true,value:'hidden'})
  document.dispatchEvent(new Event('visibilitychange'))
  expect(localStorage.getItem(leaseKey)).toBeNull()
 })
 it('focuses the parent link and keeps keyboard focus inside the screen-time alert',async()=>{
  localStorage.setItem(todayKey(),'1')
  render(<MemoryRouter initialEntries={['/']}><ScreenTimeGuard tickIntervalMs={60_000}><p>Child activities</p></ScreenTimeGuard></MemoryRouter>)
  const dialog=await screen.findByRole('alertdialog')
  const parentLink=screen.getByRole('link')
  await waitFor(()=>expect(parentLink).toHaveFocus())
  fireEvent.keyDown(parentLink,{key:'Tab'})
  expect(parentLink).toHaveFocus()
  fireEvent.keyDown(parentLink,{key:'Tab',shiftKey:true})
  expect(parentLink).toHaveFocus()
  fireEvent.keyDown(parentLink,{key:'Escape'})
  expect(dialog).toBeInTheDocument()
  expect(parentLink).toHaveFocus()
 })
})


describe('screen-time storage fallback',()=>{
 it('keeps enforcing the limit in memory when browser storage is unavailable',async()=>{
  vi.spyOn(Storage.prototype,'getItem').mockImplementation(()=>{throw new DOMException('Storage blocked','SecurityError')})
  vi.spyOn(Storage.prototype,'setItem').mockImplementation(()=>{throw new DOMException('Storage blocked','SecurityError')})
  vi.spyOn(Storage.prototype,'removeItem').mockImplementation(()=>{throw new DOMException('Storage blocked','SecurityError')})
  render(<MemoryRouter initialEntries={['/']}><ScreenTimeGuard tickIntervalMs={20}><p>Child activities</p></ScreenTimeGuard></MemoryRouter>)
  await waitFor(()=>expect(screen.getByRole('alertdialog')).toBeInTheDocument(),{timeout:1500})
  expect(screen.getByText(/Aventura de azi s-a terminat/i)).toBeInTheDocument()
  expect(screen.getByText(/Ne revedem mâine/i)).toBeInTheDocument()
 })
})
