export type CurriculumQuestion = { promptRo: string; promptEn: string; optionsRo: string[]; optionsEn: string[]; answer: number; explanationRo: string; explanationEn: string; kind?: 'choice'|'true-false'|'sequence'|'matching'|'word'|'numeric'; sequenceAnswer?: number[]; matchingPairsRo?: [string,string][]; matchingPairsEn?: [string,string][]; matchingOrder?: number[]; wordLettersRo?: string[]; wordLettersEn?: string[]; wordAnswerRo?: string; wordAnswerEn?: string; numericAnswer?: number }
export type CurriculumLevel = { id: string; titleRo: string; titleEn: string; subjectRo: string; subjectEn: string; icon: string; questions: CurriculumQuestion[] }
export type CurriculumTrack = { id: 'early'|'preschool'|'primary'|'older'; ageRo: string; ageEn: string; minAge: number; maxAge: number; levels: CurriculumLevel[] }
const q=(promptRo:string,promptEn:string,optionsRo:string[],optionsEn:string[],answer:number,explanationRo:string,explanationEn:string,kind:CurriculumQuestion['kind']='choice',sequenceAnswer?:number[]):CurriculumQuestion=>({promptRo,promptEn,optionsRo,optionsEn,answer,explanationRo,explanationEn,kind,sequenceAnswer})
const tf=(ro:string,en:string,correct:boolean,explRo:string,explEn:string):CurriculumQuestion=>q(ro,en,['Adevărat','Fals'],['True','False'],correct?0:1,explRo,explEn,'true-false')
const seq=(ro:string,en:string,optionsRo:string[],optionsEn:string[],order:number[],explRo:string,explEn:string):CurriculumQuestion=>q(ro,en,optionsRo,optionsEn,order[0],explRo,explEn,'sequence',order)
export const curriculumTracks:CurriculumTrack[]=[
{id:'early',ageRo:'3–4 ani',ageEn:'Ages 3–4',minAge:3,maxAge:4,levels:[
{id:'colors',titleRo:'Detectivii culorilor',titleEn:'Color Detectives',subjectRo:'Culori și observație',subjectEn:'Colors and observation',icon:'🎨',questions:[
q('Ce culoare are banana coaptă?','What color is a ripe banana?',['Galben','Albastru','Mov'],['Yellow','Blue','Purple'],0,'Banana coaptă este de obicei galbenă.','A ripe banana is usually yellow.'),
q('Ce obținem când amestecăm roșu și galben?','What do red and yellow make?',['Verde','Portocaliu','Albastru'],['Green','Orange','Blue'],1,'Roșu și galben formează portocaliu.','Red and yellow make orange.'),
q('Care obiect este verde?','Which object is green?',['Frunza','Norul','Căpșuna'],['Leaf','Cloud','Strawberry'],0,'Frunzele sănătoase sunt adesea verzi.','Healthy leaves are often green.')]},
{id:'shapes',titleRo:'Forme jucăușe',titleEn:'Playful Shapes',subjectRo:'Forme și spațiu',subjectEn:'Shapes and space',icon:'🔺',questions:[
q('Câte laturi are un triunghi?','How many sides does a triangle have?',['Două','Trei','Patru'],['Two','Three','Four'],1,'Triunghiul are trei laturi.','A triangle has three sides.'),
q('Ce formă are o minge?','What shape is a ball?',['Sferă','Pătrat','Triunghi'],['Sphere','Square','Triangle'],0,'Mingea este rotundă, ca o sferă.','A ball is round, like a sphere.'),
q('Care formă are patru laturi egale?','Which shape has four equal sides?',['Cerc','Pătrat','Oval'],['Circle','Square','Oval'],1,'Pătratul are patru laturi egale.','A square has four equal sides.')]},
{id:'numbers',titleRo:'Numere până la 5',titleEn:'Numbers up to 5',subjectRo:'Numărare',subjectEn:'Counting',icon:'🔢',questions:[
q('Cât fac două mere și încă unul?','How many are two apples plus one more?',['2','3','4'],['2','3','4'],1,'2 + 1 = 3.','2 + 1 = 3.'),
q('Ce număr vine după 4?','Which number comes after 4?',['3','5','6'],['3','5','6'],1,'După 4 urmează 5.','5 comes after 4.'),
q('Ai 3 cuburi. Mai primești unul. Câte ai?','You have 3 blocks and get one more. How many?',['3','4','5'],['3','4','5'],1,'3 + 1 = 4 cuburi.','3 + 1 = 4 blocks.')]},
{id:'nature',titleRo:'Micii exploratori ai naturii',titleEn:'Little Nature Explorers',subjectRo:'Natură',subjectEn:'Nature',icon:'🌱',questions:[
q('De ce are nevoie o plantă ca să crească?','What does a plant need to grow?',['Apă și lumină','Jucării','Înghețată'],['Water and light','Toys','Ice cream'],0,'Apa, lumina și solul ajută plantele să crească.','Water, light and soil help plants grow.'),
q('Care animal spune „miau”?','Which animal says “meow”?',['Câinele','Pisica','Vaca'],['Dog','Cat','Cow'],1,'Pisica spune „miau”.','A cat says “meow”.'),
q('Unde trăiesc peștii?','Where do fish live?',['În apă','În copac','În nisipul fierbinte'],['In water','In a tree','In hot sand'],0,'Peștii trăiesc în apă.','Fish live in water.')]}]},
{id:'preschool',ageRo:'5–6 ani',ageEn:'Ages 5–6',minAge:5,maxAge:6,levels:[
{id:'letters',titleRo:'Vânătorii de litere',titleEn:'Letter Hunters',subjectRo:'Alfabet',subjectEn:'Alphabet',icon:'🔤',questions:[
q('Cu ce literă începe „Măr”?','Which letter starts “Apple” (Măr in Romanian)?',['M','S','T'],['M','S','T'],0,'Măr începe cu litera M.','The Romanian word “Măr” starts with M.'),
q('Care este o vocală?','Which one is a vowel?',['B','E','R'],['B','E','R'],1,'E este o vocală.','E is a vowel.'),
q('Ce cuvânt rimează cu „casă”?','Which word rhymes with “casă”?',['Masă','Nor','Pom'],['Masă','Nor','Pom'],0,'Casă și masă au aceeași terminație sonoră.','“Casă” and “masă” rhyme.')]},
{id:'syllables',titleRo:'Silabe în pași',titleEn:'Syllable Steps',subjectRo:'Limbaj',subjectEn:'Language',icon:'👏',questions:[
q('Câte silabe are „ma-mă”?','How many syllables are in “ma-mă”?',['Una','Două','Trei'],['One','Two','Three'],1,'Ma-mă are două silabe.','“Ma-mă” has two syllables.'),
q('Care cuvânt are o singură silabă?','Which word has one syllable?',['Floare','Măr','Banana'],['Floare','Măr','Banana'],1,'Măr se rostește într-o singură silabă.','“Măr” is spoken in one syllable.'),
q('Ce sunet auzi la începutul cuvântului „soare”?','Which sound begins the word “soare”?',['S','P','L'],['S','P','L'],0,'Soare începe cu sunetul S.','“Soare” begins with the S sound.')]},
{id:'add',titleRo:'Adunări istețe',titleEn:'Clever Addition',subjectRo:'Matematică',subjectEn:'Math',icon:'➕',questions:[
q('Cât fac 4 + 2?','What is 4 + 2?',['5','6','7'],['5','6','7'],1,'4 + 2 = 6.','4 + 2 = 6.'),
q('Ai 5 creioane și dai 2. Câte rămân?','You have 5 pencils and give away 2. How many remain?',['2','3','4'],['2','3','4'],1,'5 − 2 = 3.','5 − 2 = 3.'),
q('Care număr lipsește: 2, 3, __, 5?','Which number is missing: 2, 3, __, 5?',['4','6','1'],['4','6','1'],0,'Numerele cresc cu câte unu.','The numbers increase by one.')]},
{id:'world',titleRo:'Lumea din jurul nostru',titleEn:'The World Around Us',subjectRo:'Științe',subjectEn:'Science',icon:'🌍',questions:[
q('Ce anotimp vine după primăvară?','Which season comes after spring?',['Iarna','Vara','Toamna'],['Winter','Summer','Autumn'],1,'După primăvară vine vara.','Summer comes after spring.'),
q('Cu ce organ mirosim?','Which body part do we smell with?',['Nasul','Urechea','Genunchiul'],['Nose','Ear','Knee'],0,'Mirosim cu nasul.','We smell with our nose.'),
q('Soarele răsare dimineața sau noaptea?','Does the sun rise in the morning or at night?',['Dimineața','Noaptea','Niciodată'],['In the morning','At night','Never'],0,'Soarele răsare dimineața.','The sun rises in the morning.')]}]},
{id:'primary',ageRo:'7–10 ani',ageEn:'Ages 7–10',minAge:7,maxAge:10,levels:[
{id:'reading',titleRo:'Cititori curajoși',titleEn:'Brave Readers',subjectRo:'Înțelegerea textului',subjectEn:'Reading comprehension',icon:'📖',questions:[
q('Într-o poveste, personajul principal este…','In a story, the main character is…',['Cel despre care se spune povestea','Titlul cărții','Ultima pagină'],['The one the story is about','The book title','The last page'],0,'Personajul principal este în centrul întâmplărilor.','The main character is central to the events.'),
q('Ce ne ajută să aflăm sensul unui cuvânt necunoscut?','What helps us understand an unfamiliar word?',['Contextul propoziției','Culoarea paginii','Numărul capitolului'],['The sentence context','The page color','The chapter number'],0,'Cuvintele din jur oferă indicii.','Surrounding words give clues.'),
q('Care propoziție este o întrebare?','Which sentence is a question?',['Cerul este albastru.','Unde este cartea?','Astăzi citesc.'],['The sky is blue.','Where is the book?','I am reading today.'],1,'O întrebare cere un răspuns și se încheie cu semnul întrebării.','A question asks for an answer and ends with a question mark.')]},
{id:'math',titleRo:'Matematicieni în acțiune',titleEn:'Math in Action',subjectRo:'Operații și probleme',subjectEn:'Operations and problems',icon:'🧮',questions:[
q('Cât este 7 × 6?','What is 7 × 6?',['36','42','48'],['36','42','48'],1,'7 × 6 = 42.','7 × 6 = 42.'),
q('Cât este 125 + 75?','What is 125 + 75?',['190','200','210'],['190','200','210'],1,'125 + 75 = 200.','125 + 75 = 200.'),
q('Un sfert din 20 este…','One quarter of 20 is…',['4','5','10'],['4','5','10'],1,'20 împărțit la 4 este 5.','20 divided by 4 is 5.')]},
{id:'science',titleRo:'Laboratorul naturii',titleEn:'Nature Laboratory',subjectRo:'Științe naturale',subjectEn:'Natural science',icon:'🔬',questions:[
q('În ce stare este gheața?','What state of matter is ice?',['Solidă','Lichidă','Gazoasă'],['Solid','Liquid','Gas'],0,'Gheața este apă în stare solidă.','Ice is water in its solid state.'),
q('Ce parte a plantei absoarbe apa din sol?','Which plant part absorbs water from soil?',['Floarea','Rădăcina','Frunza'],['Flower','Root','Leaf'],1,'Rădăcina absoarbe apa și mineralele.','Roots absorb water and minerals.'),
q('Care planetă este cunoscută drept Planeta Roșie?','Which planet is known as the Red Planet?',['Venus','Marte','Jupiter'],['Venus','Mars','Jupiter'],1,'Marte are o culoare roșiatică datorită oxidului de fier.','Mars looks reddish because of iron oxide.')]},
{id:'geography',titleRo:'Micul atlas',titleEn:'The Little Atlas',subjectRo:'Geografie',subjectEn:'Geography',icon:'🗺️',questions:[
q('Care este capitala României?','What is the capital of Romania?',['Cluj-Napoca','București','Iași'],['Cluj-Napoca','Bucharest','Iași'],1,'Capitala României este București.','The capital of Romania is Bucharest.'),
q('Pe ce continent se află România?','On which continent is Romania?',['Europa','Asia','Africa'],['Europe','Asia','Africa'],0,'România se află în Europa.','Romania is in Europe.'),
q('Care este cel mai mare ocean?','Which is the largest ocean?',['Atlantic','Indian','Pacific'],['Atlantic','Indian','Pacific'],2,'Oceanul Pacific este cel mai mare.','The Pacific Ocean is the largest.')]}]},
{id:'older',ageRo:'11–12 ani',ageEn:'Ages 11–12',minAge:11,maxAge:12,levels:[
{id:'fractions',titleRo:'Fracții și strategii',titleEn:'Fractions and Strategies',subjectRo:'Matematică',subjectEn:'Math',icon:'📐',questions:[
q('Cât este 3/4 din 20?','What is 3/4 of 20?',['10','15','16'],['10','15','16'],1,'20 ÷ 4 × 3 = 15.','20 ÷ 4 × 3 = 15.'),
q('Care fracție este echivalentă cu 1/2?','Which fraction is equivalent to 1/2?',['2/3','3/6','4/6'],['2/3','3/6','4/6'],1,'3/6 se simplifică la 1/2.','3/6 simplifies to 1/2.'),
q('Un produs costă 80 lei și are reducere 25%. Care este prețul nou?','An item costs 80 lei and is discounted by 25%. What is the new price?',['60 lei','65 lei','70 lei'],['60 lei','65 lei','70 lei'],0,'25% din 80 este 20; 80 − 20 = 60.','25% of 80 is 20; 80 − 20 = 60.')]},
{id:'logic',titleRo:'Gândire logică',titleEn:'Logical Thinking',subjectRo:'Raționament',subjectEn:'Reasoning',icon:'🧠',questions:[
q('Continuă șirul: 2, 6, 12, 20, __','Continue the sequence: 2, 6, 12, 20, __',['28','30','32'],['28','30','32'],1,'Diferențele sunt +4, +6, +8, apoi +10: rezultatul este 30.','Differences are +4, +6, +8, then +10: the answer is 30.'),
q('Toate păsările au pene. Un vultur este pasăre. Ce concluzie rezultă?','All birds have feathers. An eagle is a bird. What follows?',['Vulturul are pene','Vulturul este mamifer','Nu putem ști'],['The eagle has feathers','The eagle is a mammal','We cannot know'],0,'Dacă vulturul este pasăre, are pene.','If the eagle is a bird, it has feathers.'),
q('Dacă ieri a fost luni, ce zi este mâine?','If yesterday was Monday, what day is tomorrow?',['Marți','Miercuri','Joi'],['Tuesday','Wednesday','Thursday'],1,'Ieri luni înseamnă azi marți și mâine miercuri.','Yesterday Monday means today Tuesday and tomorrow Wednesday.')]},
{id:'science',titleRo:'Știință și experimente',titleEn:'Science and Experiments',subjectRo:'Fizică și biologie',subjectEn:'Physics and biology',icon:'⚗️',questions:[
q('Ce forță ne ține pe sol?','What force keeps us on the ground?',['Magnetismul','Gravitația','Frecarea aerului'],['Magnetism','Gravity','Air resistance'],1,'Gravitația atrage corpurile spre Pământ.','Gravity attracts objects toward Earth.'),
q('Ce gaz folosesc plantele în fotosinteză?','Which gas do plants use in photosynthesis?',['Oxigen','Dioxid de carbon','Azot'],['Oxygen','Carbon dioxide','Nitrogen'],1,'Plantele folosesc dioxid de carbon, apă și lumină.','Plants use carbon dioxide, water and light.'),
q('Care este unitatea de măsură pentru intensitatea curentului electric?','What is the unit for electric current?',['Amperul','Voltul','Wattul'],['Ampere','Volt','Watt'],0,'Intensitatea curentului se măsoară în amperi.','Electric current is measured in amperes.')]},
{id:'digital',titleRo:'Arhitecții digitali',titleEn:'Digital Architects',subjectRo:'Informatică',subjectEn:'Computing',icon:'💻',questions:[
q('Ce este un algoritm?','What is an algorithm?',['O succesiune clară de pași','Un tip de monitor','O parolă'],['A clear sequence of steps','A type of monitor','A password'],0,'Un algoritm descrie pași pentru rezolvarea unei probleme.','An algorithm describes steps to solve a problem.'),
q('În programare, ce face o condiție „dacă”?','In programming, what does an “if” condition do?',['Repetă mereu','Alege o acțiune în funcție de o condiție','Oprește calculatorul'],['Always repeats','Chooses an action based on a condition','Turns off the computer'],1,'Instrucțiunea if verifică o condiție și decide ce ramură rulează.','An if statement checks a condition and chooses a branch.'),
q('Care este un exemplu de parolă mai sigură?','Which is an example of a stronger password?',['123456','parola','Luna!Verde_82'],['123456','password','Luna!Verde_82'],2,'O parolă lungă, unică și greu de ghicit este mai sigură.','A long, unique, hard-to-guess password is safer.')]}]}
]


