// @vitest-environment node
import {describe,expect,it} from 'vitest'
import {isSpeechAvailable,speakText,stopSpeech} from './speech'
describe('device speech fallback',()=>{
 it('does not break the app when the platform has no speech engine',()=>{
  expect(isSpeechAvailable()).toBe(false)
  expect(speakText('Hello','en')).toBe(false)
  expect(()=>stopSpeech()).not.toThrow()
 })
})
