import {describe,expect,it} from 'vitest'
import {fireEvent,render,screen} from '@testing-library/react'
import {MemoryRouter} from 'react-router-dom'
import App from '../App'
import '../i18n'
describe('games library',()=>{
 it('switches between memory and pattern games',async()=>{
  render(<MemoryRouter initialEntries={['/jocuri']}><App/></MemoryRouter>)
  expect(await screen.findByRole('heading',{name:/find the pairs|găsește perechile/i})).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button',{name:/what comes next|ce urmează/i}))
  expect(screen.getByRole('heading',{name:/what comes next|ce urmează/i})).toBeInTheDocument()
  expect(screen.getByText('🔺 🔵 🔺 🔵 ?')).toBeInTheDocument()
 })
 it('records a correct pattern response in the active game state',async()=>{
  render(<MemoryRouter initialEntries={['/jocuri']}><App/></MemoryRouter>)
  fireEvent.click(await screen.findByRole('button',{name:/what comes next|ce urmează/i}))
  fireEvent.click(screen.getByRole('button',{name:'🔺'}))
  expect(screen.getByText(/correct|corect/i)).toBeInTheDocument()
 })
})
