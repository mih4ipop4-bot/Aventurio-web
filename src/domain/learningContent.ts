import type { TracePoint } from './tracing'
export type TraceLesson = { id: string; character: string; label: string; path: ReadonlyArray<TracePoint>; minAge: number; maxAge: number }
export const traceLessons: TraceLesson[] = [
{ id:'trace-L',character:'L',label:'Linie dreaptă și colț',minAge:3,maxAge:6,path:[{x:105,y:55},{x:105,y:245},{x:220,y:245}]},
{ id:'trace-I',character:'I',label:'Sus, jos și o linie',minAge:3,maxAge:6,path:[{x:85,y:65},{x:215,y:65},{x:150,y:65},{x:150,y:245},{x:85,y:245},{x:215,y:245}]},
{ id:'trace-T',character:'T',label:'Linia de sus și coborârea',minAge:4,maxAge:8,path:[{x:65,y:65},{x:235,y:65},{x:150,y:65},{x:150,y:245}]},
{ id:'trace-V',character:'V',label:'Două linii în formă de V',minAge:4,maxAge:9,path:[{x:65,y:65},{x:150,y:245},{x:235,y:65}]},
{ id:'trace-Z',character:'Z',label:'Sus, diagonală și jos',minAge:5,maxAge:10,path:[{x:65,y:65},{x:235,y:65},{x:65,y:245},{x:235,y:245}]},
{ id:'trace-1',character:'1',label:'Cifra unu',minAge:3,maxAge:7,path:[{x:105,y:105},{x:150,y:65},{x:150,y:245}]},
{ id:'trace-7',character:'7',label:'Cifra șapte',minAge:5,maxAge:10,path:[{x:65,y:65},{x:235,y:65},{x:125,y:245}]},
{id:'trace-M',character:'M',label:'Patru mișcări pentru litera M',minAge:11,maxAge:12,path:[{x:55,y:245},{x:55,y:65},{x:150,y:175},{x:245,y:65},{x:245,y:245}]},
{id:'trace-S',character:'S',label:'Curbe în două direcții',minAge:11,maxAge:12,path:[{x:225,y:75},{x:180,y:55},{x:100,y:75},{x:75,y:125},{x:150,y:150},{x:225,y:180},{x:200,y:235},{x:115,y:250},{x:70,y:225}]},
{id:'trace-2',character:'2',label:'Cifra doi, cu linie și diagonală',minAge:11,maxAge:12,path:[{x:75,y:95},{x:110,y:60},{x:190,y:60},{x:225,y:100},{x:210,y:145},{x:75,y:245},{x:230,y:245}]},
{id:'trace-5',character:'5',label:'Cifra cinci, pas cu pas',minAge:11,maxAge:12,path:[{x:220,y:65},{x:95,y:65},{x:90,y:145},{x:185,y:135},{x:225,y:180},{x:205,y:235},{x:100,y:245}]}
]
export const vocabularyCards = [
{id:'cat',ro:'Pisică',en:'Cat',emoji:'🐱',hint:'Un animal care toarce.'},
{id:'dog',ro:'Câine',en:'Dog',emoji:'🐶',hint:'Un prieten credincios.'},
{id:'sun',ro:'Soare',en:'Sun',emoji:'☀️',hint:'Ne încălzește ziua.'},
{id:'tree',ro:'Copac',en:'Tree',emoji:'🌳',hint:'Are rădăcini și frunze.'},
{id:'book',ro:'Carte',en:'Book',emoji:'📚',hint:'O citim ca să învățăm.'},
{id:'apple',ro:'Măr',en:'Apple',emoji:'🍎',hint:'Un fruct roșu sau verde.'}
]
export const learningAgeGroups = [
{id:'all',label:'Toate vârstele',min:3,max:12},
{id:'early',label:'3–4 ani',min:3,max:4},
{id:'preschool',label:'5–6 ani',min:5,max:6},
{id:'primary',label:'7–10 ani',min:7,max:10},
{id:'older',label:'11–12 ani',min:11,max:12}
]