// AVENTURIO 2.0: interactive formats beyond single-answer quizzes.
curriculumTracks[0].levels[0].questions.push(
  tf('O pisică este un pește?','Is a cat a fish?',false,'Nu. Pisica este un mamifer.','No. A cat is a mammal.'),
  seq('Așază pașii pentru spălatul mâinilor.','Put the handwashing steps in order.',['Umezim mâinile','Punem săpun','Clătim mâinile'],['Wet our hands','Add soap','Rinse our hands'],[0,1,2],'Mai întâi umezim mâinile, apoi folosim săpun și la final clătim.','First wet your hands, then use soap, and finally rinse.')
)
curriculumTracks[1].levels[0].questions.push(
  tf('Cuvântul „măr” începe cu litera M?','Does the word “măr” begin with the letter M?',true,'Da. Primul sunet și prima literă sunt M.','Yes. Its first sound and first letter are M.'),
  seq('Așază literele pentru a forma „MAR”.','Put the letters in order to spell “MAR”.',['R','M','A'],['R','M','A'],[1,2,0],'Ordinea corectă este M-A-R.','The correct order is M-A-R.')
)
curriculumTracks[2].levels[0].questions.push(
  tf('Un triunghi are patru laturi?','Does a triangle have four sides?',false,'Nu. Un triunghi are trei laturi.','No. A triangle has three sides.'),
  seq('Așază pașii pentru a calcula 3 × (4 + 2).','Put the steps for calculating 3 × (4 + 2) in order.',['Adună 4 + 2','Înmulțește rezultatul cu 3','Obții 18'],['Add 4 + 2','Multiply the result by 3','Get 18'],[0,1,2],'Respectăm paranteza: 4 + 2 = 6, apoi 3 × 6 = 18.','Do the brackets first: 4 + 2 = 6, then 3 × 6 = 18.')
)
curriculumTracks[3].levels[0].questions.push(
  tf('Un număr prim are exact doi divizori pozitivi?','Does a prime number have exactly two positive divisors?',true,'Da. Un număr prim se divide exact doar la 1 și la el însuși.','Yes. A prime number is divisible only by 1 and itself.'),
  seq('Așază pașii pentru rezolvarea ecuației 2x + 4 = 10.','Put the steps for solving 2x + 4 = 10 in order.',['Scade 4 din ambele părți','Împarte ambele părți la 2','Obții x = 3'],['Subtract 4 from both sides','Divide both sides by 2','Get x = 3'],[0,1,2],'Mai întâi obținem 2x = 6, apoi x = 3.','First we get 2x = 6, then x = 3.')
)


