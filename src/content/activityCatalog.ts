// Activity catalog supplied by Mihai (2027-01-01), structured for integration.
// Schema follows his recommended JSON shape, extended minimally with
// status (existing/partial/new vs the real app), guide and section route.
// Guides: Gabriel 3–4, David 5–6, Liana 8+ — Liana is a single category
// covering both the 7–10 and 11–12 tracks (Mihai's decision, 2027-01-01);
// there is no fourth guide. The Liana label updates from 7+ to 8+ in the
// interface at implementation time.
// Civic module „Micii Cetățeni / Little Citizens” (13 activities,
// supplied by Mihai 2027-01-01) extends the catalog to 58, all existing.

export type CatalogAgeGroup = '3-4' | '5-6' | '7-10' | '11-12'
export type CatalogModule = 'learning' | 'games' | 'adventures' | 'stories' | 'creative' | 'faith'
export type CatalogStatus = 'existing' | 'partial' | 'new'
export type CatalogGuide = 'gabriel' | 'david' | 'liana'
export type CatalogSection = '/invatare' | '/jocuri' | '/aventuri' | '/povesti' | '/atelier' | '/credinta'

export type CatalogActivity = {
  id: string
  ageGroup: CatalogAgeGroup
  module: CatalogModule
  level: number
  title: { ro: string; en: string }
  objective: { ro: string; en: string }
  mechanic: string
  starsReward: 3
  estimatedMinutes: number
  offlineReady: boolean
  status: CatalogStatus
  guide: CatalogGuide
  section: CatalogSection
}

