import {beforeEach,describe,expect,it} from 'vitest'
import {fireEvent,render,screen,waitFor} from '@testing-library/react'
import {DrawingStudio} from './DrawingStudio'
import '../i18n'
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
})
