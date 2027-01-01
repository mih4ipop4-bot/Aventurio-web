import {beforeEach,describe,expect,it} from 'vitest'
import {render,screen} from '@testing-library/react'
import {MemoryRouter} from 'react-router-dom'
import App from '../App'
import i18n from '../i18n'
import {useAppStore} from '../state/useAppStore'
import {GUIDE_STORAGE_KEY} from '../domain/ageCategories'

beforeEach(()=>{
 localStorage.clear()
 localStorage.setItem(GUIDE_STORAGE_KEY,'david')
 useAppStore.setState({activeProfileId:null,language:'ro',soundEnabled:true})
 void i18n.changeLanguage('ro')
})

describe('Forest Patterns catalog activity',()=>{
 it('uses forest and fruit sequences for David (5-6 years)',async()=>{
  render(<MemoryRouter initialEntries={['/jocuri/pattern']}><App/></MemoryRouter>)
  expect(await screen.findByRole('heading',{name:/ce urmează/i})).toBeInTheDocument()
  expect(screen.getByText('🍎 🍐 🍎 🍐 ?')).toBeInTheDocument()
  await screen.getByRole('button',{name:/următorul tipar/i}).click()\n  expect(screen.getByText('🍃 🍄 🍃 🍄 ?')).toBeInTheDocument()
 })
})
