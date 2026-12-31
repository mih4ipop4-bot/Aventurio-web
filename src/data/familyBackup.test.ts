import {afterEach,beforeEach,describe,expect,it,vi} from 'vitest'
import {db} from './db'
import {profileRepository} from './profileRepository'
import {progressRepository} from './progressRepository'
import {settingsRepository} from './settingsRepository'
import {createFamilyBackup,parseFamilyBackup,restoreFamilyBackup} from './familyBackup'
const stamp='2026-12-30T12:00:00.000Z'
const child={id:'child-new',name:'David',age:4,avatar:'🦊',createdAt:stamp,updatedAt:stamp}
const backupSettings={language:'ro',soundEnabled:true,voiceEnabled:true,reducedMotion:false,dailyLimitMinutes:60}
const validBackup={format:'aventurio-family-backup',version:1,exportedAt:stamp,profiles:[child],progress:[{id:'child-new:reading',profileId:'child-new',activityId:'reading',completed:true,score:80,updatedAt:stamp}],settings:backupSettings}
beforeEach(async()=>{await db.profiles.clear();await db.progress.clear();await db.settings.clear()})
afterEach(async()=>{vi.restoreAllMocks();await db.profiles.clear();await db.progress.clear();await db.settings.clear()})
describe('offline family backup',()=>{
 it('exports profiles, progress and settings without exporting the parent PIN',async()=>{
  await profileRepository.save(child)
  await progressRepository.recordCompletion('child-new','adventure-mission-forest-colours',100)
  await settingsRepository.save({language:'en',soundEnabled:false,voiceEnabled:true,reducedMotion:true,dailyLimitMinutes:45,parentPinHash:'secret-hash',parentPinSalt:'secret-salt'})
  const backup=await createFamilyBackup()
  expect(backup.format).toBe('aventurio-family-backup')
  expect(backup.profiles).toHaveLength(1)
  expect(backup.progress).toHaveLength(1)
  expect(backup.settings.language).toBe('en')
  expect(backup.settings).not.toHaveProperty('parentPinHash')
  expect(backup.settings).not.toHaveProperty('parentPinSalt')
 })
 it('rejects progress entries that reference a missing profile',()=>{
  expect(()=>parseFamilyBackup({...validBackup,profiles:[],progress:[{id:'missing:activity',profileId:'missing',activityId:'activity',completed:true,score:100,updatedAt:stamp}]})).toThrow()
 })
 it('rejects duplicate profile identifiers',()=>{
  expect(()=>parseFamilyBackup({...validBackup,profiles:[child,{...child,name:'Duplicate'}]})).toThrow()
 })
 it('rejects duplicate progress identifiers even when their payloads differ',()=>{
  const duplicate={...validBackup.progress[0],score:95}
  expect(()=>parseFamilyBackup({...validBackup,progress:[validBackup.progress[0],duplicate]})).toThrow()
 })
 it('rejects unsupported backup format, version and invalid export timestamp',()=>{
  expect(()=>parseFamilyBackup({...validBackup,format:'other-backup'})).toThrow()
  expect(()=>parseFamilyBackup({...validBackup,version:2})).toThrow()
  expect(()=>parseFamilyBackup({...validBackup,exportedAt:'not-a-date'})).toThrow()
 })
 it('replaces local records atomically and preserves the current device PIN',async()=>{
  await profileRepository.save({...child,id:'old-child',name:'Old'})
  await progressRepository.recordCompletion('old-child','memory-match',100)
  await settingsRepository.save({language:'ro',soundEnabled:true,voiceEnabled:true,reducedMotion:false,dailyLimitMinutes:60,parentPinHash:'local-hash',parentPinSalt:'local-salt'})
  const backup={format:'aventurio-family-backup',version:1,exportedAt:stamp,profiles:[child],progress:[{id:'child-new:adventure-mission-forest-colours',profileId:'child-new',activityId:'adventure-mission-forest-colours',completed:true,score:85,updatedAt:stamp}],settings:{language:'en',soundEnabled:false,voiceEnabled:false,reducedMotion:true,dailyLimitMinutes:30}}
  const result=await restoreFamilyBackup(backup)
  expect(result).toEqual({profileCount:1,activityCount:1})
  expect((await profileRepository.list()).map(profile=>profile.id)).toEqual(['child-new'])
  expect((await progressRepository.listForProfile('child-new'))[0].score).toBe(85)
  const settings=await settingsRepository.get()
  expect(settings.language).toBe('en')
  expect(settings.parentPinHash).toBe('local-hash')
  expect(settings.parentPinSalt).toBe('local-salt')
 })
 it('rolls back every existing record if writing restored progress fails',async()=>{
  await profileRepository.save({...child,id:'existing-child',name:'Existing'})
  await progressRepository.recordCompletion('existing-child','existing-activity',70)
  await settingsRepository.save({language:'ro',soundEnabled:true,voiceEnabled:true,reducedMotion:false,dailyLimitMinutes:60,parentPinHash:'local-hash',parentPinSalt:'local-salt'})
  const backup={format:'aventurio-family-backup',version:1,exportedAt:stamp,profiles:[child],progress:[{id:'child-new:adventure-mission-forest-colours',profileId:'child-new',activityId:'adventure-mission-forest-colours',completed:true,score:85,updatedAt:stamp}],settings:{language:'en',soundEnabled:false,voiceEnabled:false,reducedMotion:true,dailyLimitMinutes:30}}
  const failedWrite=vi.spyOn(db.progress,'bulkAdd').mockRejectedValue(new Error('simulated progress write failure'))
  await expect(restoreFamilyBackup(backup)).rejects.toThrow('simulated progress write failure')
  failedWrite.mockRestore()
  expect((await profileRepository.list()).map(profile=>profile.id)).toEqual(['existing-child'])
  expect((await progressRepository.listForProfile('existing-child'))).toHaveLength(1)
  expect(await progressRepository.listForProfile('child-new')).toHaveLength(0)
  const settings=await settingsRepository.get()
  expect(settings.language).toBe('ro')
  expect(settings.parentPinHash).toBe('local-hash')
  expect(settings.parentPinSalt).toBe('local-salt')
 })
 it('rejects oversized identifiers and inconsistent progress keys',()=>{
  const valid={...validBackup,progress:[{id:'wrong-key',profileId:'child-new',activityId:'reading',completed:true,score:80,updatedAt:stamp}]}
  expect(()=>parseFamilyBackup(valid)).toThrow()
  expect(()=>parseFamilyBackup({...valid,progress:[],profiles:[{...child,id:'x'.repeat(129)}]})).toThrow()
  expect(()=>parseFamilyBackup({...valid,progress:[],profiles:[{...child,avatar:'🌟'.repeat(20)}]})).toThrow()
  expect(()=>parseFamilyBackup({...valid,progress:[{id:'child-new:'+('a'.repeat(161)),profileId:'child-new',activityId:'a'.repeat(161),completed:true,score:80,updatedAt:stamp}]})).toThrow()
 })
})
