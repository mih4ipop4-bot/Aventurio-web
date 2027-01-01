import {describe,expect,it} from 'vitest'
import {learningAgeGroups,traceLessons,vocabularyCards} from './learningContent'

describe('learning library',()=>{
 it('offers at least one tracing lesson to every age group',()=>{
  for(const group of learningAgeGroups.filter(item=>item.id!=='all')){
   expect(traceLessons.some(lesson=>lesson.minAge<=group.max&&lesson.maxAge>=group.min)).toBe(true)
  }
 })
 it('makes all 31 Romanian letters available to learners aged 5-6',()=>{\n  const preschool=traceLessons.filter(lesson=>lesson.minAge<=6&&lesson.maxAge>=5).map(lesson=>lesson.character)\n  expect(preschool).toEqual(expect.arrayContaining('AĂÂBCDEFGHIÎJKLMNOPQRSȘTȚUVWXYZ'.split('')))\n })\n it('provides age-appropriate advanced lessons for older learners',()=>{
  const older=traceLessons.filter(lesson=>lesson.minAge<=12&&lesson.maxAge>=11)
  expect(older.map(lesson=>lesson.character)).toEqual(expect.arrayContaining(['M','S','2','5']))
 })
 it('covers the full Romanian alphabet and digits zero through nine',()=>{
  const alphabet='AĂÂBCDEFGHIÎJKLMNOPQRSȘTȚUVWXYZ'.split('')
  const characters=traceLessons.map(lesson=>lesson.character)
  expect(characters).toEqual(expect.arrayContaining(alphabet))
  expect(characters).toEqual(expect.arrayContaining(['0','1','2','3','4','5','6','7','8','9']))
 })
 it('models Romanian diacritics as separate validated strokes',()=>{
  for(const character of ['Ă','Â','Î','Ș','Ț']){
   const lesson=traceLessons.find(item=>item.character===character)
   expect(lesson?.strokes?.length).toBeGreaterThan(1)
  }
 })
 it('includes Romanian and English vocabulary with unique identifiers',()=>{
  expect(vocabularyCards.length).toBeGreaterThanOrEqual(6)
  expect(new Set(vocabularyCards.map(card=>card.id)).size).toBe(vocabularyCards.length)
  expect(vocabularyCards.every(card=>card.ro.length>0&&card.en.length>0)).toBe(true)
 })
})
