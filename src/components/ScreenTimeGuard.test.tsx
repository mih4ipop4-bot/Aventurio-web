import {afterEach,beforeEach,describe,expect,it,vi} from 'vitest'
import {act,render,screen} from '@testing-library/react'
import {MemoryRouter} from 'react-router-dom'
import {ScreenTimeGuard} from './ScreenTimeGuard'
import {settingsRepository} from '../data/settingsRepository'
import {db} from '../data/db'
beforeEach(async()=>{Object.defineProperty(document,'visibilityState',{configurable:true,value:'visible'});localStorage.clear();await db.settings.clear();vi.useFakeTimers();await settingsRepository.save({language:'ro',soundEnabled:true,reducedMotion:false,dailyLimitMinutes:1})})
afterEach(async()=>{vi.useRealTimers();await db.settings.clear()})
describe('daily screen-time guard',()=>{
 it('blocks child activities when the configured daily limit is reached',async()=>{
  render(<MemoryRouter initialEntries={['/']}><ScreenTimeGuard><p>Child activities</p></ScreenTimeGuard></MemoryRouter>)
  expect(screen.getByText('Child activities')).toBeInTheDocument()
  await act(async()=>{await vi.advanceTimersByTimeAsync(60_000)})
  expect(screen.getByRole('alertdialog')).toBeInTheDocument()
  expect(screen.getByText(/ai ajuns la limita zilnică/i)).toBeInTheDocument()
 })
 it('keeps the parent area available after the child limit is reached',async()=>{
  localStorage.setItem(`aventurio-screen-time-${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,'0')}-${String(new Date().getDate()).padStart(2,'0')}`,'1')
  render(<MemoryRouter initialEntries={['/parinti']}><ScreenTimeGuard><p>Parent controls</p></ScreenTimeGuard></MemoryRouter>)
  expect(screen.getByText('Parent controls')).toBeInTheDocument()
 })
})
