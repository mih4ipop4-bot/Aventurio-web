import {z} from 'zod'

export const drawingColors=['#e87978','#e7a64e','#67ad91','#719bd1','#9679c4','#453d58'] as const
const DrawingPointSchema=z.object({
 x:z.number().finite().min(0).max(600),
 y:z.number().finite().min(0).max(360)
})
const DrawingStrokeSchema=z.object({
 color:z.enum(drawingColors),
 width:z.number().min(2).max(18),
 points:z.array(DrawingPointSchema).min(1).max(1000)
})
const SavedDrawingSchema=z.object({
 id:z.string().min(1).max(80),
 name:z.string().trim().min(1).max(50),
 strokes:z.array(DrawingStrokeSchema).min(1).max(100)
})
export const SavedDrawingsSchema=z.array(SavedDrawingSchema).max(30).superRefine((projects,context)=>{
 const ids=new Set<string>()
 let pointCount=0
 projects.forEach((project,index)=>{
  if(ids.has(project.id))context.addIssue({code:z.ZodIssueCode.custom,path:[index,'id'],message:'Duplicate drawing id'})
  ids.add(project.id)
  project.strokes.forEach(stroke=>{pointCount+=stroke.points.length})
 })
 if(pointCount>20000)context.addIssue({code:z.ZodIssueCode.custom,message:'Saved drawings exceed the local storage point budget'})
})
export type Stroke=z.infer<typeof DrawingStrokeSchema>
export type SavedDrawing=z.infer<typeof SavedDrawingSchema>
