export type ProgressLanguage='ro'|'en'
export type ActivityPresentation={title:string;category:string}
const fixedLabels:Record<string,{ro:ActivityPresentation;en:ActivityPresentation}>={
'color-hunt-3-4':{ro:{title:'Vânătoarea de Culori',category:'Învățare'},en:{title:'Color Hunt',category:'Learning'}},
'magic-shapes-3-4':{ro:{title:'Formele Fermecate',category:'Învățare'},en:{title:'Magic Shapes',category:'Learning'}},
'number-train-3-4':{ro:{title:'Trenulețul Cifrelor',category:'Învățare'},en:{title:'Number Train',category:'Learning'}},
'first-letter-5-6':{ro:{title:'Cu ce literă începe?',category:'Învățare'},en:{title:'First Letter Match',category:'Learning'}},
'classic-memory-bilingual-5-6':{ro:{title:'Memorie bilingvă',category:'Jocuri'},en:{title:'Bilingual Memory',category:'Games'}},
'times-table-7-10':{ro:{title:'Provocarea Înmulțirii',category:'Învățare'},en:{title:'Times Table Sprint',category:'Learning'}},
'romania-map-7-10':{ro:{title:'Harta României',category:'Învățare'},en:{title:'Romania Explorer',category:'Learning'}},
'solar-system-7-10':{ro:{title:'Sistemul Solar',category:'Învățare'},en:{title:'Solar System Builder',category:'Learning'}},
'animal-sounds-3-4':{ro:{title:'Sunetele Animalelor',category:'Învățare'},en:{title:'Animal Sounds',category:'Learning'}},
'odd-one-out-3-4':{ro:{title:'Ce nu se potrivește?',category:'Jocuri'},en:{title:'Odd One Out',category:'Games'}},
'clap-syllables-5-6':{ro:{title:'Desparte în silabe',category:'Învățare'},en:{title:'Clap the Syllables',category:'Learning'}},
'abacus-math-5-6':{ro:{title:'Adunări pe Degete & Abac',category:'Învățare'},en:{title:'Abacus Math',category:'Learning'}},
'telling-time-5-6':{ro:{title:'Ceasul Poveștilor',category:'Învățare'},en:{title:'Telling Time',category:'Learning'}},
'hedgehog-leaf-3-4':{ro:{title:'Ariciul care și-a pierdut frunza',category:'Povești'},en:{title:"The Hedgehog's Leaf",category:'Stories'}},
'maya-bee-5-6':{ro:{title:'Aventura lui Albinuța Maya',category:'Povești'},en:{title:'Maya the Little Bee',category:'Stories'}},
'who-made-sun-3-4':{ro:{title:'Cine a făcut soarele și florile?',category:'Colțul credinței'},en:{title:'Who Made the Sun?',category:'Faith corner'}},
'kindness-shared-5-6':{ro:{title:'Bunătatea se Împarte',category:'Colțul credinței'},en:{title:'Kindness Is Shared',category:'Faith corner'}},
'bridge-of-numbers-5-6':{ro:{title:'Misiunea: Podul Cifrelor',category:'Aventuri'},en:{title:'Mission: Bridge of Numbers',category:'Adventures'}},
'finger-paint-rainbow-3-4':{ro:{title:'Pictură cu Degetul: Curcubeul',category:'Atelier creativ'},en:{title:'Finger Paint: Rainbow',category:'Creative studio'}},
'house-from-shapes-5-6':{ro:{title:'Construiește o Casă din Forme',category:'Atelier creativ'},en:{title:'Build a House from Shapes',category:'Creative studio'}},
'fraction-pizza-7-10':{ro:{title:'Pizza Fracțiilor',category:'Învățare'},en:{title:'Fraction Pizza',category:'Learning'}},
'kids-sudoku-7-10':{ro:{title:'Sudoku pentru Copii',category:'Jocuri'},en:{title:'Kids Sudoku',category:'Games'}},
'logic-scale-7-10':{ro:{title:'Balanța Logică',category:'Jocuri'},en:{title:'Logic Scale',category:'Games'}},
'sower-parable-7-10':{ro:{title:'Pilda Semănătorului',category:'Colțul credinței'},en:{title:'The Parable of the Sower',category:'Faith corner'}},
'cave-expedition-7-10':{ro:{title:'Expediția în Peșteră',category:'Povești'},en:{title:'The Cave Expedition',category:'Stories'}},
'castle-enigma-7-10':{ro:{title:'Misiunea: Enigma Castelului',category:'Aventuri'},en:{title:'Mission: Castle Enigma',category:'Adventures'}},
'word-detective-grid-7-10':{ro:{title:'Detectivul de Cuvinte',category:'Învățare'},en:{title:'Word Detective',category:'Learning'}},
'reading-carpathians-7-10':{ro:{title:'Atelierul de Citire: animale din Carpați',category:'Învățare'},en:{title:'Reading Workshop: Carpathian Animals',category:'Learning'}},
'states-of-matter-7-10':{ro:{title:'Laboratorul Stărilor de Agregare',category:'Învățare'},en:{title:'States of Matter Lab',category:'Learning'}},
'spaceship-design-7-10':{ro:{title:'Designul unei Nave Spațiale',category:'Atelier creativ'},en:{title:'Spaceship Design',category:'Creative studio'}},
'percent-quest-11-12':{ro:{title:'Calculatorul de Procente & Reduceri',category:'Învățare'},en:{title:'Percent Quest',category:'Learning'}},
'blueprint-math-11-12':{ro:{title:'Arhitectul: Arie și Perimetru',category:'Învățare'},en:{title:'Blueprint Math',category:'Learning'}},
'grammar-arena-11-12':{ro:{title:'Gramatica în Acțiune',category:'Învățare'},en:{title:'Grammar Arena',category:'Learning'}},
'circuit-sandbox-11-12':{ro:{title:'Circuitul Electric Simplu',category:'Învățare'},en:{title:'Circuit Sandbox',category:'Learning'}},
'world-capitals-11-12':{ro:{title:'Continentele și Capitalele',category:'Învățare'},en:{title:'World Capitals Challenge',category:'Learning'}},
'logic-blocks-11-12':{ro:{title:'Algoritmi fără Cod',category:'Învățare'},en:{title:'Logic Blocks',category:'Learning'}},
'eco-station-2040-11-12':{ro:{title:'Misiunea: Stația Ecologică 2040',category:'Aventuri'},en:{title:'Mission: Eco Station 2040',category:'Adventures'}},
'bilingual-crossword-11-12':{ro:{title:'Cuvinte Încrucișate Bilingve',category:'Jocuri'},en:{title:'Bilingual Crossword',category:'Games'}},
'caesar-cipher-11-12':{ro:{title:'Criptogramă Simplă (Cifrul lui Cezar)',category:'Jocuri'},en:{title:'Simple Cryptogram (Caesar Cipher)',category:'Games'}},
'misinformation-detectives-11-12':{ro:{title:'Detectivii Dezinformării',category:'Povești'},en:{title:'Misinformation Detectives',category:'Stories'}},
'planet-poster-11-12':{ro:{title:'Posterul Planetei Mele',category:'Atelier creativ'},en:{title:'My Planet Poster',category:'Creative studio'}},
'choices-responsibility-11-12':{ro:{title:'Alegeri și Responsabilitate',category:'Colțul credinței'},en:{title:'Choices and Responsibility',category:'Faith corner'}},
'civic-magic-words-3-4':{ro:{title:'Cuvintele magice',category:'Micii Cetățeni'},en:{title:'Magic Words',category:'Little Citizens'}},
'civic-sharing-3-4':{ro:{title:'Împărțim și ne jucăm',category:'Micii Cetățeni'},en:{title:'Sharing Time',category:'Little Citizens'}},
'civic-helpers-3-4':{ro:{title:'Cine ne ajută în oraș?',category:'Micii Cetățeni'},en:{title:'Community Helpers',category:'Little Citizens'}},
'civic-safe-crossing-5-6':{ro:{title:'Semaforul și trecerea',category:'Micii Cetățeni'},en:{title:'Safe Crossing',category:'Little Citizens'}},
'civic-recycling-5-6':{ro:{title:'Reciclăm împreună',category:'Micii Cetățeni'},en:{title:'Sort the Recycling',category:'Little Citizens'}},
'civic-good-friend-5-6':{ro:{title:'Prietenul bun',category:'Micii Cetățeni'},en:{title:'Good Friend Quiz',category:'Little Citizens'}},
'civic-class-rules-7-10':{ro:{title:'Constituția clasei',category:'Micii Cetățeni'},en:{title:'Classroom Rules Builder',category:'Little Citizens'}},
'civic-rights-duties-7-10':{ro:{title:'Drepturi și responsabilități',category:'Micii Cetățeni'},en:{title:'Rights & Duties',category:'Little Citizens'}},
'civic-junior-mayor-7-10':{ro:{title:'Simulare: Micii Primari',category:'Micii Cetățeni'},en:{title:'Junior Mayor',category:'Little Citizens'}},
'civic-emergency-112-7-10':{ro:{title:'Urgențe și 112',category:'Micii Cetățeni'},en:{title:'Emergency Helper',category:'Little Citizens'}},
'civic-voting-11-12':{ro:{title:'Cum funcționează votul și decizia de grup',category:'Micii Cetățeni'},en:{title:'How Decisions Work',category:'Little Citizens'}},
'civic-digital-citizen-11-12':{ro:{title:'Cetățenie digitală',category:'Micii Cetățeni'},en:{title:'Digital Citizen',category:'Little Citizens'}},
'civic-volunteering-11-12':{ro:{title:'Voluntariat și buget participativ',category:'Micii Cetățeni'},en:{title:'Volunteering & Participatory Budget',category:'Little Citizens'}},
'memory-match':{ro:{title:'Joc de memorie',category:'Jocuri'},en:{title:'Memory game',category:'Games'}},\n'mini-memory-3-4':{ro:{title:'Memorie Mini (4 cărți)',category:'Jocuri'},en:{title:'Mini Memory (4 cards)',category:'Games'}},\n'forest-patterns-5-6':{ro:{title:'Tipare de Pădure',category:'Jocuri'},en:{title:'Forest Patterns',category:'Games'}},\n'ro-letters-tracing-5-6':{ro:{title:'Trasarea Literelor Românești',category:'Învățare'},en:{title:'Romanian Letter Tracing',category:'Learning'}},
'pattern-sequence':{ro:{title:'Recunoașterea tiparelor',category:'Jocuri'},en:{title:'Pattern recognition',category:'Games'}},
'logic-quiz-basic':{ro:{title:'Provocare de logică',category:'Jocuri'},en:{title:'Logic challenge',category:'Games'}},
'reading-comprehension-basic':{ro:{title:'Înțelegerea textului',category:'Învățare'},en:{title:'Reading comprehension',category:'Learning'}},
'math-add-subtract-basic':{ro:{title:'Adunare și scădere',category:'Învățare'},en:{title:'Addition and subtraction',category:'Learning'}},
'story-glowing-seed':{ro:{title:'Misterul seminței strălucitoare',category:'Povești'},en:{title:'The glowing seed mystery',category:'Stories'}}
}
export function getActivityPresentation(activityId:string,language:string):ActivityPresentation{
 const lang:ProgressLanguage=language.startsWith('en')?'en':'ro'
 const fixed=fixedLabels[activityId]
 if(fixed)return fixed[lang]
 if(activityId.startsWith('civic-offline-missions-'))return lang==='ro'?{title:'Misiuni offline civice',category:'Micii Cetățeni'}:{title:'Civic offline missions',category:'Little Citizens'}
 if(activityId.startsWith('daily-adventure-'))return lang==='ro'?{title:'Aventura Zilnică',category:'Aventuri'}:{title:'Daily Adventure',category:'Adventures'}
 if(activityId.startsWith('adventure-mission-'))return lang==='ro'?{title:'Misiune de explorare',category:'Aventuri'}:{title:'Exploration mission',category:'Adventures'}
 if(activityId.startsWith('adventure-'))return lang==='ro'?{title:'Misiune de aventură',category:'Aventuri'}:{title:'Adventure mission',category:'Adventures'}
 if(activityId.startsWith('story-adventure-'))return lang==='ro'?{title:'Poveste cu alegeri',category:'Povești'}:{title:'Choose-your-path story',category:'Stories'}
 if(activityId.startsWith('story-'))return lang==='ro'?{title:'Poveste interactivă',category:'Povești'}:{title:'Interactive story',category:'Stories'}
 if(activityId.startsWith('faith-'))return lang==='ro'?{title:activityId==='faith-prayer'?'Rugăciunea zilei':'Faptă bună',category:'Colțul credinței'}:{title:activityId==='faith-prayer'?'Prayer of the day':'Kind deed',category:'Faith corner'}
 if(activityId.startsWith('creative-'))return lang==='ro'?{title:'Misiune creativă',category:'Atelier creativ'}:{title:'Creative mission',category:'Creative studio'}
 if(activityId.startsWith('curriculum-'))return lang==='ro'?{title:'Nivel de învățare',category:'Învățare'}:{title:'Learning level',category:'Learning'}
 if(activityId.startsWith('discovery-'))return lang==='ro'?{title:activityId.endsWith('science')?'Descoperire: știință':'Descoperire: geografie',category:'Învățare'}:{title:activityId.endsWith('science')?'Discovery: science':'Discovery: geography',category:'Learning'}
 if(activityId.startsWith('practice-'))return lang==='ro'?{title:activityId.endsWith('math')?'Exercițiu de matematică':'Exercițiu de citire',category:'Învățare'}:{title:activityId.endsWith('math')?'Mathematics practice':'Reading practice',category:'Learning'}
 return lang==='ro'?{title:'Activitate încheiată',category:'Altele'}:{title:'Completed activity',category:'Other'}
}
export function starsForScore(score:number):number{
 if(score>=90)return 3
 if(score>=70)return 2
 if(score>0)return 1
 return 0
}
export function formatActivityDate(value:string,language:string):string{
 const date=new Date(value)
 if(Number.isNaN(date.getTime()))return ''
 return new Intl.DateTimeFormat(language.startsWith('en')?'en-US':'ro-RO',{day:'numeric',month:'short'}).format(date)
}
