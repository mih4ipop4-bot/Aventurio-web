import {describe,expect,it} from 'vitest'
import {formatActivityDate,getActivityPresentation,starsForScore} from './progressPresentation'
describe('parent progress presentation',()=>{
 it('uses friendly Romanian and English labels for common activities',()=>{
  expect(getActivityPresentation('memory-match','ro')).toEqual({title:'Joc de memorie',category:'Jocuri'})
  expect(getActivityPresentation('memory-match','en')).toEqual({title:'Memory game',category:'Games'})\n  expect(getActivityPresentation('mini-memory-3-4','ro').title).toBe('Memorie Mini (4 cărți)')\n  expect(getActivityPresentation('forest-patterns-5-6','en').title).toBe('Forest Patterns')\n  expect(getActivityPresentation('ro-letters-tracing-5-6','ro').title).toBe('Trasarea Literelor Românești')
  expect(getActivityPresentation('discovery-primary-science','ro').title).toBe('Descoperire: știință')
  expect(getActivityPresentation('practice-older-math','en').title).toBe('Mathematics practice')
 })
 it('does not expose internal identifiers for newer activity families',()=>{
  expect(getActivityPresentation('adventure-mission-forest-colours','ro').title).toBe('Misiune de explorare')
  expect(getActivityPresentation('story-adventure-kind-forest','en').category).toBe('Stories')
  expect(getActivityPresentation('creative-primary-comic','en').title).toBe('Creative mission')
  expect(getActivityPresentation('curriculum-early-level-1','ro').category).toBe('Învățare')
 })
 it('converts completion scores into meaningful star rewards',()=>{
  expect([0,45,70,89,90,100].map(starsForScore)).toEqual([0,1,2,2,3,3])
 })
 it('formats valid dates and safely handles invalid dates',()=>{
  expect(formatActivityDate('not-a-date','ro')).toBe('')
  expect(formatActivityDate('2026-12-30T12:00:00.000Z','en')).not.toBe('')
 })
})
