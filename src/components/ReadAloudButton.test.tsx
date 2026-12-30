import {beforeEach,describe,expect,it,vi} from 'vitest'
import {fireEvent,render,screen} from '@testing-library/react'
import {ReadAloudButton} from './ReadAloudButton'
import {useAppStore} from '../state/useAppStore'
import '../i18n'
import {speakText} from '../utils/speech'
vi.mock('../utils/speech',()=>({isSpeechAvailable:()=>true,speakText:vi.fn(()=>true),stopSpeech:vi.fn()}))
beforeEach(()=>{localStorage.clear();useAppStore.setState({activeProfileId:null,language:'ro',soundEnabled:true,voiceEnabled:true})})
describe('read aloud controls',()=>{
 it('starts device narration in the selected language',()=>{
  render(<ReadAloudButton text="Bună ziua"/>)
  fireEvent.click(screen.getByRole('button',{name:/ascultă/i}))
  expect(speakText).toHaveBeenCalledWith('Bună ziua','ro',expect.any(Function))
 })
 it('respects the parent voice preference',()=>{
  useAppStore.setState({voiceEnabled:false})
  render(<ReadAloudButton text="Hello"/>)
  expect(screen.getByRole('button',{name:/ascultă/i})).toBeDisabled()
 })
})
