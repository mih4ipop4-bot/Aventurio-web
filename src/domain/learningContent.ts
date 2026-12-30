import type {TracePoint} from './tracing'
export type TraceLesson={id:string;character:string;label:string;path:ReadonlyArray<TracePoint>;strokes?:ReadonlyArray<ReadonlyArray<TracePoint>>;minAge:number;maxAge:number}
type XY=ReadonlyArray<number>
const points=(values:ReadonlyArray<ReadonlyArray<number>>):TracePoint[]=>values.map(([x,y])=>({x,y}))
function lesson(character:string,label:string,minAge:number,strokes:ReadonlyArray<ReadonlyArray<ReadonlyArray<number>>>):TraceLesson{
 const converted=strokes.map(points)
 return{id:'trace-'+character,character,label,minAge,maxAge:12,path:converted[0],strokes:converted}
}
const L:[[number,number],[number,number],[number,number]]=[[105,55],[105,245],[220,245]]
const I:XY[]=[[85,65],[215,65],[150,65],[150,245],[85,245],[215,245]]
const T:XY[]=[[65,65],[235,65],[150,65],[150,245]]
const V:XY[]=[[65,65],[150,245],[235,65]]
const Z:XY[]=[[65,65],[235,65],[65,245],[235,245]]
const M:XY[]=[[55,245],[55,65],[150,175],[245,65],[245,245]]
const S:XY[]=[[225,75],[180,55],[120,60],[80,95],[80,125],[115,145],[185,160],[220,190],[205,225],[160,245],[105,240],[70,215]]
const A:XY[]=[[70,245],[150,55],[230,245]]
const O:XY[]=[[150,55],[205,70],[235,115],[240,175],[215,220],[170,245],[120,240],[80,205],[65,150],[80,95],[115,65],[150,55]]
const E:XY[]=[[215,55],[80,55],[80,245],[220,245],[80,150],[190,150]]
const B:XY[]=[[80,245],[80,55],[175,55],[215,80],[220,115],[195,145],[80,150],[180,150],[220,180],[215,220],[175,245],[80,245]]
const C:XY[]=[[220,75],[180,55],[120,60],[80,95],[65,150],[80,205],[120,240],[180,245],[220,225]]
const D:XY[]=[[80,55],[80,245],[165,245],[215,210],[235,150],[215,90],[165,55],[80,55]]
const F:XY[]=[[80,245],[80,55],[220,55],[80,150],[190,150]]
const G:XY[]=[[220,75],[180,55],[120,60],[80,95],[65,150],[80,205],[120,240],[180,245],[220,220],[220,160],[160,160]]
const H:XY[]=[[75,55],[75,245],[225,55],[225,245],[75,150],[225,150]]
const J:XY[]=[[80,55],[220,55],[220,190],[190,235],[120,245],[80,215]]
const K:XY[]=[[80,55],[80,245],[220,55],[80,150],[225,245]]
const N:XY[]=[[75,245],[75,55],[225,245],[225,55]]
const P:XY[]=[[80,245],[80,55],[180,55],[220,85],[220,125],[180,150],[80,150]]
const Q:XY[]=[[150,55],[205,70],[235,115],[240,175],[215,220],[170,245],[120,240],[80,205],[65,150],[80,95],[115,65],[150,55]]
const R:XY[]=[[80,245],[80,55],[180,55],[220,85],[220,125],[180,150],[80,150],[150,150],[225,245]]
const U:XY[]=[[75,55],[75,190],[100,235],[150,245],[200,235],[225,190],[225,55]]
const W:XY[]=[[55,55],[95,245],[150,155],[205,245],[245,55]]
const X1:XY[]=[[75,55],[225,245]]
const X2:XY[]=[[225,55],[75,245]]
const Y1:XY[]=[[75,55],[150,150],[225,55]]
const Y2:XY[]=[[150,150],[150,245]]
const num0:XY[]=[[150,55],[205,75],[230,125],[230,180],[205,230],[150,245],[95,230],[70,180],[70,125],[95,75],[150,55]]
const num1:XY[]=[[105,105],[150,65],[150,245]]
const num2:XY[]=[[75,95],[110,60],[190,60],[225,100],[210,145],[75,245],[230,245]]
const num3:XY[]=[[75,75],[155,60],[220,100],[180,145],[125,145],[185,145],[225,190],[195,235],[105,245],[70,220]]
const num4:XY[]=[[185,245],[185,55],[65,175],[235,175]]
const num5:XY[]=[[220,65],[95,65],[90,145],[185,135],[225,180],[205,235],[100,245]]
const num6:XY[]=[[205,65],[130,65],[80,120],[75,195],[120,240],[190,240],[225,200],[205,155],[155,145],[95,170]]
const num7:XY[]=[[65,65],[235,65],[125,245]]
const num8:XY[]=[[150,150],[95,135],[75,100],[100,65],[150,55],[200,65],[225,100],[205,135],[150,150],[95,165],[75,200],[100,235],[150,245],[200,235],[225,200],[205,165],[150,150]]
const num9:XY[]=[[205,145],[155,155],[105,145],[75,110],[90,70],[145,55],[200,75],[225,125],[215,200],[160,245]]
export const traceLessons:TraceLesson[]=[
 lesson('L','Linie dreaptă și colț',3,[L]),
 lesson('I','Linii orizontale și verticale',3,[I]),
 lesson('1','Cifra unu',3,[num1]),
 lesson('T','Linia de sus și coborârea',4,[T]),
 lesson('V','Două linii în formă de V',4,[V]),
 lesson('A','Litera A și bara din mijloc',5,[A,[[100,170],[200,170]]]),
 lesson('O','Un cerc oval',5,[O]),
 lesson('2','Cifra doi',5,[num2]),
 lesson('3','Cifra trei',5,[num3]),
 lesson('4','Cifra patru',5,[num4]),
 lesson('5','Cifra cinci',5,[num5]),
 lesson('7','Cifra șapte',5,[num7]),
 lesson('Z','Sus, diagonală și jos',6,[Z]),
 lesson('M','Patru mișcări pentru litera M',7,[M]),
 lesson('B','Litera B cu două bucle',7,[[[80,55],[80,245]],[[80,55],[175,55],[215,80],[220,115],[195,145],[80,150]],[[80,150],[180,150],[220,180],[215,220],[175,245],[80,245]]]),
 lesson('C','Litera C curbată',7,[C]),
 lesson('D','Litera D cu arc',7,[[[80,55],[80,245]],[[80,55],[165,55],[215,90],[235,150],[215,210],[165,245],[80,245]]]),
 lesson('E','Litera E cu trei brațe',7,[[[80,55],[80,245],[220,245]],[[80,150],[190,150]],[[80,55],[220,55]]]),
 lesson('F','Litera F cu două brațe',7,[[[80,245],[80,55],[220,55]],[[80,150],[190,150]]]),
 lesson('G','Litera G cu deschidere',7,[G]),
 lesson('H','Două verticale și o bară',7,[[[75,55],[75,245]],[[225,55],[225,245]],[[75,150],[225,150]]]),
 lesson('J','Litera J cu cârlig',7,[J]),
 lesson('K','Litera K cu diagonale',7,[[[80,55],[80,245]],[[220,55],[80,150],[225,245]]]),
 lesson('N','Două verticale și o diagonală',7,[N]),
 lesson('P','Litera P cu buclă',7,[P]),
 lesson('Q','Litera Q și codiță',7,[Q,[[165,185],[235,255]]]),
 lesson('R','Litera R cu picior',7,[R]),
 lesson('S','Curbe în două direcții',7,[S]),
 lesson('Ș','Litera S cu virgulă',8,[S,[[165,255],[150,285]]]),
 lesson('U','Litera U',7,[U]),
 lesson('W','Litera W',8,[W]),
 lesson('X','Două diagonale',8,[X1,X2]),
 lesson('Y','Două brațe și o coadă',8,[Y1,Y2]),
 lesson('Ă','Litera A cu breve',8,[A,[[100,170],[200,170]],[[115,35],[150,20],[185,35]]]),
 lesson('Â','Litera A cu circumflex',8,[A,[[100,170],[200,170]],[[115,38],[150,15],[185,38]]]),
 lesson('Î','Litera I cu circumflex',8,[I,[[115,38],[150,15],[185,38]]]),
 lesson('Ț','Litera T cu virgulă',8,[T,[[165,255],[150,285]]]),
 lesson('0','Cifra zero',5,[num0]),
 lesson('6','Cifra șase',6,[num6]),
 lesson('8','Cifra opt',6,[num8]),
 lesson('9','Cifra nouă',6,[num9])
]
export const vocabularyCards=[
{id:'cat',ro:'Pisică',en:'Cat',emoji:'🐱',hint:'Un animal care toarce.'},
{id:'dog',ro:'Câine',en:'Dog',emoji:'🐶',hint:'Un prieten credincios.'},
{id:'sun',ro:'Soare',en:'Sun',emoji:'☀️',hint:'Ne încălzește ziua.'},
{id:'tree',ro:'Copac',en:'Tree',emoji:'🌳',hint:'Are rădăcini și frunze.'},
{id:'book',ro:'Carte',en:'Book',emoji:'📚',hint:'O citim ca să învățăm.'},
{id:'apple',ro:'Măr',en:'Apple',emoji:'🍎',hint:'Un fruct roșu sau verde.'},
{id:'water',ro:'Apă',en:'Water',emoji:'💧',hint:'O bem în fiecare zi.'},
{id:'house',ro:'Casă',en:'House',emoji:'🏠',hint:'Aici locuiește familia.'},
{id:'flower',ro:'Floare',en:'Flower',emoji:'🌷',hint:'Crește în grădină.'},
{id:'bird',ro:'Pasăre',en:'Bird',emoji:'🐦',hint:'Are aripi și poate zbura.'},
{id:'school',ro:'Școală',en:'School',emoji:'🏫',hint:'Aici învățăm lucruri noi.'},
{id:'friend',ro:'Prieten',en:'Friend',emoji:'🧑‍🤝‍🧑',hint:'Ne jucăm și ne ajutăm.'}
]
export const learningAgeGroups=[
{id:'all',label:'Toate vârstele',min:3,max:12},
{id:'early',label:'3–4 ani',min:3,max:4},
{id:'preschool',label:'5–6 ani',min:5,max:6},
{id:'primary',label:'7–10 ani',min:7,max:10},
{id:'older',label:'11–12 ani',min:11,max:12}
]