// Stage 24: four additional, progressively harder missions for every age group.
curriculumTracks[0].levels.push(
  {id:'feelings',titleRo:'Detectivii emoțiilor',titleEn:'Emotion Detectives',subjectRo:'Emoții și relații',subjectEn:'Emotions and relationships',icon:'😊',questions:[
    q('Cum se simte un copil care zâmbește și se joacă vesel?','How might a child feel when smiling and playing happily?',['Bucuros','Speriat','Supărat'],['Happy','Afraid','Angry'],0,'Zâmbetul și joaca veselă pot arăta bucurie.','A smile and happy play can show joy.'),
    q('Ce putem face când un prieten este trist?','What can we do when a friend is sad?',['Îl ascultăm și îl încurajăm','Râdem de el','Îl ignorăm'],['Listen and encourage them','Laugh at them','Ignore them'],0,'Un prieten bun ascultă și oferă sprijin.','A good friend listens and offers support.'),
    q('Care expresie arată mirare?','Which expression shows surprise?',['Ochii mari și gura deschisă','Un zâmbet liniștit','Sprâncene încruntate'],['Wide eyes and an open mouth','A calm smile','Frowning eyebrows'],0,'Ochii mari și gura deschisă pot arăta mirare.','Wide eyes and an open mouth can show surprise.')
  ]},
  {id:'routines',titleRo:'Rutine de campion',titleEn:'Champion Routines',subjectRo:'Igienă și autonomie',subjectEn:'Hygiene and independence',icon:'🧼',questions:[
    q('Ce facem înainte să mâncăm?','What should we do before eating?',['Ne spălăm pe mâini','Ne încălțăm','Stingem lumina'],['Wash our hands','Put on shoes','Turn off the light'],0,'Spălatul mâinilor ajută la îndepărtarea microbilor.','Washing hands helps remove germs.'),
    q('Ce folosim pentru a ne spăla pe dinți?','What do we use to brush our teeth?',['Periuță și pastă','Pieptene','Lingură'],['Toothbrush and toothpaste','Comb','Spoon'],0,'Periuța și pasta ajută la curățarea dinților.','A toothbrush and toothpaste help clean teeth.'),
    q('Când este bine să ne odihnim?','When is it good to rest?',['După o zi plină și la ora de somn','Niciodată','Doar când ne jucăm'],['After a busy day and at bedtime','Never','Only while playing'],0,'Somnul și odihna ajută corpul să crească și să se refacă.','Sleep and rest help the body grow and recover.')
  ]},
  {id:'habitats',titleRo:'Casele animalelor',titleEn:'Animal Homes',subjectRo:'Animale și habitate',subjectEn:'Animals and habitats',icon:'🐾',questions:[
    q('Unde își construiește pasărea cuibul?','Where does a bird build its nest?',['Într-un copac sau într-un loc sigur','Sub apă','În frigider'],['In a tree or a safe place','Underwater','In a refrigerator'],0,'Multe păsări își fac cuibul în copaci sau în locuri ferite.','Many birds nest in trees or sheltered places.'),
    q('Ce animal trăiește în apă?','Which animal lives in water?',['Peștele','Calul','Iepurele'],['Fish','Horse','Rabbit'],0,'Peștii sunt adaptați vieții în apă.','Fish are adapted to life in water.'),
    q('De ce are nevoie un arici iarna pentru a se adăposti?','What does a hedgehog need for shelter in winter?',['Un loc ferit și călduros','O umbrelă','O barcă'],['A sheltered, warm place','An umbrella','A boat'],0,'Un adăpost protejează animalul de frig.','Shelter protects the animal from the cold.')
  ]},
  {id:'patterns',titleRo:'Tipare și numere',titleEn:'Patterns and Numbers',subjectRo:'Logică și numărare',subjectEn:'Logic and counting',icon:'🔵',questions:[
    q('Continuă modelul: cerc, pătrat, cerc, pătrat…','Continue the pattern: circle, square, circle, square…',['Cerc','Triunghi','Stea'],['Circle','Triangle','Star'],0,'Formele se repetă alternativ: cerc, pătrat.','The shapes alternate: circle, square.'),
    q('Ce număr lipsește: 1, 2, 3, __, 5?','Which number is missing: 1, 2, 3, __, 5?',['4','6','2'],['4','6','2'],0,'După 3 urmează 4.','4 comes after 3.'),
    q('Ai 4 cuburi și mai primești 2. Câte ai acum?','You have 4 blocks and get 2 more. How many now?',['5','6','7'],['5','6','7'],1,'4 + 2 = 6 cuburi.','4 + 2 = 6 blocks.')
  ]}
);
curriculumTracks[1].levels.push(
  {id:'sounds',titleRo:'Atelierul sunetelor',titleEn:'Sound Workshop',subjectRo:'Litere și fonetică',subjectEn:'Letters and phonics',icon:'🔠',questions:[
    q('Care cuvânt începe cu același sunet ca „soare”?','Which word begins with the same sound as “soare”?',['Sanie','Masă','Carte'],['Sanie','Masă','Carte'],0,'Soare și sanie încep cu sunetul S.','“Soare” and “sanie” begin with the S sound.'),
    q('Care este ultima literă din cuvântul „nor”?','What is the last letter in the word “nor”?',['N','O','R'],['N','O','R'],2,'Cuvântul nor se termină cu litera R.','The word “nor” ends with the letter R.'),
    q('Care pereche de cuvinte rimează?','Which pair of words rhymes?',['Floare – soare','Carte – nor','Masă – pom'],['Floare – soare','Carte – nor','Masă – pom'],0,'Floare și soare au terminații sonore asemănătoare.','“Floare” and “soare” rhyme.')
  ]},
  {id:'subtraction',titleRo:'Scăderi istețe',titleEn:'Smart Subtraction',subjectRo:'Matematică',subjectEn:'Math',icon:'➖',questions:[
    q('Cât este 9 − 4?','What is 9 − 4?',['4','5','6'],['4','5','6'],1,'9 − 4 = 5.','9 − 4 = 5.'),
    q('Într-un coș sunt 12 mere. Se iau 5. Câte rămân?','There are 12 apples in a basket. 5 are taken. How many remain?',['6','7','8'],['6','7','8'],1,'12 − 5 = 7 mere.','12 − 5 = 7 apples.'),
    q('Care număr este mai mare: 38 sau 43?','Which number is greater: 38 or 43?',['38','43','Sunt egale'],['38','43','They are equal'],1,'43 are patru zeci, iar 38 are doar trei zeci.','43 has four tens, while 38 has three tens.')
  ]},
  {id:'time',titleRo:'Ceasul și calendarul',titleEn:'Clock and Calendar',subjectRo:'Timp',subjectEn:'Time',icon:'🕒',questions:[
    q('Câte zile are o săptămână?','How many days are in a week?',['5','7','10'],['5','7','10'],1,'O săptămână are șapte zile.','A week has seven days.'),
    q('Ce moment al zilei vine după dimineață?','Which part of the day comes after morning?',['După-amiaza','Noaptea','Ieri'],['Afternoon','Night','Yesterday'],0,'După dimineață vine după-amiaza.','Afternoon follows morning.'),
    q('Dacă astăzi este marți, ce zi va fi peste două zile?','If today is Tuesday, what day will it be in two days?',['Miercuri','Joi','Vineri'],['Wednesday','Thursday','Friday'],1,'Miercuri este peste o zi, joi peste două.','Wednesday is one day later; Thursday is two days later.')
  ]},
  {id:'plants',titleRo:'Misterele plantelor',titleEn:'Plant Mysteries',subjectRo:'Biologie',subjectEn:'Biology',icon:'🌿',questions:[
    q('Ce parte a plantei absoarbe apa din pământ?','Which part of a plant absorbs water from the soil?',['Rădăcina','Floarea','Fructul'],['Root','Flower','Fruit'],0,'Rădăcina absoarbe apa și substanțele minerale.','The root absorbs water and minerals.'),
    q('Din ce poate crește o plantă nouă?','What can a new plant grow from?',['O sămânță','O piatră','O lingură'],['A seed','A stone','A spoon'],0,'Multe plante noi cresc din semințe.','Many new plants grow from seeds.'),
    q('De ce au nevoie plantele pentru fotosinteză?','What do plants need for photosynthesis?',['Lumină, apă și dioxid de carbon','Doar nisip','Doar întuneric'],['Light, water and carbon dioxide','Only sand','Only darkness'],0,'Fotosinteza folosește lumina, apa și dioxidul de carbon.','Photosynthesis uses light, water and carbon dioxide.')
  ]}
);
curriculumTracks[2].levels.push(
  {id:'grammar',titleRo:'Detectivii gramaticii',titleEn:'Grammar Detectives',subjectRo:'Limba română',subjectEn:'Language',icon:'✍️',questions:[
    q('Care cuvânt este un verb în propoziția „Mara citește o carte”?','Which word is a verb in “Mara reads a book”?',['Mara','citește','carte'],['Mara','reads','book'],1,'„Citește” arată acțiunea.','“Reads” names the action.'),
    q('Care cuvânt descrie substantivul în „floare roșie”?','Which word describes the noun in “red flower”?',['floare','roșie','și'],['flower','red','and'],1,'„Roșie” este adjectiv și descrie floarea.','“Red” is an adjective describing the flower.'),
    q('Ce semn punem la finalul unei întrebări?','Which punctuation mark ends a question?',['.','?','!'],['.','?','!'],1,'Întrebările se încheie cu semnul întrebării.','Questions end with a question mark.')
  ]},
  {id:'fractions',titleRo:'Fracții în viața reală',titleEn:'Fractions in Real Life',subjectRo:'Matematică',subjectEn:'Math',icon:'🍕',questions:[
    q('Cât este jumătate din 18?','What is half of 18?',['8','9','10'],['8','9','10'],1,'18 împărțit la 2 este 9.','18 divided by 2 is 9.'),
    q('Care fracție este mai mare: 1/2 sau 1/4?','Which fraction is larger: 1/2 or 1/4?',['1/2','1/4','Sunt egale'],['1/2','1/4','They are equal'],0,'O jumătate este mai mare decât un sfert.','One half is larger than one quarter.'),
    q('O panglică de 12 cm este tăiată în 3 părți egale. Cât măsoară fiecare?','A 12 cm ribbon is cut into 3 equal parts. How long is each part?',['3 cm','4 cm','6 cm'],['3 cm','4 cm','6 cm'],1,'12 împărțit la 3 este 4 cm.','12 divided by 3 is 4 cm.')
  ]},
  {id:'water-cycle',titleRo:'Călătoria unei picături',titleEn:'A Drop’s Journey',subjectRo:'Științe',subjectEn:'Science',icon:'💧',questions:[
    q('Cum se numește transformarea apei în vapori?','What is the change of water into vapor called?',['Evaporare','Înghețare','Topire'],['Evaporation','Freezing','Melting'],0,'Căldura poate transforma apa lichidă în vapori.','Heat can turn liquid water into vapor.'),
    q('Cum se numește apa care cade din nori?','What is water falling from clouds called?',['Precipitație','Umbră','Reflexie'],['Precipitation','Shadow','Reflection'],0,'Ploaia și ninsoarea sunt forme de precipitații.','Rain and snow are forms of precipitation.'),
    q('Ce rol au norii în circuitul apei?','What role do clouds play in the water cycle?',['Adună picături de apă','Produc pietre','Oprește gravitația'],['Collect tiny water droplets','Make stones','Stop gravity'],0,'Norii se formează când vaporii se răcesc și se condensează.','Clouds form when vapor cools and condenses.')
  ]},
  {id:'maps',titleRo:'Exploratori pe hartă',titleEn:'Map Explorers',subjectRo:'Geografie',subjectEn:'Geography',icon:'🧭',questions:[
    q('Pe o hartă, ce indică de obicei simbolul N?','On a map, what does the symbol N usually indicate?',['Nordul','Sudul','Vestul'],['North','South','West'],0,'N indică nordul.','N indicates north.'),
    q('Ce formă de relief este o zonă joasă între dealuri sau munți?','What landform is a low area between hills or mountains?',['Vale','Vârf','Platou'],['Valley','Peak','Plateau'],0,'Valea este o zonă joasă între înălțimi.','A valley is a low area between higher land.'),
    q('Ce reprezintă legenda unei hărți?','What does a map legend explain?',['Semnificația simbolurilor','Vremea de mâine','Prețurile orașelor'],['The meaning of symbols','Tomorrow’s weather','City prices'],0,'Legenda explică simbolurile și culorile hărții.','A legend explains map symbols and colors.')
  ]}
);
curriculumTracks[3].levels.push(
  {id:'proportions',titleRo:'Proporții și procente',titleEn:'Ratios and Percentages',subjectRo:'Matematică aplicată',subjectEn:'Applied mathematics',icon:'📊',questions:[
    q('Dacă 3 caiete costă 15 lei, cât costă 5 caiete la același preț?','If 3 notebooks cost 15 lei, how much do 5 cost at the same rate?',['20 lei','25 lei','30 lei'],['20 lei','25 lei','30 lei'],1,'Un caiet costă 5 lei; 5 caiete costă 25 lei.','One notebook costs 5 lei; five cost 25 lei.'),
    q('Cât reprezintă 10% din 250?','What is 10% of 250?',['15','25','50'],['15','25','50'],1,'10% înseamnă o zecime: 250 ÷ 10 = 25.','10% is one tenth: 250 ÷ 10 = 25.'),
    q('O hartă folosește scara 1 cm = 5 km. Ce distanță reprezintă 4 cm?','A map scale is 1 cm = 5 km. What distance does 4 cm represent?',['9 km','20 km','25 km'],['9 km','20 km','25 km'],1,'4 × 5 = 20 km.','4 × 5 = 20 km.')
  ]},
  {id:'language',titleRo:'Limbaj și argumentare',titleEn:'Language and Reasoning',subjectRo:'Comunicare',subjectEn:'Communication',icon:'📝',questions:[
    q('Care propoziție exprimă o opinie?','Which sentence expresses an opinion?',['Cred că lectura este minunată.','Apa îngheață la 0°C.','România este în Europa.'],['I think reading is wonderful.','Water freezes at 0°C.','Romania is in Europe.'],0,'O opinie exprimă o părere personală.','An opinion expresses a personal view.'),
    q('Ce rol are predicatul într-o propoziție?','What is the role of the predicate in a sentence?',['Arată ce face sau ce este subiectul','Numește doar un obiect','Indică întotdeauna locul'],['Shows what the subject does or is','Only names an object','Always indicates a place'],0,'Predicatul spune ceva despre subiect.','The predicate tells us something about the subject.'),
    q('Ce trebuie să verificăm când folosim o informație online?','What should we check when using information online?',['Autorul și sursa','Doar culoarea site-ului','Numărul de imagini'],['The author and the source','Only the site color','The number of images'],0,'O sursă credibilă și autorul identificabil cresc încrederea în informație.','A credible source and identifiable author make information more trustworthy.')
  ]},
  {id:'physics',titleRo:'Fizică în mișcare',titleEn:'Physics in Motion',subjectRo:'Fizică',subjectEn:'Physics',icon:'🚴',questions:[
    q('Un biciclist parcurge 30 km în 2 ore. Care este viteza medie?','A cyclist travels 30 km in 2 hours. What is the average speed?',['10 km/h','15 km/h','20 km/h'],['10 km/h','15 km/h','20 km/h'],1,'Viteza medie este distanța împărțită la timp: 30 ÷ 2 = 15 km/h.','Average speed is distance divided by time: 30 ÷ 2 = 15 km/h.'),
    q('Ce se întâmplă cu un cub de gheață într-o cameră caldă?','What happens to an ice cube in a warm room?',['Se topește','Se transformă în metal','Devine mai rece'],['It melts','It turns into metal','It gets colder'],0,'Gheața absoarbe căldură și se topește.','Ice absorbs heat and melts.'),
    q('Într-un circuit simplu, ce componentă furnizează energia electrică?','In a simple circuit, which component supplies electrical energy?',['Bateria','Becul','Firul'],['Battery','Bulb','Wire'],0,'Bateria furnizează energia care pune curentul în mișcare.','The battery supplies the energy that drives the current.')
  ]},
  {id:'digital-reasoning',titleRo:'Gândire digitală',titleEn:'Digital Thinking',subjectRo:'Informatică și siguranță',subjectEn:'Computing and safety',icon:'🛡️',questions:[
    q('Ce face o buclă într-un program?','What does a loop do in a program?',['Repetă instrucțiuni','Schimbă monitorul','Șterge internetul'],['Repeats instructions','Changes the monitor','Deletes the internet'],0,'O buclă repetă o instrucțiune sau un grup de instrucțiuni.','A loop repeats an instruction or group of instructions.'),
    q('Primești un mesaj care cere parola. Ce este cel mai sigur?','You receive a message asking for your password. What is safest?',['Nu o trimiți și verifici cu un adult de încredere','Răspunzi imediat','O publici'],['Do not send it and check with a trusted adult','Reply immediately','Post it publicly'],0,'Parolele sunt secrete; cererile neașteptate trebuie verificate.','Passwords are secret; unexpected requests should be checked.'),
    q('De ce este util să comparăm mai multe surse?','Why is it useful to compare multiple sources?',['Pentru a verifica dacă informația este corectă','Pentru a găsi cea mai colorată pagină','Pentru a termina mai repede'],['To check whether information is accurate','To find the most colorful page','To finish faster'],0,'Compararea surselor ajută la identificarea erorilor și a informațiilor înșelătoare.','Comparing sources helps identify errors and misleading information.')
  ]}
);


