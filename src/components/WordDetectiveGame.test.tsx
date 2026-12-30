import {beforeEach,describe,expect,it} from 'vitest'
import {render,screen,waitFor} from '@testing-library/react'
import {WordDetectiveGame} from './WordDetectiveGame'
import {profileRepository} from '../data/profileRepository'
import {db} from '../data/db'
import {useAppStore} from '../state/useAppStore'
import i18n from '../i18n'
beforeEach(async()=>{await db.profiles.clear();useAppStore.setState({activeProfileId:null,language:'ro',soundEnabled:false});await i18n.changeLanguage('ro')})
describe('age-adaptive Word Detective',()=>{
 async function selectAge(age:number){const now=new Date().toISOString();await profileRepository.save({id:'age-test',name:'Explorator',age,avatar:'🌟',createdAt:now,updatedAt:now});useAppStore.setState({activeProfileId:'age-test'})}
 it('offers three simple rounds to children aged 3–4',async()=>{
  await selectAge(4)
  render(<WordDetectiveGame/>)
  await waitFor(()=>expect(screen.getByText(/Runda 1\/3/)).toBeInTheDocument())
 })
 it('offers five rounds to children aged 5–6',async()=>{
  await selectAge(6)
  render(<WordDetectiveGame/>)
  await waitFor(()=>expect(screen.getByText(/Runda 1\/5/)).toBeInTheDocument())
 })
 it('offers seven rounds to children aged 7–10',async()=>{
  await selectAge(8)
  render(<WordDetectiveGame/>)
  await waitFor(()=>expect(screen.getByText(/Runda 1\/7/)).toBeInTheDocument())
 })
 it('offers all nine advanced rounds to children aged 11–12',async()=>{
  await selectAge(12)
  render(<WordDetectiveGame/>)
  await waitFor(()=>expect(screen.getByText(/11–12 ani/)).toBeInTheDocument())
  expect(screen.getByText(/Runda 1\/9/)).toBeInTheDocument()
 })
})
