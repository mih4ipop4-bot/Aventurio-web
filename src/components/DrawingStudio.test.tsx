import {beforeEach,describe,expect,it} from 'vitest'
import {fireEvent,render,screen,waitFor} from '@testing-library/react'
import {DrawingStudio} from './DrawingStudio'
import '../i18n'
import {SavedDrawingsSchema} from '../domain/drawingProjects'
beforeEach(()=>localStorage.clear())
describe('local drawing projects',()=>{
 it('saves, reopens and deletes a named drawing locally',async()=>{
  render(<DrawingStudio/>)
  const canvas=screen.getByRole('img',{name:/planșă de desen/i})
  Object.defineProperty(canvas,'getBoundingClientRect',{configurable:true,value:()=>({left:0,top:0,width:600,height:360,right:600,bottom:360,x:0,y:0,toJSON:()=>({})})})
  Object.defineProperty(canvas,'setPointerCapture',{configurable:true,value:()=>{}})
  fireEvent.pointerDown(canvas,{clientX:20,clientY:20,pointerId:1})
  fireEvent.pointerMove(canvas,{clientX:80,clientY:70,pointerId:1})
  fireEvent.pointerUp(canvas,{pointerId:1})
  await waitFor(()=>expect(canvas.querySelector('polyline')).not.toBeNull())
  fireEvent.change(screen.getByLabelText('Numele desenului'),{target:{value:'Prima mea floare'}})
  fireEvent.click(screen.getByRole('button',{name:'Salvează proiectul'}))
  expect(JSON.parse(localStorage.getItem('aventurio-drawing-projects-v1')??'[]')).toHaveLength(1)
  fireEvent.click(screen.getByRole('button',{name:'Curăță planșa'}))
  expect(canvas.querySelector('polyline')).toBeNull()
  fireEvent.click(screen.getByRole('button',{name:'Deschide'}))
  expect(canvas.querySelector('polyline')).not.toBeNull()
  fireEvent.click(screen.getByRole('button',{name:'Șterge'}))
  expect(JSON.parse(localStorage.getItem('aventurio-drawing-projects-v1')??'[]')).toHaveLength(0)
 })
 it('ignores malformed saved drawing data',async()=>{
  localStorage.setItem('aventurio-drawing-projects-v1',JSON.stringify([{id:'bad',name:'Bad',strokes:[{color:'red',width:4,points:[{x:9999,y:2}]}]}]))
  render(<DrawingStudio/>)
  expect(await screen.findByRole('alert')).toHaveTextContent(/Unele desene salvate/)
  expect(screen.queryByRole('button',{name:'Deschide'})).not.toBeInTheDocument()
 })
 it('validates geometry, palette, project count and total point budgets',()=>{
  const valid={id:'drawing-1',name:'Floare',strokes:[{color:'#e87978',width:6,points:[{x:20,y:30}]}]}
  expect(SavedDrawingsSchema.safeParse([valid]).success).toBe(true)
  expect(SavedDrawingsSchema.safeParse([{...valid,strokes:[{...valid.strokes[0],points:[{x:601,y:30}]}]}]).success).toBe(false)
  expect(SavedDrawingsSchema.safeParse([{...valid,strokes:[{...valid.strokes[0],color:'#ff0000'}]}]).success).toBe(false)
  const heavy=Array.from({length:21},(_,index)=>({id:'drawing-'+index,name:'Sketch',strokes:[{color:'#e87978',width:4,points:Array.from({length:1000},()=>({x:10,y:10}))}]}))
  expect(SavedDrawingsSchema.safeParse(heavy).success).toBe(false)
  expect(SavedDrawingsSchema.safeParse(Array.from({length:31},(_,index)=>({...valid,id:'drawing-'+index}))).success).toBe(false)
 })
})