// Stage 25: pair-matching challenges. The right column is intentionally shuffled.
const match=(ro:string,en:string,pairsRo:[string,string][],pairsEn:[string,string][],order:number[],explRo:string,explEn:string):CurriculumQuestion=>({
  promptRo:ro,promptEn:en,optionsRo:pairsRo.map(pair=>pair[0]),optionsEn:pairsEn.map(pair=>pair[0]),answer:0,
  explanationRo:explRo,explanationEn:explEn,kind:'matching',matchingPairsRo:pairsRo,matchingPairsEn:pairsEn,matchingOrder:order
})
curriculumTracks[0].levels[0].questions.push(
  match('Potrivește fiecare animal cu locul potrivit.','Match each animal with its home.',
    [['Pisică','Căsuță'],['Pește','Apă'],['Pasăre','Cuib']],
    [['Cat','Home'],['Fish','Water'],['Bird','Nest']],
    [2,0,1],'Fiecare animal are nevoie de un loc potrivit pentru a trăi.','Each animal needs a suitable place to live.')
)
curriculumTracks[1].levels[0].questions.push(
  match('Potrivește litera cu un cuvânt care începe cu ea.','Match each letter with a word that begins with it.',
    [['M','Măr'],['S','Soare'],['P','Pește']],
    [['M','Apple (Măr)'],['S','Sun (Soare)'],['P','Fish (Pește)']],
    [1,2,0],'Măr începe cu M, soare cu S, iar pește cu P.','Măr starts with M, soare with S, and pește with P.')
)
curriculumTracks[2].levels[0].questions.push(
  match('Potrivește partea plantei cu rolul ei.','Match each plant part with its role.',
    [['Rădăcină','Absoarbe apa'],['Frunză','Captează lumina'],['Floare','Ajută la formarea semințelor']],
    [['Root','Absorbs water'],['Leaf','Captures light'],['Flower','Helps form seeds']],
    [1,2,0],'Rădăcina absoarbe apa, frunza captează lumina, iar floarea participă la reproducere.','Roots absorb water, leaves capture light, and flowers help with reproduction.')
)
curriculumTracks[3].levels[0].questions.push(
  match('Potrivește mărimea fizică cu unitatea potrivită.','Match each physical quantity with its unit.',
    [['Distanță','Metru'],['Timp','Secundă'],['Masă','Kilogram']],
    [['Distance','Metre'],['Time','Second'],['Mass','Kilogram']],
    [2,0,1],'Distanța se măsoară în metri, timpul în secunde, iar masa în kilograme.','Distance is measured in metres, time in seconds, and mass in kilograms.')
)


