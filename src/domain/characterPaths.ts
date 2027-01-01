// Character paths (trasee de personaj): one distinct journey per guide —
// Gabriel (3–4), David (5–6), Liana (7–10) — with chapters, missions,
// dialogues and child-language objectives. Missions point at existing
// catalog activities (same progress ids), so a finished activity ticks
// its mission automatically; nothing new is recorded and free access to
// every activity stays open. No locks, no penalties, nothing is lost.
import type { ActivityProgress } from './models'
import type { GuideId } from './ageCategories'

export type Bilingual = { ro: string; en: string }

export type PathMission = {
  /** Existing catalog/progress activity id — completing it ticks the mission. */
  activityId: string
  section: '/invatare' | '/jocuri' | '/aventuri' | '/povesti' | '/atelier' | '/credinta'
  icon: string
  title: Bilingual
  /** Objective in child language: what "done" looks like. */
  objective: Bilingual
  /** What the character says before this mission. */
  dialogueBefore: Bilingual
}

export type PathChapter = {
  title: Bilingual
  /** What the character says when the whole chapter is finished. */
  dialogueEnd: Bilingual
  missions: PathMission[]
}

export type CharacterPath = {
  guideId: GuideId
  title: Bilingual
  /** What the character says at the start of the journey. */
  dialogueIntro: Bilingual
  /** What the character says when every mission is done. */
  dialogueFinale: Bilingual
  chapters: PathChapter[]
}

