import {afterEach,beforeEach,describe,expect,it} from 'vitest'
import {render,screen,waitFor} from '@testing-library/react'
import {MemoryRouter} from 'react-router-dom'
import {ScreenTimeGuard} from './ScreenTimeGuard'
import {settingsRepository} from '../data/settingsRepository'
import {db} from '../data/db'
import '../i18n'
function todayKey(){const now=new Date();return `aventurio-screen-time-${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`}
beforeEach(async()=>{Object.defineProperty(document,'visibilityState',{configurable:true,value:'visible'});localStorage.clear();await db.settings.clear();await settingsRepository.save({language:'ro',soundEnabled:true,voiceEnabled:true,reducedMotion:false,dailyLimitMinutes:1})})
afterEach(async()=>{await db.settings.clear()})
describe('daily screen-time guard',()=>{
 it('blocks child activities when the configured daily limit is reached',async()=>{
  render(<MemoryRouter initialEntries={['/']}><ScreenTimeGuard tickIntervalMs={20}><p>Child activities</p></ScreenTimeGuard></MemoryRouter>)
  expect(screen.getByText('Child activities')).toBeInTheDocument()
  await waitFor(()=>expect(screen.getByRole('alertdialog')).toBeInTheDocument(),{timeout:2000})
  expect(screen.getByText(/ai ajuns la limita zilnică/i)).toBeInTheDocument()
 })
 it('keeps the parent area available after the child limit is reached',()=>{
  localStorage.setItem(todayKey(),'1')
  render(<MemoryRouter initialEntries={['/parinti']}><ScreenTimeGuard tickIntervalMs={20}><p>Parent controls</p></ScreenTimeGuard></MemoryRouter>)
  expect(screen.getByText('Parent controls')).toBeInTheDocument()
 })
})