// Stage 26: build a word by arranging shuffled letter tiles.
const word=(ro:string,en:string,lettersRo:string[],lettersEn:string[],answerRo:string,answerEn:string,explRo:string,explEn:string):CurriculumQuestion=>({
  promptRo:ro,promptEn:en,optionsRo:lettersRo,optionsEn:lettersEn,answer:0,
  explanationRo:explRo,explanationEn:explEn,kind:'word',
  wordLettersRo:lettersRo,wordLettersEn:lettersEn,wordAnswerRo:answerRo,wordAnswerEn:answerEn
})
curriculumTracks[0].levels[0].questions.push(
  word('Așază literele pentru a forma sunetul pe care îl face pisica.','Arrange the letters to spell the sound a cat makes.',
    ['U','M','A','I'],['W','E','M','O'],'MIAU','MEOW',
    'Pisica face „miau” în română și „meow” în engleză.','A cat says “meow”.')
)
curriculumTracks[1].levels[0].questions.push(
  word('Așază literele pentru a forma un loc în care locuim.','Arrange the letters to spell a place where we live.',
    ['A','C','S','Ă'],['E','H','O','S','U'],'CASĂ','HOUSE',
    'CASĂ este locul în care locuim.','A HOUSE is a place where we live.')
)
curriculumTracks[2].levels[0].questions.push(
  word('Așază literele pentru a forma numele Pământului și al planetelor asemănătoare.','Arrange the letters to name Earth and other similar celestial bodies.',
    ['A','T','P','E','N','L','A'],['T','L','A','P','E','N'],'PLANETA','PLANET',
    'Planetele se rotesc în jurul unei stele sau al unui rest stelar.','Planets orbit a star or stellar remnant.')
)
curriculumTracks[3].levels[0].questions.push(
  word('Așază literele pentru a forma forța care atrage corpurile spre Pământ.','Arrange the letters to name the force that attracts objects toward Earth.',
    ['T','A','G','R','I','V','A','Ț','I','E'],['Y','G','R','A','V','I','T'],'GRAVITAȚIE','GRAVITY',
    'Gravitația este atracția dintre corpurile care au masă.','Gravity is the attraction between objects that have mass.')
)


// Stage 27: practical numeric-response challenges with retryable validation.
const numeric=(ro:string,en:string,answer:number,explRo:string,explEn:string):CurriculumQuestion=>({
  promptRo:ro,promptEn:en,optionsRo:[String(answer)],optionsEn:[String(answer)],answer:0,
  explanationRo:explRo,explanationEn:explEn,kind:'numeric',numericAnswer:answer
})
curriculumTracks[0].levels[0].questions.push(
  numeric('Ai două mere și mai primești unul. Câte mere ai acum?','You have two apples and get one more. How many apples do you have now?',3,
    'Două mere și încă unul fac trei mere: 2 + 1 = 3.','Two apples and one more make three: 2 + 1 = 3.')
)
curriculumTracks[1].levels[0].questions.push(
  numeric('În coș sunt 5 mere și 4 pere. Câte fructe sunt în total?','There are 5 apples and 4 pears in a basket. How many fruits are there altogether?',9,
    'Adunăm merele și perele: 5 + 4 = 9.','Add the apples and pears: 5 + 4 = 9.')
)
curriculumTracks[2].levels[0].questions.push(
  numeric('Un pachet are 7 creioane. Câte creioane sunt în 8 pachete?','One pack has 7 pencils. How many pencils are in 8 packs?',56,
    'Înmulțim 7 creioane cu 8 pachete: 7 × 8 = 56.','Multiply 7 pencils by 8 packs: 7 × 8 = 56.')
)
curriculumTracks[3].levels[0].questions.push(
  numeric('Un ghiozdan costă 80 lei și are o reducere de 25%. Cât costă după reducere?','A backpack costs 80 lei and has a 25% discount. What is the price after the discount?',60,
    '25% din 80 lei înseamnă 20 lei. Scădem reducerea: 80 − 20 = 60 lei.','25% of 80 lei is 20 lei. Subtract the discount: 80 − 20 = 60 lei.')
)


// Stage 28: give every remaining level an applied, age-appropriate problem.
const addPractical=(trackIndex:number,levelId:string,question:CurriculumQuestion)=>{
  const level=curriculumTracks[trackIndex].levels.find(item=>item.id===levelId)
  if(!level) throw new Error('Missing curriculum level: '+levelId)
  level.questions.push(question)
}
addPractical(0,'feelings',numeric('David are 2 baloane roșii și 1 balon albastru. Câte baloane are?','David has 2 red balloons and 1 blue balloon. How many balloons does he have?',3,'Adunăm 2 + 1 = 3 baloane.','Add 2 + 1 = 3 balloons.'))
addPractical(0,'routines',numeric('Dacă te speli pe dinți dimineața și seara, de câte ori te speli într-o zi?','If you brush your teeth in the morning and evening, how many times do you brush in one day?',2,'Dimineața și seara înseamnă de două ori pe zi.','Morning and evening means twice a day.'))
addPractical(0,'habitats',numeric('Într-o poiană sunt 3 păsări și 2 iepurași. Câte animale sunt?','There are 3 birds and 2 rabbits in a clearing. How many animals are there?',5,'3 + 2 = 5 animale.','3 + 2 = 5 animals.'))
addPractical(0,'patterns',numeric('Completează șirul: 2, 4, 6, __. Ce număr urmează?','Complete the pattern: 2, 4, 6, __. Which number comes next?',8,'Adăugăm câte 2: următorul număr este 8.','We add 2 each time: the next number is 8.'))

addPractical(1,'sounds',numeric('Câte silabe are cuvântul „ma-mă”?','How many syllables are in the word “ma-mă”?',2,'Ma-mă se rostește în două silabe.','“Ma-mă” has two syllables.'))
addPractical(1,'subtraction',numeric('Ai 8 cuburi și dăruiești 3. Câte cuburi îți rămân?','You have 8 blocks and give away 3. How many blocks remain?',5,'8 − 3 = 5 cuburi.','8 − 3 = 5 blocks.'))
addPractical(1,'time',numeric('Câte zile are o săptămână?','How many days are in one week?',7,'O săptămână are 7 zile.','A week has 7 days.'))
addPractical(1,'plants',numeric('O plantă are 3 frunze și cresc încă 2. Câte frunze are acum?','A plant has 3 leaves and grows 2 more. How many leaves does it have now?',5,'3 + 2 = 5 frunze.','3 + 2 = 5 leaves.'))

addPractical(2,'fractions',numeric('Cât este un sfert din 24?','What is one quarter of 24?',6,'24 împărțit la 4 este 6.','24 divided by 4 is 6.'))
addPractical(2,'water-cycle',numeric('Într-un vas sunt 4 litri de apă și adăugăm încă 3 litri. Câți litri sunt?','A container has 4 litres of water and we add 3 more litres. How many litres are there?',7,'4 + 3 = 7 litri.','4 + 3 = 7 litres.'))
addPractical(2,'maps',numeric('Pe o hartă, 1 cm reprezintă 5 km. Ce distanță reprezintă 4 cm?','On a map, 1 cm represents 5 km. What distance does 4 cm represent?',20,'4 × 5 = 20 km.','4 × 5 = 20 km.'))
addPractical(2,'grammar',numeric('O propoziție are 8 cuvinte. Adăugăm încă 3 cuvinte. Câte cuvinte are acum?','A sentence has 8 words. We add 3 more words. How many words does it have now?',11,'8 + 3 = 11 cuvinte.','8 + 3 = 11 words.'))

addPractical(3,'proportions',numeric('Trei caiete costă 18 lei. Cât costă 5 caiete la același preț pe bucată?','Three notebooks cost 18 lei. How much do 5 notebooks cost at the same unit price?',30,'Un caiet costă 18 ÷ 3 = 6 lei. Cinci costă 5 × 6 = 30 lei.','One notebook costs 18 ÷ 3 = 6 lei. Five cost 5 × 6 = 30 lei.'))
addPractical(3,'language',numeric('O carte are 240 de pagini. Citești 30 de pagini pe zi. În câte zile o termini?','A book has 240 pages. You read 30 pages a day. How many days will it take to finish?',8,'240 ÷ 30 = 8 zile.','240 ÷ 30 = 8 days.'))
addPractical(3,'physics',numeric('Un biciclist parcurge 120 km în 2 ore. Care este viteza medie în km/h?','A cyclist travels 120 km in 2 hours. What is the average speed in km/h?',60,'Viteza medie este 120 ÷ 2 = 60 km/h.','Average speed is 120 ÷ 2 = 60 km/h.'))
addPractical(3,'digital-reasoning',numeric('Numărul binar 101 reprezintă ce număr în baza 10?','What decimal number does the binary number 101 represent?',5,'101 în baza 2 înseamnă 4 + 0 + 1 = 5.','101 in base 2 means 4 + 0 + 1 = 5.'))


