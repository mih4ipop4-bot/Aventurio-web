import {beforeEach,describe,expect,it} from 'vitest'
import {fireEvent,render,screen} from '@testing-library/react'
import {MemoryRouter} from 'react-router-dom'
import App from '../App'
import i18n from '../i18n'
import {useAppStore} from '../state/useAppStore'
beforeEach(()=>{localStorage.clear();useAppStore.setState({activeProfileId:null,language:'ro',soundEnabled:true});void i18n.changeLanguage('ro')})
describe('Romanian and English localization',()=>{
 it('switches the learning hub to English',async()=>{
  render(<MemoryRouter initialEntries={['/invatare']}><App/></MemoryRouter>)
  fireEvent.click(screen.getByRole('button',{name:'EN'}))
  expect(await screen.findByRole('heading',{name:'Learning through play!'})).toBeInTheDocument()
  expect(screen.getByLabelText('Choose an age group')).toBeInTheDocument()
 })
 it('renders the faith corner in English',async()=>{
  render(<MemoryRouter initialEntries={['/credinta']}><App/></MemoryRouter>)
  fireEvent.click(screen.getByRole('button',{name:'EN'}))
  expect(await screen.findByRole('heading',{name:'Kindness, gratitude and faith'})).toBeInTheDocument()
  expect(screen.getByRole('heading',{name:'Thank you for today'})).toBeInTheDocument()
 })
})
