// @vitest-environment node
import {describe,expect,it} from 'vitest'
import {createParentPin,verifyParentPin} from './parentPin'

describe('parent PIN derivation',()=>{
 it('verifies the correct PIN and rejects an incorrect one',async()=>{
  const credentials=await createParentPin('4826')
  expect(await verifyParentPin('4826',credentials.parentPinSalt,credentials.parentPinHash)).toBe(true)
  expect(await verifyParentPin('1111',credentials.parentPinSalt,credentials.parentPinHash)).toBe(false)
 })
 it('rejects PINs outside the 4–8 digit range',async()=>{
  await expect(createParentPin('123')).rejects.toThrow()
  await expect(createParentPin('123456789')).rejects.toThrow()
 })
})