// Stage 28 completion: cover the three remaining starter levels in each track too.
addPractical(0,'shapes',numeric('Un triunghi are 3 laturi. Câte laturi au două triunghiuri?','A triangle has 3 sides. How many sides do two triangles have?',6,'3 + 3 = 6 laturi.','3 + 3 = 6 sides.'))
addPractical(0,'numbers',numeric('Ai 3 cuburi și mai primești 2. Câte cuburi ai?','You have 3 blocks and receive 2 more. How many blocks do you have?',5,'3 + 2 = 5 cuburi.','3 + 2 = 5 blocks.'))
addPractical(0,'nature',numeric('Vezi 4 fluturi și o albină. Câte insecte vezi?','You see 4 butterflies and one bee. How many insects do you see?',5,'4 + 1 = 5 insecte.','4 + 1 = 5 insects.'))

addPractical(1,'syllables',numeric('Câte silabe are cuvântul „ba-na-nă”?','How many syllables are in the word “ba-na-nă”?',3,'Ba-na-nă are trei silabe.','“Ba-na-nă” has three syllables.'))
addPractical(1,'add',numeric('Cât fac 6 + 3?','What is 6 + 3?',9,'6 + 3 = 9.','6 + 3 = 9.'))
addPractical(1,'world',numeric('Câte anotimpuri are un an?','How many seasons are there in a year?',4,'Un an are patru anotimpuri.','There are four seasons in a year.'))

addPractical(2,'math',numeric('Cât este 125 + 75?','What is 125 + 75?',200,'125 + 75 = 200.','125 + 75 = 200.'))
addPractical(2,'science',numeric('Ai 3 pahare cu câte 250 ml de apă. Câți mililitri ai în total?','You have 3 glasses with 250 ml of water each. How many millilitres do you have altogether?',750,'3 × 250 = 750 ml.','3 × 250 = 750 ml.'))
addPractical(2,'geography',numeric('România are graniță cu câte țări?','How many countries share a land border with Romania?',5,'România are graniță terestră cu cinci țări.','Romania shares land borders with five countries.'))

addPractical(3,'logic',numeric('Continuă șirul: 2, 6, 12, 20, __. Ce număr urmează?','Continue the sequence: 2, 6, 12, 20, __. What number comes next?',30,'Diferențele sunt +4, +6, +8, apoi +10. Rezultatul este 30.','The differences are +4, +6, +8, then +10. The answer is 30.'))
addPractical(3,'science',numeric('Un vehicul parcurge 30 km în 2 ore. Care este viteza medie în km/h?','A vehicle travels 30 km in 2 hours. What is its average speed in km/h?',15,'Viteza medie este 30 ÷ 2 = 15 km/h.','Average speed is 30 ÷ 2 = 15 km/h.'))
addPractical(3,'digital',numeric('Numărul binar 1101 reprezintă ce număr în baza 10?','What decimal number does the binary number 1101 represent?',13,'1101 în baza 2 înseamnă 8 + 4 + 0 + 1 = 13.','1101 in base 2 means 8 + 4 + 0 + 1 = 13.'))


// Stage 29: procedural reasoning and ordered-process challenges for every remaining level.
const addProcess=(trackIndex:number,levelId:string,question:CurriculumQuestion)=>{
  const level=curriculumTracks[trackIndex].levels.find(item=>item.id===levelId)
  if(!level) throw new Error('Missing curriculum level: '+levelId)
  level.questions.push(question)
}
addProcess(0,'shapes',seq('Așază formele de la cea mai mică la cea mai mare.','Order the shapes from smallest to largest.',['Mare','Mică','Medie'],['Large','Small','Medium'],[1,2,0],'Ordinea este mică, medie, mare.','The order is small, medium, large.'))
addProcess(0,'numbers',seq('Așază numerele în ordine crescătoare.','Put the numbers in ascending order.',['3','1','2'],['3','1','2'],[1,2,0],'Numerele cresc: 1, 2, 3.','The numbers increase: 1, 2, 3.'))
addProcess(0,'nature',seq('Așază etapele creșterii unei plante.','Put the stages of plant growth in order.',['Plantă mică','Sămânță','Vlăstar'],['Small plant','Seed','Sprout'],[1,2,0],'Planta începe ca sămânță, apoi apare vlăstarul și crește planta.','A plant begins as a seed, then a sprout appears and grows into a plant.'))
addProcess(0,'feelings',seq('Așază pașii care te pot ajuta când ești supărat.','Put the steps that can help when you feel upset in order.',['Cer ajutor','Respir încet','Mă opresc puțin'],['Ask for help','Breathe slowly','Pause for a moment'],[2,1,0],'Ne oprim, respirăm încet și cerem ajutor dacă avem nevoie.','Pause, breathe slowly and ask for help if needed.'))
addProcess(0,'routines',seq('Așază pașii pentru spălatul pe dinți.','Put the toothbrushing steps in order.',['Periem dinții','Punem pastă pe periuță','Clătim gura'],['Brush our teeth','Put toothpaste on the brush','Rinse our mouth'],[1,0,2],'Punem pastă, periem dinții și apoi clătim.','Apply toothpaste, brush, then rinse.'))
addProcess(0,'habitats',seq('Așază etapele transformării omidei în fluture.','Put the stages of a caterpillar becoming a butterfly in order.',['Fluture','Ou','Omidă'],['Butterfly','Egg','Caterpillar'],[1,2,0],'Din ou iese omida, iar apoi se transformă în fluture.','A caterpillar hatches from an egg and later becomes a butterfly.'))
addProcess(0,'patterns',seq('Așază numerele pentru a continua modelul 2, 4, 6.','Order the numbers to continue the pattern 2, 4, 6.',['6','2','4'],['6','2','4'],[1,2,0],'Modelul crește din doi în doi: 2, 4, 6.','The pattern increases by two: 2, 4, 6.'))

addProcess(1,'syllables',seq('Așază silabele pentru a forma cuvântul „BA-NA-NĂ”.','Arrange the syllables to form the word “BA-NA-NĂ”.',['NĂ','BA','NA'],['NĂ','BA','NA'],[1,2,0],'Cuvântul se formează în ordinea BA-NA-NĂ.','The word is formed in the order BA-NA-NĂ.'))
addProcess(1,'add',seq('Așază pașii pentru a calcula 4 + 2.','Put the steps for calculating 4 + 2 in order.',['Adună încă 2','Pornește de la 4','Ajungi la 6'],['Add 2 more','Start with 4','Get 6'],[1,0,2],'Pornim de la 4, adăugăm 2 și obținem 6.','Start with 4, add 2 and get 6.'))
addProcess(1,'world',seq('Așază trei anotimpuri în ordinea în care vin.','Put three seasons in the order they come.',['Toamna','Primăvara','Vara'],['Autumn','Spring','Summer'],[1,2,0],'Primăvara vine înaintea verii, iar apoi urmează toamna.','Spring comes before summer, followed by autumn.'))
addProcess(1,'sounds',seq('Așază pașii pentru a citi un cuvânt nou.','Put the steps for reading a new word in order.',['Citesc cuvântul','Ascult primul sunet','Găsesc litera'],['Read the word','Listen for the first sound','Find the letter'],[1,2,0],'Ascultăm sunetul, găsim litera și apoi citim cuvântul.','Listen for the sound, find the letter, then read the word.'))
addProcess(1,'subtraction',seq('Așază pașii pentru a calcula 8 − 3.','Put the steps for calculating 8 − 3 in order.',['Rămân 5','Pornesc de la 8','Scad 3'],['5 remain','Start with 8','Take away 3'],[1,2,0],'Pornim de la 8, scădem 3 și rămân 5.','Start with 8, subtract 3 and 5 remain.'))
addProcess(1,'time',seq('Așază momentele zilei în ordine.','Put the parts of the day in order.',['Seara','Dimineața','După-amiaza'],['Evening','Morning','Afternoon'],[1,2,0],'Dimineața este urmată de după-amiază și apoi de seară.','Morning is followed by afternoon and then evening.'))
addProcess(1,'plants',seq('Așază etapele creșterii unei plante din sămânță.','Put the stages of a plant growing from a seed in order.',['Plantă','Sămânță','Vlăstar'],['Plant','Seed','Sprout'],[1,2,0],'Mai întâi este sămânța, apoi vlăstarul și planta.','First comes the seed, then the sprout and the plant.'))