export const characterPaths: CharacterPath[] = [
  {
    guideId: 'gabriel',
    title: { ro: 'Prima mea aventură', en: 'My First Adventure' },
    dialogueIntro: {
      ro: 'Salut! Sunt Gabriel. Mergem încet, împreună. Tu poți!',
      en: 'Hi! I am Gabriel. We go slowly, together. You can do it!'
    },
    dialogueFinale: {
      ro: 'Bravo, bravo! Ai terminat aventura mea. Sunt mândru de tine!',
      en: 'Hooray, hooray! You finished my adventure. I am proud of you!'
    },
    chapters: [
      {
        title: { ro: 'Prieteni și culori', en: 'Friends and Colors' },
        dialogueEnd: {
          ro: 'Ai spus cuvinte frumoase. Ai găsit culori. Ești un prieten bun!',
          en: 'You said kind words. You found colors. You are a good friend!'
        },
        missions: [
          {
            activityId: 'civic-magic-words-3-4', section: '/aventuri', icon: '💬',
            title: { ro: 'Cuvintele magice', en: 'Magic Words' },
            objective: { ro: 'Spune „te rog”, „mulțumesc” și „iartă-mă” la locul potrivit.', en: 'Say “please”, “thank you” and “sorry” in the right place.' },
            dialogueBefore: { ro: 'Cuvintele frumoase deschid uși. Hai să le spunem!', en: 'Kind words open doors. Let’s say them!' }
          },
          {
            activityId: 'color-hunt-3-4', section: '/invatare', icon: '🎨',
            title: { ro: 'Vânătoarea de Culori', en: 'Color Hunt' },
            objective: { ro: 'Atinge toate lucrurile de culoarea cerută.', en: 'Tap all the things in the color I ask for.' },
            dialogueBefore: { ro: 'Uite, culori peste tot! Găsești roșul?', en: 'Look, colors everywhere! Can you find red?' }
          },
          {
            activityId: 'magic-shapes-3-4', section: '/invatare', icon: '⭐',
            title: { ro: 'Formele Fermecate', en: 'Magic Shapes' },
            objective: { ro: 'Găsește forma care se potrivește în contur.', en: 'Find the shape that fits the outline.' },
            dialogueBefore: { ro: 'Cercul e rotund. Steaua strălucește. Care e care?', en: 'The circle is round. The star shines. Which is which?' }
          }
        ]
      },
      {
        title: { ro: 'Animale și inimă bună', en: 'Animals and a Kind Heart' },
        dialogueEnd: {
          ro: 'Ai ascultat animalele. Ai împărțit. Ai ajutat. Inimă bună!',
          en: 'You listened to the animals. You shared. You helped. Kind heart!'
        },
        missions: [
          {
            activityId: 'animal-sounds-3-4', section: '/invatare', icon: '🐮',
            title: { ro: 'Sunetele Animalelor', en: 'Animal Sounds' },
            objective: { ro: 'Ascultă sunetul și atinge animalul potrivit.', en: 'Listen to the sound and tap the right animal.' },
            dialogueBefore: { ro: 'Muuu! Cine face așa? Ascultă bine!', en: 'Moo! Who makes that sound? Listen well!' }
          },
          {
            activityId: 'civic-sharing-3-4', section: '/aventuri', icon: '🧸',
            title: { ro: 'Împărțim și ne jucăm', en: 'Sharing Time' },
            objective: { ro: 'Așteaptă rândul și împarte jucăriile cu prietenii.', en: 'Wait for your turn and share toys with friends.' },
            dialogueBefore: { ro: 'Ne jucăm pe rând. Așa e frumos!', en: 'We take turns. That is the kind way!' }
          },
          {
            activityId: 'hedgehog-leaf-3-4', section: '/povesti', icon: '🦔',
            title: { ro: 'Ariciul care și-a pierdut frunza', en: 'The Hedgehog’s Leaf' },
            objective: { ro: 'Ajută ariciul să-și găsească frunza, până la sfârșit.', en: 'Help the hedgehog find his leaf, all the way to the end.' },
            dialogueBefore: { ro: 'Ariciul e trist. Îl ajutăm împreună?', en: 'The hedgehog is sad. Shall we help him together?' }
          },
          {
            activityId: 'who-made-sun-3-4', section: '/credinta', icon: '☀️',
            title: { ro: 'Cine a făcut soarele și florile?', en: 'Who Made the Sun?' },
            objective: { ro: 'Trezește soarele, florile și păsările și spune mulțumesc.', en: 'Wake up the sun, the flowers and the birds, and say thank you.' },
            dialogueBefore: { ro: 'Soarele ne încălzește. Spunem mulțumesc!', en: 'The sun keeps us warm. We say thank you!' }
          }
        ]
      }
    ]
  },
  {
    guideId: 'david',
    title: { ro: 'Descoperitorul', en: 'The Discoverer' },
    dialogueIntro: {
      ro: 'Salut, exploratorule! Sunt David. Am o hartă cu 8 misiuni: litere, cifre și orașul nostru. Ești gata de drum?',
      en: 'Hi, explorer! I am David. I have a map with 8 missions: letters, numbers and our town. Ready for the road?'
    },
    dialogueFinale: {
      ro: 'Ai terminat tot traseul, descoperitorule! Litere, cifre, reguli și o inimă bună — asta înseamnă explorator adevărat.',
      en: 'You finished the whole path, discoverer! Letters, numbers, rules and a kind heart — that is a true explorer.'
    },
    chapters: [
      {
        title: { ro: 'Litere și cifre', en: 'Letters and Numbers' },
        dialogueEnd: {
          ro: 'Capitol încheiat! Literele nu mai au secrete pentru tine, iar cifrele te ascultă. Mergem în oraș?',
          en: 'Chapter done! Letters hold no secrets for you now, and numbers listen to you. Shall we go into town?'
        },
        missions: [
          {
            activityId: 'first-letter-5-6', section: '/invatare', icon: '🔤',
            title: { ro: 'Cu ce literă începe?', en: 'First Letter Match' },
            objective: { ro: 'Găsește litera cu care începe fiecare cuvânt ilustrat.', en: 'Find the letter each pictured word starts with.' },
            dialogueBefore: { ro: 'Prima misiune: cuvintele și-au pierdut prima literă. Le-o găsești tu?', en: 'First mission: the words lost their first letter. Can you find it?' }
          },
          {
            activityId: 'clap-syllables-5-6', section: '/invatare', icon: '👏',
            title: { ro: 'Desparte în silabe cu bătăi de palme', en: 'Clap the Syllables' },
            objective: { ro: 'Bate din palme o dată pentru fiecare silabă, ca ma-mă.', en: 'Clap once for every syllable, like ma-mă.' },
            dialogueBefore: { ro: 'Știi că cuvintele se pot cânta pe bucăți? Bate toba cu mine!', en: 'Did you know words can be sung in pieces? Beat the drum with me!' }
          },
          {
            activityId: 'bridge-of-numbers-5-6', section: '/aventuri', icon: '🌉',
            title: { ro: 'Misiunea: Podul Cifrelor', en: 'Bridge of Numbers' },
            objective: { ro: 'Repară podul punând scândura cu numărul potrivit.', en: 'Fix the bridge by placing the plank with the right number.' },
            dialogueBefore: { ro: 'Podul e rupt și râul curge repede! Numerele lipsă sunt scândurile. Le pui tu?', en: 'The bridge is broken and the river runs fast! The missing numbers are the planks. Will you place them?' }
          },
          {
            activityId: 'abacus-math-5-6', section: '/invatare', icon: '🧮',
            title: { ro: 'Adunări pe Degete & Abac (1–20)', en: 'Finger & Abacus Math (1–20)' },
            objective: { ro: 'Socotește cu mărgelele abacului până la 20.', en: 'Count with the abacus beads up to 20.' },
            dialogueBefore: { ro: 'Mărgelele abacului sunt comoara mea secretă pentru socotit. Ți-o arăt!', en: 'The abacus beads are my secret treasure for counting. Let me show you!' }
          }
        ]
      },
      {
        title: { ro: 'Orașul meu bun', en: 'My Kind Town' },
        dialogueEnd: {
          ro: 'Orașul e mai sigur și mai curat datorită ție. Exploratorii adevărați au grijă de locul unde trăiesc!',
          en: 'The town is safer and cleaner thanks to you. True explorers take care of the place they live in!'
        },
        missions: [
          {
            activityId: 'civic-safe-crossing-5-6', section: '/aventuri', icon: '🚦',
            title: { ro: 'Semaforul și trecerea', en: 'Safe Crossing' },
            objective: { ro: 'Traversează numai pe zebră și numai la verde.', en: 'Cross only on the zebra crossing and only on green.' },
            dialogueBefore: { ro: 'Stop! Semaforul e roșu. Un explorator deștept așteaptă. Ce faci la verde?', en: 'Stop! The light is red. A smart explorer waits. What do you do on green?' }
          },
          {
            activityId: 'civic-recycling-5-6', section: '/aventuri', icon: '♻️',
            title: { ro: 'Reciclăm împreună', en: 'Sort the Recycling' },
            objective: { ro: 'Pune fiecare deșeu în pubela lui: hârtie, plastic, sticlă, resturi.', en: 'Put each waste in its bin: paper, plastic, glass, scraps.' },
            dialogueBefore: { ro: 'Misiune de curățenie! Fiecare lucru are casa lui. Le sortăm?', en: 'Clean-up mission! Everything has its own home. Shall we sort them?' }
          },
          {
            activityId: 'house-from-shapes-5-6', section: '/atelier', icon: '🏠',
            title: { ro: 'Construiește o Casă din Forme', en: 'Build a House from Shapes' },
            objective: { ro: 'Construiește casa din pătrat, triunghi, dreptunghiuri și cerc.', en: 'Build the house from a square, triangle, rectangles and a circle.' },
            dialogueBefore: { ro: 'Acum construim! O casă din forme, cu soare deasupra. Tu ești arhitectul!', en: 'Now we build! A house from shapes, with a sun above. You are the architect!' }
          },
          {
            activityId: 'kindness-shared-5-6', section: '/credinta', icon: '🍎',
            title: { ro: 'Bunătatea se Împarte', en: 'Kindness Is Shared' },
            objective: { ro: 'Alege fapta bună în fiecare dintre cele 3 întâmplări.', en: 'Choose the kind deed in each of the 3 stories.' },
            dialogueBefore: { ro: 'Ultima misiune e cea mai importantă: bunătatea. Ea crește când o împarți!', en: 'The last mission is the most important: kindness. It grows when you share it!' }
          }
        ]
      }
    ]
  },
  {
    guideId: 'liana',
    title: { ro: 'Căutătoarea de cunoaștere', en: 'The Knowledge Seeker' },
    dialogueIntro: {
      ro: 'Bună! Sunt Liana. Traseul meu are 8 misiuni pentru minți curioase: de la harta României până la cetățenia digitală. Nu te grăbi — gândește, apoi alege.',
      en: 'Hello! I am Liana. My path has 8 missions for curious minds: from the map of Romania to digital citizenship. Do not rush — think, then choose.'
    },
    dialogueFinale: {
      ro: 'Ai parcurs tot traseul! Cunoști țara, cerul, regulile și lumea digitală. Acum ești și tu căutător de cunoaștere.',
      en: 'You walked the whole path! You know the country, the sky, the rules and the digital world. Now you are a knowledge seeker too.'
    },
    chapters: [
      {
        title: { ro: 'Lumea mare', en: 'The Wide World' },
        dialogueEnd: {
          ro: 'Ai călătorit prin țară și printre planete fără să ieși din cameră. Asta face cunoașterea!',
          en: 'You traveled through the country and among the planets without leaving your room. That is what knowledge does!'
        },
        missions: [
          {
            activityId: 'romania-map-7-10', section: '/invatare', icon: '🗺️',
            title: { ro: 'Harta României', en: 'Romania Explorer' },
            objective: { ro: 'Așază fiecare oraș în regiunea lui istorică: Oltenia, Moldova, Transilvania…', en: 'Place each city in its historical region: Oltenia, Moldova, Transylvania…' },
            dialogueBefore: { ro: 'Știi în ce regiune e Craiova? Hai să descoperim harta împreună, oraș cu oraș.', en: 'Do you know which region Craiova is in? Let’s discover the map together, city by city.' }
          },
          {
            activityId: 'solar-system-7-10', section: '/invatare', icon: '🪐',
            title: { ro: 'Sistemul Solar', en: 'Solar System Builder' },
            objective: { ro: 'Așază cele 8 planete în ordine, de la Soare spre exterior.', en: 'Place the 8 planets in order, from the Sun outward.' },
            dialogueBefore: { ro: 'De la hartă, la cer! Mercur e primul. Dar după Marte, cine urmează?', en: 'From the map to the sky! Mercury is first. But after Mars, who comes next?' }
          },
          {
            activityId: 'castle-enigma-7-10', section: '/aventuri', icon: '🏰',
            title: { ro: 'Misiunea: Enigma Castelului', en: 'Castle Enigma' },
            objective: { ro: 'Treci prin cele 5 camere: matematică, cuvinte, geografie, logică și engleză.', en: 'Pass through the 5 rooms: maths, words, geography, logic and English.' },
            dialogueBefore: { ro: 'Castelul are 5 uși încuiate cu enigme. Fiecare răspuns corect deschide una. Intrăm?', en: 'The castle has 5 doors locked with riddles. Every right answer opens one. Shall we enter?' }
          },
          {
            activityId: 'percent-quest-11-12', section: '/invatare', icon: '🎒',
            title: { ro: 'Calculatorul de Procente & Reduceri', en: 'Percent Quest' },
            objective: { ro: 'Calculează reduceri reale: cât plătești pentru un rucsac de 120 de lei redus cu 25%?', en: 'Work out real discounts: what do you pay for a 120-lei backpack at 25% off?' },
            dialogueBefore: { ro: 'Matematica din viața reală: reduceri, economii, prețuri. Aici procentele devin prieteni.', en: 'Real-life maths: discounts, savings, prices. Here percentages become friends.' }
          }
        ]
      },
      {
        title: { ro: 'Cetățean cu minte', en: 'A Thoughtful Citizen' },
        dialogueEnd: {
          ro: 'Reguli drepte, drepturi respectate, minte limpede online. Așa se construiește o comunitate bună!',
          en: 'Fair rules, respected rights, a clear mind online. That is how a good community is built!'
        },
        missions: [
          {
            activityId: 'civic-class-rules-7-10', section: '/aventuri', icon: '📜',
            title: { ro: 'Constituția clasei', en: 'Classroom Rules Builder' },
            objective: { ro: 'Alege cele 5 reguli corecte pentru un grup care se respectă.', en: 'Choose the 5 fair rules for a group that respects each other.' },
            dialogueBefore: { ro: 'O clasă bună își scrie singură regulile. Care 5 reguli sunt drepte pentru toți?', en: 'A good class writes its own rules. Which 5 rules are fair for everyone?' }
          },
          {
            activityId: 'civic-rights-duties-7-10', section: '/aventuri', icon: '⚖️',
            title: { ro: 'Drepturi și responsabilități', en: 'Rights & Duties' },
            objective: { ro: 'Potrivește fiecare drept al copilului cu responsabilitatea lui.', en: 'Match each child’s right with its responsibility.' },
            dialogueBefore: { ro: 'Dreptul la joacă vine cu o responsabilitate. Știi care? Hai să le potrivim.', en: 'The right to play comes with a responsibility. Do you know which? Let’s match them.' }
          },
          {
            activityId: 'civic-digital-citizen-11-12', section: '/aventuri', icon: '🛡️',
            title: { ro: 'Cetățenie digitală', en: 'Digital Citizen' },
            objective: { ro: 'Protejează-ți datele, parolele și prietenii în lumea online.', en: 'Protect your data, passwords and friends in the online world.' },
            dialogueBefore: { ro: 'Online ești tot tu — cu aceleași reguli de bun-simț. Ce faci cu un mesaj suspect?', en: 'Online you are still you — with the same common-sense rules. What do you do with a suspicious message?' }
          },
          {
            activityId: 'choices-responsibility-11-12', section: '/credinta', icon: '🕊️',
            title: { ro: 'Alegeri și Responsabilitate', en: 'Choices & Responsibility' },
            objective: { ro: 'Gândește consecințele și iertarea în 3 scenarii din viața reală.', en: 'Think about consequences and forgiveness in 3 real-life scenarios.' },
            dialogueBefore: { ro: 'Ultima misiune nu are răspuns grăbit: un portofel găsit, un coleg exclus, o vază spartă. Tu ce alegi?', en: 'The last mission has no rushed answer: a found wallet, an excluded classmate, a broken vase. What do you choose?' }
          }
        ]
      }
    ]
  }
]

