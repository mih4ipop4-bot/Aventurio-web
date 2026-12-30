import {describe,expect,it} from 'vitest'
import {learningAgeGroups,traceLessons,vocabularyCards} from './learningContent'

describe('learning library',()=>{
 it('offers at least one tracing lesson to every age group',()=>{
  for(const group of learningAgeGroups.filter(item=>item.id!=='all')){
   expect(traceLessons.some(lesson=>lesson.minAge<=group.max&&lesson.maxAge>=group.min)).toBe(true)
  }
 })
 it('provides age-appropriate advanced lessons for older learners',()=>{
  const older=traceLessons.filter(lesson=>lesson.minAge===11&&lesson.maxAge===12)
  expect(older.map(lesson=>lesson.character)).toEqual(expect.arrayContaining(['M','S','2','5']))
 })
 it('includes Romanian and English vocabulary with unique identifiers',()=>{
  expect(vocabularyCards.length).toBeGreaterThanOrEqual(6)
  expect(new Set(vocabularyCards.map(card=>card.id)).size).toBe(vocabularyCards.length)
  expect(vocabularyCards.every(card=>card.ro.length>0&&card.en.length>0)).toBe(true)
 })
})