addProcess(2,'reading',seq('Așază pașii pentru a răspunde la o întrebare despre un text.','Put the steps for answering a question about a text in order.',['Formulez răspunsul','Citesc textul','Caut indiciile'],['Write the answer','Read the text','Find the clues'],[1,2,0],'Citim textul, căutăm indicii și formulăm răspunsul.','Read the text, find clues and write the answer.'))
addProcess(2,'math',seq('Așază pașii pentru a calcula 7 × 8 prin adunare repetată.','Put the steps for calculating 7 × 8 using repeated addition in order.',['Obțin 56','Grupez câte 7 de opt ori','Calculez suma'],['Get 56','Make eight groups of 7','Calculate the sum'],[1,2,0],'Opt grupe de câte 7 însumează 56.','Eight groups of 7 add up to 56.'))
addProcess(2,'science',seq('Așază etapele circuitului apei în natură.','Put the stages of the water cycle in order.',['Precipitații','Evaporare','Condensare'],['Precipitation','Evaporation','Condensation'],[1,2,0],'Apa se evaporă, vaporii se condensează și apoi cad precipitații.','Water evaporates, vapour condenses, and precipitation falls.'))
addProcess(2,'geography',seq('Așază pașii pentru a găsi un loc pe hartă.','Put the steps for finding a place on a map in order.',['Identific destinația','Găsesc punctul de plecare','Urmăresc simbolurile și traseul'],['Identify the destination','Find the starting point','Follow the symbols and route'],[1,2,0],'Identificăm punctul de plecare, urmărim harta și găsim destinația.','Find the starting point, follow the map and locate the destination.'))
addProcess(2,'fractions',seq('Așază pașii pentru a afla un sfert din 24.','Put the steps for finding one quarter of 24 in order.',['Obțin 6','Împart 24 la 4','Aleg o parte'],['Get 6','Divide 24 by 4','Take one part'],[1,2,0],'Împărțim 24 în patru părți egale și una valorează 6.','Divide 24 into four equal parts; one part is 6.'))
addProcess(2,'water-cycle',seq('Așază pașii formării norilor.','Put the steps of cloud formation in order.',['Se formează norii','Soarele încălzește apa','Vaporii se ridică și se răcesc'],['Clouds form','The sun warms water','Vapour rises and cools'],[1,2,0],'Soarele încălzește apa, vaporii se ridică și se răcesc, apoi se formează norii.','The sun warms water, vapour rises and cools, and clouds form.'))
addProcess(2,'maps',seq('Așază pașii pentru a calcula distanța reală folosind scara hărții.','Put the steps for calculating real distance using a map scale in order.',['Scriu distanța reală','Măsor distanța pe hartă','Înmulțesc cu scara'],['Write the real distance','Measure the distance on the map','Multiply by the scale'],[1,2,0],'Măsurăm pe hartă, înmulțim cu scara și aflăm distanța reală.','Measure on the map, multiply by the scale and find the real distance.'))
addProcess(2,'grammar',seq('Așază cuvintele pentru o propoziție simplă: „Ana citește cartea”.','Arrange the words to make a simple sentence: “Ana reads the book.”',['cartea','Ana','citește'],['the book','Ana','reads'],[1,2,0],'O propoziție simplă poate avea subiect, verb și complement.','A simple sentence can have a subject, verb and object.'))

addProcess(3,'logic',seq('Așază pașii pentru a descoperi regula unui șir de numere.','Put the steps for finding the rule in a number sequence in order.',['Continui șirul','Compar numerele vecine','Identific regula'],['Extend the sequence','Compare neighbouring numbers','Identify the rule'],[1,2,0],'Comparăm numerele, identificăm regula și continuăm șirul.','Compare the numbers, identify the rule and extend the sequence.'))
addProcess(3,'science',seq('Așază pașii unui experiment simplu.','Put the steps of a simple experiment in order.',['Testez ipoteza','Formulez întrebarea','Propun o ipoteză'],['Test the hypothesis','Ask a question','Make a hypothesis'],[1,2,0],'Pornim de la o întrebare, propunem o ipoteză și o testăm.','Start with a question, make a hypothesis and test it.'))
addProcess(3,'digital',seq('Așază pașii pentru transformarea unui număr binar în zecimal.','Put the steps for converting a binary number to decimal in order.',['Adun valorile obținute','Identific pozițiile cifrelor','Calculez valorile poziționale'],['Add the resulting values','Identify digit positions','Calculate place values'],[1,2,0],'Identificăm pozițiile, calculăm valorile și le adunăm.','Identify the positions, calculate the values and add them.'))
addProcess(3,'proportions',seq('Așază pașii pentru a calcula prețul a 5 caiete dacă 3 costă 18 lei.','Put the steps for finding the price of 5 notebooks if 3 cost 18 lei in order.',['Calculez prețul pentru 5','Aflu prețul unui caiet','Înmulțesc cu 5'],['Find the price for 5','Find the price of one notebook','Multiply by 5'],[1,2,0],'Aflăm prețul unitar, apoi îl înmulțim cu 5.','Find the unit price, then multiply it by 5.'))
addProcess(3,'language',seq('Așază pașii pentru a construi un argument clar.','Put the steps for building a clear argument in order.',['Formulez concluzia','Prezint ideea principală','Ofer dovezi'],['State the conclusion','Present the main claim','Give evidence'],[1,2,0],'Prezentăm ideea, o susținem cu dovezi și formulăm concluzia.','Present the claim, support it with evidence and state the conclusion.'))
addProcess(3,'physics',seq('Așază pașii pentru a calcula viteza medie.','Put the steps for calculating average speed in order.',['Împart distanța la timp','Măsor distanța','Măsor timpul'],['Divide distance by time','Measure the distance','Measure the time'],[1,2,0],'Măsurăm distanța și timpul, apoi împărțim distanța la timp.','Measure distance and time, then divide distance by time.'))
addProcess(3,'digital-reasoning',seq('Așază pașii pentru a verifica o informație găsită online.','Put the steps for checking information found online in order.',['Compar cu o altă sursă','Verific autorul','Verific data publicării'],['Compare with another source','Check the author','Check the publication date'],[1,2,0],'Verificăm autorul și data, apoi comparăm cu alte surse credibile.','Check the author and date, then compare with other reliable sources.'))


// Stage 30: extend interactive pair matching across all remaining curriculum levels.
const addMatching=(trackIndex:number,levelId:string,question:CurriculumQuestion)=>{
  const level=curriculumTracks[trackIndex].levels.find(item=>item.id===levelId)
  if(!level) throw new Error('Missing curriculum level: '+levelId)
  level.questions.push(question)
}
addMatching(0,'shapes',match('Potrivește forma cu obiectul asemănător.','Match each shape with a similar object.',
  [['Cerc','Farfurie'],['Triunghi','Indicator'],['Pătrat','Fereastră']],
  [['Circle','Plate'],['Triangle','Road sign'],['Square','Window']],[1,2,0],
  'Formele pot fi recunoscute în obiectele din jurul nostru.','Shapes can be recognised in everyday objects.'))
addMatching(0,'numbers',match('Potrivește numărul cu mulțimea potrivită.','Match each number with the correct group.',
  [['1','Un soare'],['2','Doi pantofi'],['3','Trei mere']],
  [['1','One sun'],['2','Two shoes'],['3','Three apples']],[2,0,1],
  'Numărăm obiectele pentru a găsi cifra potrivită.','Count the objects to find the matching number.'))
addMatching(0,'nature',match('Potrivește viețuitoarea cu mediul ei.','Match each living thing with its environment.',
  [['Pește','Apă'],['Pasăre','Aer și cuib'],['Iepure','Vizuină']],
  [['Fish','Water'],['Bird','Air and nest'],['Rabbit','Burrow']],[1,2,0],
  'Viețuitoarele folosesc medii diferite pentru hrană și adăpost.','Living things use different environments for food and shelter.'))
addMatching(0,'letters',match('Potrivește litera mare cu litera mică.','Match each uppercase letter with its lowercase form.',
  [['A','a'],['M','m'],['S','s']],[['A','a'],['M','m'],['S','s']],[2,0,1],
  'Fiecare literă are o formă mare și una mică.','Each letter has an uppercase and a lowercase form.'))
addMatching(0,'feelings',match('Potrivește emoția cu o reacție potrivită.','Match each feeling with a helpful response.',
  [['Tristețe','Vorbesc cu cineva'],['Furie','Respir încet'],['Bucurie','O împărtășesc']],
  [['Sadness','Talk to someone'],['Anger','Breathe slowly'],['Joy','Share it']],[1,2,0],
  'Putem recunoaște emoțiile și alege reacții blânde și sigure.','We can recognise feelings and choose gentle, safe responses.'))
addMatching(0,'routines',match('Potrivește activitatea cu momentul zilei.','Match each activity with a time of day.',
  [['Mic dejun','Dimineața'],['Prânz','La mijlocul zilei'],['Somn','Noaptea']],
  [['Breakfast','Morning'],['Lunch','Midday'],['Sleep','Night']],[2,0,1],
  'Rutinele ne ajută să organizăm ziua.','Routines help us organise the day.'))
addMatching(0,'habitats',match('Potrivește animalul cu adăpostul său.','Match each animal with its shelter.',
  [['Urs','Bârlog'],['Pasăre','Cuib'],['Vulpe','Vizuină']],
  [['Bear','Den'],['Bird','Nest'],['Fox','Burrow']],[1,2,0],
  'Animalele folosesc adăposturi diferite.','Animals use different kinds of shelter.'))
addMatching(0,'patterns',match('Potrivește modelul cu elementul care îl continuă.','Match each pattern with the item that continues it.',
  [['Roșu, albastru, roșu','Albastru'],['Cerc, pătrat, cerc','Pătrat'],['1, 2, 1','2']],
  [['Red, blue, red','Blue'],['Circle, square, circle','Square'],['1, 2, 1','2']],[2,0,1],
  'Observăm ce se repetă pentru a continua modelul.','Notice what repeats to continue the pattern.'))

addMatching(1,'syllables',match('Potrivește cuvântul cu numărul de silabe.','Match each word with its number of syllables.',
  [['Ma-mă','2 silabe'],['Ba-na-nă','3 silabe'],['Soa-re','2 silabe']],
  [['Ma-mă','2 syllables'],['Ba-na-nă','3 syllables'],['Soa-re','2 syllables']],[1,2,0],
  'Despărțim cuvintele în silabe rostite.','We divide words into spoken syllables.'))