export function pathForGuide(guideId: GuideId): CharacterPath {
  return characterPaths.find((path) => path.guideId === guideId) ?? characterPaths[1]
}

export type MissionState = 'done' | 'next' | 'todo'

export type PathProgress = {
  done: number
  total: number
  /** Index of the first unfinished mission in flattened order, -1 when complete. */
  nextIndex: number
  complete: boolean
  /** Per-mission state in flattened chapter order. */
  states: MissionState[]
  /** Chapters fully finished, by chapter index. */
  chaptersDone: boolean[]
}

/**
 * Mission progress derived from the real activity progress records.
 * Without a profile (progress = null) nothing is invented: every
 * mission is simply waiting, with the first one highlighted.
 */
export function pathProgress(path: CharacterPath, progress: ActivityProgress[] | null): PathProgress {
  const finished = new Set(
    (progress ?? []).filter((item) => item.completed).map((item) => item.activityId)
  )
  const flat = path.chapters.flatMap((chapter) => chapter.missions)
  const doneFlags = flat.map((mission) => finished.has(mission.activityId))
  const nextIndex = doneFlags.indexOf(false)
  const states: MissionState[] = doneFlags.map((done, index) =>
    done ? 'done' : index === nextIndex ? 'next' : 'todo'
  )
  const chaptersDone = path.chapters.map((chapter) =>
    chapter.missions.every((mission) => finished.has(mission.activityId))
  )
  const done = doneFlags.filter(Boolean).length
  return {
    done,
    total: flat.length,
    nextIndex,
    complete: done === flat.length,
    states,
    chaptersDone
  }
}
