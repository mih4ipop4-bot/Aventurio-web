import {beforeEach,describe,expect,it} from 'vitest'
import {render,screen} from '@testing-library/react'
import {WordDetectiveGame} from './WordDetectiveGame'
import {useAppStore} from '../state/useAppStore'
import {GUIDE_STORAGE_KEY} from '../domain/ageCategories'
import i18n from '../i18n'
beforeEach(async()=>{localStorage.clear();useAppStore.setState({activeProfileId:null,language:'ro',soundEnabled:false});await i18n.changeLanguage('ro')})
describe('age-adaptive Word Detective (guide category)',()=>{
 it('offers three simple rounds with Gabriel (3–4)',()=>{
  localStorage.setItem(GUIDE_STORAGE_KEY,'gabriel')
  render(<WordDetectiveGame/>)
  expect(screen.getByText(/Runda 1\/3/)).toBeInTheDocument()
  expect(screen.getByText(/3–4 ani/)).toBeInTheDocument()
 })
 it('offers five rounds with David (5–6)',()=>{
  localStorage.setItem(GUIDE_STORAGE_KEY,'david')
  render(<WordDetectiveGame/>)
  expect(screen.getByText(/Runda 1\/5/)).toBeInTheDocument()
 })
 it('offers seven rounds with Liana (8+)',()=>{
  localStorage.setItem(GUIDE_STORAGE_KEY,'liana')
  render(<WordDetectiveGame/>)
  expect(screen.getByText(/Runda 1\/7/)).toBeInTheDocument()
  expect(screen.getByText(/8\+ ani/)).toBeInTheDocument()
 })
})