export const activityCatalog: CatalogActivity[] = [
  {
    "id": "color-hunt-3-4",
    "ageGroup": "3-4",
    "module": "learning",
    "level": 1,
    "title": {
      "ro": "Vânătoarea de Culori",
      "en": "Color Hunt"
    },
    "objective": {
      "ro": "Recunoaște culorile de bază și vocabularul bilingv atingând obiectele potrivite.",
      "en": "Recognize basic colors and bilingual vocabulary by tapping the right objects."
    },
    "mechanic": "tap-find",
    "starsReward": 3,
    "estimatedMinutes": 4,
    "offlineReady": true,
    "status": "existing",
    "guide": "gabriel",
    "section": "/invatare"
  },
  {
    "id": "number-train-3-4",
    "ageGroup": "3-4",
    "module": "learning",
    "level": 1,
    "title": {
      "ro": "Trenulețul Cifrelor (1–10)",
      "en": "Number Train (1–10)"
    },
    "objective": {
      "ro": "Numără concret și asociază cifra cu cantitatea de fructe din vagon.",
      "en": "Count concretely and match each number to the quantity of fruit in the wagon."
    },
    "mechanic": "drag-drop",
    "starsReward": 3,
    "estimatedMinutes": 5,
    "offlineReady": true,
    "status": "existing",
    "guide": "gabriel",
    "section": "/invatare"
  },
  {
    "id": "magic-shapes-3-4",
    "ageGroup": "3-4",
    "module": "learning",
    "level": 1,
    "title": {
      "ro": "Formele Fermecate",
      "en": "Magic Shapes"
    },
    "objective": {
      "ro": "Potrivește cercul, pătratul, triunghiul și steaua în contururile lor.",
      "en": "Match the circle, square, triangle and star into their outlines."
    },
    "mechanic": "match",
    "starsReward": 3,
    "estimatedMinutes": 4,
    "offlineReady": true,
    "status": "existing",
    "guide": "gabriel",
    "section": "/invatare"
  },
  {
    "id": "animal-sounds-3-4",
    "ageGroup": "3-4",
    "module": "learning",
    "level": 1,
    "title": {
      "ro": "Sunetele Animalelor",
      "en": "Animal Sounds"
    },
    "objective": {
      "ro": "Ascultă sunetul și atinge animalul corespunzător, învățând numele RO/EN.",
      "en": "Listen to the sound and tap the matching animal, learning its RO/EN name."
    },
    "mechanic": "listen-choose",
    "starsReward": 3,
    "estimatedMinutes": 4,
    "offlineReady": true,
    "status": "existing",
    "guide": "gabriel",
    "section": "/invatare"
  },
  {
    "id": "mini-memory-3-4",
    "ageGroup": "3-4",
    "module": "games",
    "level": 1,
    "title": {
      "ro": "Memorie Mini (4 cărți)",
      "en": "Mini Memory (4 cards)"
    },
    "objective": {
      "ro": "Găsește cele 2 perechi mari și colorate, antrenând memoria vizuală.",
      "en": "Find the 2 large, colorful pairs, training visual memory."
    },
    "mechanic": "memory",
    "starsReward": 3,
    "estimatedMinutes": 3,
    "offlineReady": true,
    "status": "existing",
    "guide": "gabriel",
    "section": "/jocuri"
  },
  {
    "id": "odd-one-out-3-4",
    "ageGroup": "3-4",
    "module": "games",
    "level": 1,
    "title": {
      "ro": "Ce nu se potrivește?",
      "en": "Odd One Out"
    },
    "objective": {
      "ro": "Alege obiectul diferit dintre trei identice, exersând clasificarea simplă.",
      "en": "Pick the different object among three identical ones, practicing simple classification."
    },
    "mechanic": "odd-one-out",
    "starsReward": 3,
    "estimatedMinutes": 3,
    "offlineReady": true,
    "status": "existing",
    "guide": "gabriel",
    "section": "/jocuri"
  },
  {
    "id": "finger-paint-rainbow-3-4",
    "ageGroup": "3-4",
    "module": "creative",
    "level": 1,
    "title": {
      "ro": "Pictură cu Degetul: Curcubeul",
      "en": "Finger Paint: Rainbow"
    },
    "objective": {
      "ro": "Colorează liber benzile curcubeului cu pensule mari, coordonând mâna și ochiul.",
      "en": "Freely color the rainbow bands with big brushes, coordinating hand and eye."
    },
    "mechanic": "draw",
    "starsReward": 3,
    "estimatedMinutes": 6,
    "offlineReady": true,
    "status": "existing",
    "guide": "gabriel",
    "section": "/atelier"
  },
  {
    "id": "hedgehog-leaf-3-4",
    "ageGroup": "3-4",
    "module": "stories",
    "level": 1,
    "title": {
      "ro": "Ariciul care și-a pierdut frunza",
      "en": "The Hedgehog's Leaf"
    },
    "objective": {
      "ro": "Urmărește povestea și ajută ariciul cu două alegeri simple, cu empatie.",
      "en": "Follow the story and help the hedgehog with two simple, kind choices."
    },
    "mechanic": "story-choice",
    "starsReward": 3,
    "estimatedMinutes": 5,
    "offlineReady": true,
    "status": "existing",
    "guide": "gabriel",
    "section": "/povesti"
  },
  {
    "id": "who-made-sun-3-4",
    "ageGroup": "3-4",
    "module": "faith",
    "level": 1,
    "title": {
      "ro": "Cine a făcut soarele și florile?",
      "en": "Who Made the Sun and the Flowers?"
    },
    "objective": {
      "ro": "Ascultă povestirea și atinge elementele naturii, cu recunoștință.",
      "en": "Listen to the short telling and tap nature's elements with gratitude."
    },
    "mechanic": "explore-tap",
    "starsReward": 3,
    "estimatedMinutes": 4,
    "offlineReady": true,
    "status": "existing",
    "guide": "gabriel",
    "section": "/credinta"
  },
  {
    "id": "ro-letters-tracing-5-6",
    "ageGroup": "5-6",
    "module": "learning",
    "level": 2,
    "title": {
      "ro": "Trasarea Literelor Românești",
      "en": "Tracing Romanian Letters"
    },
    "objective": {
      "ro": "Trasează cele 31 de litere, inclusiv diacriticele Ă, Â, Î, Ș, Ț.",
      "en": "Trace all 31 letters, including the diacritics Ă, Â, Î, Ș, Ț."
    },
    "mechanic": "tracing",
    "starsReward": 3,
    "estimatedMinutes": 6,
    "offlineReady": true,
    "status": "existing",
    "guide": "david",
    "section": "/invatare"
  },
  {
    "id": "first-letter-5-6",
    "ageGroup": "5-6",
    "module": "learning",
    "level": 2,
    "title": {
      "ro": "Cu ce literă începe?",
      "en": "First Letter Match"
    },
    "objective": {
      "ro": "Alege litera inițială a cuvintelor ilustrate, cu pronunție la atingere.",
      "en": "Choose the first letter of illustrated words, with pronunciation on tap."
    },
    "mechanic": "choose",
    "starsReward": 3,
    "estimatedMinutes": 5,
    "offlineReady": true,
    "status": "existing",
    "guide": "david",
    "section": "/invatare"
  },
  {
    "id": "clap-syllables-5-6",
    "ageGroup": "5-6",
    "module": "learning",
    "level": 2,
    "title": {
      "ro": "Desparte în silabe cu bătăi de palme",
      "en": "Clap the Syllables"
    },
    "objective": {
      "ro": "Bate toba virtuală pentru fiecare silabă a cuvintelor uzuale.",
      "en": "Tap the virtual drum for each syllable of everyday words."
    },
    "mechanic": "clap-count",
    "starsReward": 3,
    "estimatedMinutes": 4,
    "offlineReady": true,
    "status": "existing",
    "guide": "david",
    "section": "/invatare"
  },
  {
    "id": "abacus-math-5-6",
    "ageGroup": "5-6",
    "module": "learning",
    "level": 2,
    "title": {
      "ro": "Adunări pe Degete & Abac (1–20)",
      "en": "Finger & Abacus Math (1–20)"
    },
    "objective": {
      "ro": "Rezolvă adunări și scăderi mutând bile colorate pe abac.",
      "en": "Solve additions and subtractions by moving colored beads on an abacus."
    },
    "mechanic": "abacus",
    "starsReward": 3,
    "estimatedMinutes": 6,
    "offlineReady": true,
    "status": "existing",
    "guide": "david",
    "section": "/invatare"
  },
  {
    "id": "telling-time-5-6",
    "ageGroup": "5-6",
    "module": "learning",
    "level": 2,
    "title": {
      "ro": "Ceasul Poveștilor",
      "en": "Telling Time"
    },
    "objective": {
      "ro": "Potrivește limbile ceasului pentru ore fixe din ziua copilului.",
      "en": "Set the clock hands for whole hours in a child's day."
    },
    "mechanic": "clock",
    "starsReward": 3,
    "estimatedMinutes": 5,
    "offlineReady": true,
    "status": "existing",
    "guide": "david",
    "section": "/invatare"
  },
  {
    "id": "forest-patterns-5-6",
    "ageGroup": "5-6",
    "module": "games",
    "level": 2,
    "title": {
      "ro": "Tipare de Pădure",
      "en": "Forest Patterns"
    },
    "objective": {
      "ro": "Completează șirul logic de fructe și culori.",
      "en": "Complete the logical sequence of fruit and colors."
    },
    "mechanic": "pattern",
    "starsReward": 3,
    "estimatedMinutes": 5,
    "offlineReady": true,
    "status": "existing",
    "guide": "david",
    "section": "/jocuri"
  },
  {
    "id": "classic-memory-bilingual-5-6",
    "ageGroup": "5-6",
    "module": "games",
    "level": 2,
    "title": {
      "ro": "Memorie Clasică bilingvă (8–12 cărți)",
      "en": "Classic Bilingual Memory (8–12 cards)"
    },
    "objective": {
      "ro": "Găsește perechile bilingve, de exemplu Câine ↔ Dog.",
      "en": "Find the bilingual pairs, for example Câine ↔ Dog."
    },
    "mechanic": "memory",
    "starsReward": 3,
    "estimatedMinutes": 6,
    "offlineReady": true,
    "status": "existing",
    "guide": "david",
    "section": "/jocuri"
  },
  {
    "id": "bridge-of-numbers-5-6",
    "ageGroup": "5-6",
    "module": "adventures",
    "level": 2,
    "title": {
      "ro": "Misiunea: Podul Cifrelor",
      "en": "Mission: Bridge of Numbers"
    },
    "objective": {
      "ro": "Repară podul punând numerele 0–20 în ordine crescătoare și descrescătoare.",
      "en": "Repair the bridge by ordering numbers 0–20 forwards and backwards."
    },
    "mechanic": "sequence",
    "starsReward": 3,
    "estimatedMinutes": 6,
    "offlineReady": true,
    "status": "existing",
    "guide": "david",
    "section": "/aventuri"
  },
  {
    "id": "maya-bee-5-6",
    "ageGroup": "5-6",
    "module": "stories",
    "level": 2,
    "title": {
      "ro": "Aventura lui Albinuța Maya",
      "en": "Maya the Little Bee"
    },
    "objective": {
      "ro": "Alege câmpul curat pentru polen și descoperă de ce mediul curat contează.",
      "en": "Choose the clean field for pollen and discover why a clean environment matters."
    },
    "mechanic": "story-choice",
    "starsReward": 3,
    "estimatedMinutes": 6,
    "offlineReady": true,
    "status": "existing",
    "guide": "david",
    "section": "/povesti"
  },
  {
    "id": "house-from-shapes-5-6",
    "ageGroup": "5-6",
    "module": "creative",
    "level": 2,
    "title": {
      "ro": "Construiește o Casă din Forme",
      "en": "Build a House from Shapes"
    },
    "objective": {
      "ro": "Desenează o casă dintr-un pătrat, un triunghi, dreptunghiuri și un cerc.",
      "en": "Draw a house from a square, a triangle, rectangles and a circle."
    },
    "mechanic": "build",
    "starsReward": 3,
    "estimatedMinutes": 7,
    "offlineReady": true,
    "status": "existing",
    "guide": "david",
    "section": "/atelier"
  },
  {
    "id": "kindness-shared-5-6",
    "ageGroup": "5-6",
    "module": "faith",
    "level": 2,
    "title": {
      "ro": "Bunătatea se Împarte",
      "en": "Kindness Is Shared"
    },
    "objective": {
      "ro": "Ascultă povestea și răspunde la întrebarea despre generozitate.",
      "en": "Listen to the story and answer the question about generosity."
    },
    "mechanic": "read-answer",
    "starsReward": 3,
    "estimatedMinutes": 5,
    "offlineReady": true,
    "status": "existing",
    "guide": "david",
    "section": "/credinta"
  },
  {
    "id": "word-detective-grid-7-10",
    "ageGroup": "7-10",
    "module": "learning",
    "level": 3,
    "title": {
      "ro": "Detectivul de Cuvinte",
      "en": "Word Detective"
    },
    "objective": {
      "ro": "Caută cuvinte ascunse în grila de litere, pe teme, în RO și EN.",
      "en": "Find hidden words in the letter grid, by theme, in RO and EN."
    },
    "mechanic": "grid-search",
    "starsReward": 3,
    "estimatedMinutes": 8,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/invatare"
  },
  {
    "id": "reading-carpathians-7-10",
    "ageGroup": "7-10",
    "module": "learning",
    "level": 3,
    "title": {
      "ro": "Atelierul de Citire: animale din Carpați",
      "en": "Reading Workshop: Carpathian Animals"
    },
    "objective": {
      "ro": "Citește texte scurte despre urs, râs și capră neagră și răspunde la întrebări.",
      "en": "Read short texts about the bear, lynx and chamois and answer questions."
    },
    "mechanic": "read-answer",
    "starsReward": 3,
    "estimatedMinutes": 8,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/invatare"
  },
  {
    "id": "times-table-7-10",
    "ageGroup": "7-10",
    "module": "learning",
    "level": 3,
    "title": {
      "ro": "Provocarea Înmulțirii",
      "en": "Times Table Sprint"
    },
    "objective": {
      "ro": "Rezolvă 10 întrebări adaptive din tabla înmulțirii 2–10, cronometru opțional.",
      "en": "Solve 10 adaptive times-table questions (2–10), with an optional timer."
    },
    "mechanic": "quiz",
    "starsReward": 3,
    "estimatedMinutes": 6,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/invatare"
  },
  {
    "id": "fraction-pizza-7-10",
    "ageGroup": "7-10",
    "module": "learning",
    "level": 3,
    "title": {
      "ro": "Pizza Fracțiilor",
      "en": "Fraction Pizza"
    },
    "objective": {
      "ro": "Taie pizza în felii și vizualizează 1/2, 1/4, 3/4 și echivalențe simple.",
      "en": "Slice the pizza and visualize 1/2, 1/4, 3/4 and simple equivalences."
    },
    "mechanic": "fraction-cut",
    "starsReward": 3,
    "estimatedMinutes": 7,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/invatare"
  },
  {
    "id": "states-of-matter-7-10",
    "ageGroup": "7-10",
    "module": "learning",
    "level": 3,
    "title": {
      "ro": "Laboratorul Stărilor de Agregare",
      "en": "States of Matter Lab"
    },
    "objective": {
      "ro": "Încălzește și răcește apa observând gheața, apa și vaporii.",
      "en": "Heat and cool water to observe ice, liquid water and vapor."
    },
    "mechanic": "simulation",
    "starsReward": 3,
    "estimatedMinutes": 7,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/invatare"
  },
  {
    "id": "romania-map-7-10",
    "ageGroup": "7-10",
    "module": "learning",
    "level": 3,
    "title": {
      "ro": "Harta României",
      "en": "Romania Explorer"
    },
    "objective": {
      "ro": "Potrivește regiunile istorice, munții și râurile principale ale României.",
      "en": "Match Romania's historical regions, main mountains and rivers."
    },
    "mechanic": "map-match",
    "starsReward": 3,
    "estimatedMinutes": 8,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/invatare"
  },
  {
    "id": "solar-system-7-10",
    "ageGroup": "7-10",
    "module": "learning",
    "level": 3,
    "title": {
      "ro": "Sistemul Solar",
      "en": "Solar System Builder"
    },
    "objective": {
      "ro": "Așază cele 8 planete în ordine și citește curiozități bilingve despre fiecare.",
      "en": "Place the 8 planets in order and read bilingual facts about each."
    },
    "mechanic": "order",
    "starsReward": 3,
    "estimatedMinutes": 8,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/invatare"
  },
  {
    "id": "castle-enigma-7-10",
    "ageGroup": "7-10",
    "module": "adventures",
    "level": 3,
    "title": {
      "ro": "Misiunea: Enigma Castelului",
      "en": "Mission: Castle Enigma"
    },
    "objective": {
      "ro": "Treci prin 5 camere cu puzzle-uri de mate, limbă, geografie, logică și traducere.",
      "en": "Pass 5 rooms with math, language, geography, logic and translation puzzles."
    },
    "mechanic": "puzzle-rooms",
    "starsReward": 3,
    "estimatedMinutes": 12,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/aventuri"
  },
  {
    "id": "kids-sudoku-7-10",
    "ageGroup": "7-10",
    "module": "games",
    "level": 3,
    "title": {
      "ro": "Sudoku pentru Copii (4×4 și 6×6)",
      "en": "Kids Sudoku (4×4 and 6×6)"
    },
    "objective": {
      "ro": "Completează grila cu simboluri sau cifre, fără repetări pe rând și coloană.",
      "en": "Complete the grid with symbols or digits, with no repeats in rows or columns."
    },
    "mechanic": "sudoku",
    "starsReward": 3,
    "estimatedMinutes": 8,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/jocuri"
  },
  {
    "id": "logic-scale-7-10",
    "ageGroup": "7-10",
    "module": "games",
    "level": 3,
    "title": {
      "ro": "Balanța Logică",
      "en": "Logic Scale"
    },
    "objective": {
      "ro": "Deduce echivalențe: dacă 1 măr = 2 pere și 1 pară = 3 nuci, câte nuci e mărul?",
      "en": "Deduce equivalences: if 1 apple = 2 pears and 1 pear = 3 nuts, how many nuts is the apple?"
    },
    "mechanic": "balance-logic",
    "starsReward": 3,
    "estimatedMinutes": 7,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/jocuri"
  },
  {
    "id": "cave-expedition-7-10",
    "ageGroup": "7-10",
    "module": "stories",
    "level": 3,
    "title": {
      "ro": "Expediția în Peșteră",
      "en": "The Cave Expedition"
    },
    "objective": {
      "ro": "Alege echipamentul și folosește busola și cunoștințele despre stalactite.",
      "en": "Choose your equipment and use the compass and stalactite knowledge."
    },
    "mechanic": "story-choice",
    "starsReward": 3,
    "estimatedMinutes": 9,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/povesti"
  },
  {
    "id": "spaceship-design-7-10",
    "ageGroup": "7-10",
    "module": "creative",
    "level": 3,
    "title": {
      "ro": "Designul unei Nave Spațiale",
      "en": "Spaceship Design"
    },
    "objective": {
      "ro": "Desenează o navă simetrică și etichetează piesele în engleză.",
      "en": "Draw a symmetrical spaceship and label its parts in English."
    },
    "mechanic": "design",
    "starsReward": 3,
    "estimatedMinutes": 10,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/atelier"
  },
  {
    "id": "sower-parable-7-10",
    "ageGroup": "7-10",
    "module": "faith",
    "level": 3,
    "title": {
      "ro": "Pilda Semănătorului pe Înțelesul Copiilor",
      "en": "The Parable of the Sower for Children"
    },
    "objective": {
      "ro": "Leagă obiceiurile bune de îngrijirea unei plante, cu răbdare și sinceritate.",
      "en": "Connect good habits with caring for a plant, with patience and honesty."
    },
    "mechanic": "explore-tap",
    "starsReward": 3,
    "estimatedMinutes": 7,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/credinta"
  },
  {
    "id": "percent-quest-11-12",
    "ageGroup": "11-12",
    "module": "learning",
    "level": 4,
    "title": {
      "ro": "Calculatorul de Procente & Reduceri",
      "en": "Percent Quest"
    },
    "objective": {
      "ro": "Rezolvă probleme reale cu procente și reduceri, de exemplu 25% din 120 lei.",
      "en": "Solve real-life percent and discount problems, for example 25% off 120 lei."
    },
    "mechanic": "calculate",
    "starsReward": 3,
    "estimatedMinutes": 8,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/invatare"
  },
  {
    "id": "blueprint-math-11-12",
    "ageGroup": "11-12",
    "module": "learning",
    "level": 4,
    "title": {
      "ro": "Arhitectul: Arie și Perimetru",
      "en": "Blueprint Math: Area and Perimeter"
    },
    "objective": {
      "ro": "Calculează suprafața și gardul pentru o grădină din dreptunghiuri și pătrate.",
      "en": "Calculate the area and fencing for a garden made of rectangles and squares."
    },
    "mechanic": "calculate",
    "starsReward": 3,
    "estimatedMinutes": 9,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/invatare"
  },
  {
    "id": "grammar-arena-11-12",
    "ageGroup": "11-12",
    "module": "learning",
    "level": 4,
    "title": {
      "ro": "Gramatica în Acțiune",
      "en": "Grammar Arena"
    },
    "objective": {
      "ro": "Identifică părți de vorbire și timpuri verbale în RO și EN.",
      "en": "Identify parts of speech and verb tenses in RO and EN."
    },
    "mechanic": "grammar-sort",
    "starsReward": 3,
    "estimatedMinutes": 8,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/invatare"
  },
  {
    "id": "circuit-sandbox-11-12",
    "ageGroup": "11-12",
    "module": "learning",
    "level": 4,
    "title": {
      "ro": "Circuitul Electric Simplu",
      "en": "Circuit Sandbox"
    },
    "objective": {
      "ro": "Conectează bateria, firele, întrerupătorul și becul; circuit deschis vs închis.",
      "en": "Connect the battery, wires, switch and bulb; open vs closed circuit."
    },
    "mechanic": "circuit-build",
    "starsReward": 3,
    "estimatedMinutes": 9,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/invatare"
  },
  {
    "id": "world-capitals-11-12",
    "ageGroup": "11-12",
    "module": "learning",
    "level": 4,
    "title": {
      "ro": "Continentele și Capitalele",
      "en": "World Capitals Challenge"
    },
    "objective": {
      "ro": "Ghicește capitala din indicii progresive: continent, steag, primă literă.",
      "en": "Guess the capital from progressive hints: continent, flag, first letter."
    },
    "mechanic": "hint-quiz",
    "starsReward": 3,
    "estimatedMinutes": 8,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/invatare"
  },
  {
    "id": "logic-blocks-11-12",
    "ageGroup": "11-12",
    "module": "learning",
    "level": 4,
    "title": {
      "ro": "Algoritmi fără Cod",
      "en": "Logic Blocks"
    },
    "objective": {
      "ro": "Aranjează blocuri ÎNAINTE, STÂNGA, DREAPTA, REPETĂ pentru a ghida robotul la stea.",
      "en": "Arrange FORWARD, LEFT, RIGHT, REPEAT blocks to guide the robot to the star."
    },
    "mechanic": "block-code",
    "starsReward": 3,
    "estimatedMinutes": 9,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/invatare"
  },
  {
    "id": "eco-station-2040-11-12",
    "ageGroup": "11-12",
    "module": "adventures",
    "level": 4,
    "title": {
      "ro": "Misiunea: Stația Ecologică 2040",
      "en": "Mission: Eco Station 2040"
    },
    "objective": {
      "ro": "Echilibrează energia solară, apa curată și reciclarea în 5 decizii cu consecințe.",
      "en": "Balance solar energy, clean water and recycling across 5 consequential decisions."
    },
    "mechanic": "management",
    "starsReward": 3,
    "estimatedMinutes": 12,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/aventuri"
  },
  {
    "id": "bilingual-crossword-11-12",
    "ageGroup": "11-12",
    "module": "games",
    "level": 4,
    "title": {
      "ro": "Cuvinte Încrucișate Bilingve",
      "en": "Bilingual Crossword"
    },
    "objective": {
      "ro": "Indicii în română, răspunsuri în engleză — și invers.",
      "en": "Clues in Romanian, answers in English — and the other way round."
    },
    "mechanic": "crossword",
    "starsReward": 3,
    "estimatedMinutes": 10,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/jocuri"
  },
  {
    "id": "caesar-cipher-11-12",
    "ageGroup": "11-12",
    "module": "games",
    "level": 4,
    "title": {
      "ro": "Criptogramă Simplă (Cifrul lui Cezar)",
      "en": "Simple Cryptogram (Caesar Cipher)"
    },
    "objective": {
      "ro": "Descifrează mesajul secret mutând literele cu +1 sau +2 poziții.",
      "en": "Decode the secret message by shifting letters by +1 or +2 positions."
    },
    "mechanic": "cipher",
    "starsReward": 3,
    "estimatedMinutes": 8,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/jocuri"
  },
  {
    "id": "misinformation-detectives-11-12",
    "ageGroup": "11-12",
    "module": "stories",
    "level": 4,
    "title": {
      "ro": "Detectivii Dezinformării",
      "en": "Misinformation Detectives"
    },
    "objective": {
      "ro": "Verifică știri și mesaje suspecte în 3 scenarii de siguranță digitală.",
      "en": "Check suspicious news and messages in 3 digital-safety scenarios."
    },
    "mechanic": "scenario",
    "starsReward": 3,
    "estimatedMinutes": 10,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/povesti"
  },
  {
    "id": "planet-poster-11-12",
    "ageGroup": "11-12",
    "module": "creative",
    "level": 4,
    "title": {
      "ro": "Posterul Planetei Mele",
      "en": "My Planet Poster"
    },
    "objective": {
      "ro": "Creează un poster cu desen și slogan bilingv pentru apă sau păduri.",
      "en": "Create a poster with a drawing and a bilingual slogan for water or forests."
    },
    "mechanic": "poster",
    "starsReward": 3,
    "estimatedMinutes": 12,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/atelier"
  },
  {
    "id": "choices-responsibility-11-12",
    "ageGroup": "11-12",
    "module": "faith",
    "level": 4,
    "title": {
      "ro": "Alegeri și Responsabilitate",
      "en": "Choices and Responsibility"
    },
    "objective": {
      "ro": "Reflectează la scenarii morale zilnice, consecințe și iertare.",
      "en": "Reflect on everyday moral scenarios, consequences and forgiveness."
    },
    "mechanic": "reflection",
    "starsReward": 3,
    "estimatedMinutes": 8,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/credinta"
  },
  {
    "id": "civic-magic-words-3-4",
    "ageGroup": "3-4",
    "module": "adventures",
    "level": 1,
    "title": {
      "ro": "Cuvintele magice",
      "en": "Magic Words"
    },
    "objective": {
      "ro": "Alege cuvântul potrivit în mini-scene: Te rog, Mulțumesc, Iartă-mă, Bună ziua.",
      "en": "Choose the right word in mini-scenes: Please, Thank you, Sorry, Good morning."
    },
    "mechanic": "scenario",
    "starsReward": 3,
    "estimatedMinutes": 4,
    "offlineReady": true,
    "status": "existing",
    "guide": "gabriel",
    "section": "/aventuri"
  },
  {
    "id": "civic-sharing-3-4",
    "ageGroup": "3-4",
    "module": "adventures",
    "level": 1,
    "title": {
      "ro": "Împărțim și ne jucăm",
      "en": "Sharing Time"
    },
    "objective": {
      "ro": "Învață așteptatul rândului și împărțitul jucăriilor.",
      "en": "Learn waiting your turn and sharing toys."
    },
    "mechanic": "scenario",
    "starsReward": 3,
    "estimatedMinutes": 4,
    "offlineReady": true,
    "status": "existing",
    "guide": "gabriel",
    "section": "/aventuri"
  },
  {
    "id": "civic-helpers-3-4",
    "ageGroup": "3-4",
    "module": "adventures",
    "level": 1,
    "title": {
      "ro": "Cine ne ajută în oraș?",
      "en": "Community Helpers"
    },
    "objective": {
      "ro": "Asociază meseriile cu uneltele și vehiculele lor.",
      "en": "Match community jobs with their tools and vehicles."
    },
    "mechanic": "match",
    "starsReward": 3,
    "estimatedMinutes": 4,
    "offlineReady": true,
    "status": "existing",
    "guide": "gabriel",
    "section": "/aventuri"
  },
  {
    "id": "civic-safe-crossing-5-6",
    "ageGroup": "5-6",
    "module": "adventures",
    "level": 2,
    "title": {
      "ro": "Semaforul și trecerea",
      "en": "Safe Crossing"
    },
    "objective": {
      "ro": "Culorile semaforului și regulile de traversare pe zebră.",
      "en": "Traffic-light colours and zebra-crossing rules."
    },
    "mechanic": "scenario",
    "starsReward": 3,
    "estimatedMinutes": 5,
    "offlineReady": true,
    "status": "existing",
    "guide": "david",
    "section": "/aventuri"
  },
  {
    "id": "civic-recycling-5-6",
    "ageGroup": "5-6",
    "module": "adventures",
    "level": 2,
    "title": {
      "ro": "Reciclăm împreună",
      "en": "Sort the Recycling"
    },
    "objective": {
      "ro": "Sortează deșeurile în pubelele corecte.",
      "en": "Sort waste into the correct bins."
    },
    "mechanic": "sort",
    "starsReward": 3,
    "estimatedMinutes": 5,
    "offlineReady": true,
    "status": "existing",
    "guide": "david",
    "section": "/aventuri"
  },
  {
    "id": "civic-good-friend-5-6",
    "ageGroup": "5-6",
    "module": "adventures",
    "level": 2,
    "title": {
      "ro": "Prietenul bun",
      "en": "Good Friend Quiz"
    },
    "objective": {
      "ro": "Scenarii scurte despre ajutor și prietenie.",
      "en": "Short scenarios about helping and friendship."
    },
    "mechanic": "scenario",
    "starsReward": 3,
    "estimatedMinutes": 5,
    "offlineReady": true,
    "status": "existing",
    "guide": "david",
    "section": "/aventuri"
  },
  {
    "id": "civic-class-rules-7-10",
    "ageGroup": "7-10",
    "module": "adventures",
    "level": 3,
    "title": {
      "ro": "Constituția clasei",
      "en": "Classroom Rules Builder"
    },
    "objective": {
      "ro": "Alege cele 5 reguli corecte pentru un grup.",
      "en": "Choose the 5 fair rules for a group."
    },
    "mechanic": "builder",
    "starsReward": 3,
    "estimatedMinutes": 6,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/aventuri"
  },
  {
    "id": "civic-rights-duties-7-10",
    "ageGroup": "7-10",
    "module": "adventures",
    "level": 3,
    "title": {
      "ro": "Drepturi și responsabilități",
      "en": "Rights & Duties"
    },
    "objective": {
      "ro": "Potrivește fiecare drept al copilului cu responsabilitatea lui.",
      "en": "Match each child right with its responsibility."
    },
    "mechanic": "match",
    "starsReward": 3,
    "estimatedMinutes": 6,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/aventuri"
  },
  {
    "id": "civic-junior-mayor-7-10",
    "ageGroup": "7-10",
    "module": "adventures",
    "level": 3,
    "title": {
      "ro": "Simulare: Micii Primari",
      "en": "Junior Mayor"
    },
    "objective": {
      "ro": "Împarte bugetul de stele ale orașului între proiecte.",
      "en": "Share the city-star budget between projects."
    },
    "mechanic": "management",
    "starsReward": 3,
    "estimatedMinutes": 8,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/aventuri"
  },
  {
    "id": "civic-emergency-112-7-10",
    "ageGroup": "7-10",
    "module": "adventures",
    "level": 3,
    "title": {
      "ro": "Urgențe și 112",
      "en": "Emergency Helper"
    },
    "objective": {
      "ro": "Când suni la 112, ce spui și ce nu e o urgență.",
      "en": "When to call 112, what to say, and what is not an emergency."
    },
    "mechanic": "scenario",
    "starsReward": 3,
    "estimatedMinutes": 6,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/aventuri"
  },
  {
    "id": "civic-voting-11-12",
    "ageGroup": "11-12",
    "module": "adventures",
    "level": 4,
    "title": {
      "ro": "Cum funcționează votul și decizia de grup",
      "en": "How Decisions Work"
    },
    "objective": {
      "ro": "Vot majoritar, consens, argumentare și respect.",
      "en": "Majority voting, consensus, argumentation and respect."
    },
    "mechanic": "scenario",
    "starsReward": 3,
    "estimatedMinutes": 8,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/aventuri"
  },
  {
    "id": "civic-digital-citizen-11-12",
    "ageGroup": "11-12",
    "module": "adventures",
    "level": 4,
    "title": {
      "ro": "Cetățenie digitală",
      "en": "Digital Citizen"
    },
    "objective": {
      "ro": "Date personale, parole, cyberbullying și mesaje suspecte.",
      "en": "Personal data, passwords, cyberbullying and suspicious messages."
    },
    "mechanic": "scenario",
    "starsReward": 3,
    "estimatedMinutes": 8,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/aventuri"
  },
  {
    "id": "civic-volunteering-11-12",
    "ageGroup": "11-12",
    "module": "adventures",
    "level": 4,
    "title": {
      "ro": "Voluntariat și buget participativ",
      "en": "Volunteering & Participatory Budget"
    },
    "objective": {
      "ro": "Alege o cauză comunitară și construiește un plan în 3 pași.",
      "en": "Choose a community cause and build a 3-step plan."
    },
    "mechanic": "builder",
    "starsReward": 3,
    "estimatedMinutes": 10,
    "offlineReady": true,
    "status": "existing",
    "guide": "liana",
    "section": "/aventuri"
  }
]