addMatching(1,'add',match('Potrivește adunarea cu rezultatul.','Match each addition with its result.',
  [['2 + 3','5'],['4 + 4','8'],['6 + 1','7']],[['2 + 3','5'],['4 + 4','8'],['6 + 1','7']],[2,0,1],
  'Adunarea unește cantități.','Addition combines quantities.'))
addMatching(1,'world',match('Potrivește anotimpul cu o caracteristică.','Match each season with a characteristic.',
  [['Iarna','Ninge'],['Vara','Este cald'],['Primăvara','Înfloresc plantele']],
  [['Winter','It snows'],['Summer','It is warm'],['Spring','Plants bloom']],[1,2,0],
  'Fiecare anotimp are schimbări specifice.','Each season has characteristic changes.'))
addMatching(1,'reading',match('Potrivește semnul de punctuație cu rolul său.','Match each punctuation mark with its role.',
  [['.','Încheie o propoziție'],['?','Marchează o întrebare'],['!','Exprimă o emoție puternică']],
  [['.','Ends a sentence'],['?','Marks a question'],['!','Shows strong emotion']],[2,0,1],
  'Semnele de punctuație ne ajută să citim cu sens.','Punctuation marks help us read with meaning.'))
addMatching(1,'math',match('Potrivește operația cu rezultatul.','Match each operation with its result.',
  [['9 − 4','5'],['3 × 2','6'],['12 ÷ 3','4']],[['9 − 4','5'],['3 × 2','6'],['12 ÷ 3','4']],[1,2,0],
  'Operațiile matematice rezolvă situații diferite.','Mathematical operations solve different kinds of problems.'))
addMatching(1,'science',match('Potrivește starea apei cu exemplul.','Match the state of water with its example.',
  [['Solidă','Gheață'],['Lichidă','Apă în pahar'],['Gazoasă','Vapori']],
  [['Solid','Ice'],['Liquid','Water in a glass'],['Gas','Water vapour']],[2,0,1],
  'Apa se poate găsi în stare solidă, lichidă sau gazoasă.','Water can be solid, liquid or gas.'))
addMatching(1,'geography',match('Potrivește punctul cardinal cu direcția.','Match each compass point with its direction.',
  [['Nord','Sus pe harta obișnuită'],['Sud','Jos pe harta obișnuită'],['Est','Dreapta pe harta obișnuită']],
  [['North','Top of a standard map'],['South','Bottom of a standard map'],['East','Right on a standard map']],[1,2,0],
  'Pe hărțile obișnuite, nordul este sus, sudul jos și estul la dreapta.','On standard maps, north is up, south is down and east is right.'))
addMatching(1,'letters',match('Potrivește grupul de litere cu sunetul inițial.','Match each letter group with its starting sound.',
  [['Ș','Șarpe'],['Ț','Țestoasă'],['Ce','Cer']],
  [['Ș','Șarpe'],['Ț','Țestoasă'],['Ce','Cer']],[2,0,1],
  'Grupurile de litere ne ajută să recunoaștem sunetele din cuvinte.','Letter groups help us recognise sounds in words.'))

addMatching(2,'math',match('Potrivește fracția cu reprezentarea ei.','Match each fraction with its representation.',
  [['1/2','O parte din două egale'],['1/3','O parte din trei egale'],['3/4','Trei părți din patru']],
  [['1/2','One of two equal parts'],['1/3','One of three equal parts'],['3/4','Three of four equal parts']],[1,2,0],
  'Numitorul arată în câte părți egale împărțim întregul.','The denominator shows how many equal parts make the whole.'))
addMatching(2,'science',match('Potrivește organul cu rolul său.','Match each organ with its function.',
  [['Inimă','Pompează sângele'],['Plămâni','Ajută la respirație'],['Creier','Coordonează corpul']],
  [['Heart','Pumps blood'],['Lungs','Help us breathe'],['Brain','Coordinates the body']],[2,0,1],
  'Organele au roluri diferite și lucrează împreună.','Organs have different roles and work together.'))
addMatching(2,'geography',match('Potrivește forma de relief cu descrierea.','Match each landform with its description.',
  [['Munte','Altitudine mare'],['Câmpie','Teren întins și neted'],['Vale','Teren între înălțimi']],
  [['Mountain','High elevation'],['Plain','Wide, level land'],['Valley','Land between higher areas']],[1,2,0],
  'Relieful descrie formele suprafeței Pământului.','Landforms describe the shapes of Earth’s surface.'))
addMatching(2,'fractions',match('Potrivește fracția cu valoarea zecimală.','Match each fraction with its decimal value.',
  [['1/2','0,5'],['1/4','0,25'],['3/4','0,75']],
  [['1/2','0.5'],['1/4','0.25'],['3/4','0.75']],[2,0,1],
  'Fracțiile pot fi scrise și ca numere zecimale.','Fractions can also be written as decimals.'))
addMatching(2,'logic',match('Potrivește afirmația cu tipul de raționament.','Match each statement with its reasoning type.',
  [['Toți oamenii respiră','Afirmație generală'],['Ana este om','Caz particular'],['Ana respiră','Concluzie']],
  [['All humans breathe','General statement'],['Ana is human','Specific case'],['Ana breathes','Conclusion']],[1,2,0],
  'O concluzie poate rezulta dintr-o regulă generală și un caz particular.','A conclusion can follow from a general rule and a specific case.'))
addMatching(2,'science',match('Potrivește resursa naturală cu utilizarea ei.','Match each natural resource with its use.',
  [['Soare','Energie solară'],['Vânt','Energie eoliană'],['Apă','Energie hidroelectrică']],
  [['Sun','Solar energy'],['Wind','Wind energy'],['Water','Hydroelectric energy']],[2,0,1],
  'Soarele, vântul și apa pot furniza energie regenerabilă.','Sun, wind and water can provide renewable energy.'))
addMatching(2,'digital',match('Potrivește riscul online cu reacția sigură.','Match each online risk with a safe response.',
  [['Mesaj necunoscut','Cer sfatul unui adult'],['Parolă cerută','Nu o divulg'],['Link suspect','Nu îl deschid']],
  [['Unknown message','Ask a trusted adult'],['Password request','Do not share it'],['Suspicious link','Do not open it']],[1,2,0],
  'Protejăm datele și cerem ajutor când ceva online pare suspect.','Protect personal data and ask for help when something online seems suspicious.'))

addMatching(3,'logic',match('Potrivește tipul de argument cu exemplul.','Match each type of argument with its example.',
  [['Dovadă','Date măsurate'],['Opinie','Preferință personală'],['Concluzie','Idee susținută de argumente']],
  [['Evidence','Measured data'],['Opinion','Personal preference'],['Conclusion','Claim supported by reasons']],[2,0,1],
  'Separăm dovezile verificabile de opinii și concluzii.','We distinguish verifiable evidence from opinions and conclusions.'))
addMatching(3,'science',match('Potrivește mărimea fizică cu unitatea potrivită.','Match each physical quantity with its unit.',
  [['Distanță','Metru'],['Timp','Secundă'],['Masă','Kilogram']],
  [['Distance','Metre'],['Time','Second'],['Mass','Kilogram']],[1,2,0],
  'Unitățile standard permit măsurători comparabile.','Standard units allow measurements to be compared.'))
addMatching(3,'digital',match('Potrivește reprezentarea digitală cu descrierea.','Match each digital representation with its description.',
  [['Bit','0 sau 1'],['Byte','8 biți'],['Parolă puternică','Lungă și greu de ghicit']],
  [['Bit','0 or 1'],['Byte','8 bits'],['Strong password','Long and hard to guess']],[2,0,1],
  'Datele digitale sunt reprezentate în biți și grupuri de biți.','Digital data is represented using bits and groups of bits.'))
addMatching(3,'proportions',match('Potrivește raportul cu forma echivalentă.','Match each ratio with its equivalent form.',
  [['1:2','2:4'],['2:3','4:6'],['3:5','6:10']],
  [['1:2','2:4'],['2:3','4:6'],['3:5','6:10']],[1,2,0],
  'Un raport echivalent se obține înmulțind ambii termeni cu același număr.','An equivalent ratio is made by multiplying both terms by the same number.'))
addMatching(3,'language',match('Potrivește partea de vorbire cu exemplul.','Match each part of speech with an example.',
  [['Substantiv','carte'],['Verb','aleargă'],['Adjectiv','vesel']],
  [['Noun','book'],['Verb','runs'],['Adjective','cheerful']],[2,0,1],
  'Substantivele denumesc, verbele exprimă acțiuni, iar adjectivele descriu.','Nouns name, verbs express actions and adjectives describe.'))
addMatching(3,'physics',match('Potrivește fenomenul cu explicația.','Match each phenomenon with its explanation.',
  [['Frecare','Se opune mișcării'],['Gravitație','Atrage corpurile'],['Inerție','Tendința de a păstra starea de mișcare']],
  [['Friction','Opposes motion'],['Gravity','Attracts objects'],['Inertia','Tendency to maintain motion state']],[1,2,0],
  'Frecarea, gravitația și inerția descriu efecte fizice diferite.','Friction, gravity and inertia describe different physical effects.'))
addMatching(3,'digital-reasoning',match('Potrivește informația cu verificarea potrivită.','Match each information clue with the right verification.',
  [['Autor','Cine a publicat?'],['Dată','Când a fost publicată?'],['Sursă','Unde mai apare informația?']],
  [['Author','Who published it?'],['Date','When was it published?'],['Source','Where else does it appear?']],[2,0,1],
  'Verificăm autorul, data și sursele independente înainte de a distribui informații.','Check the author, date and independent sources before sharing information.'))
