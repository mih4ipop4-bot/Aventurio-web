// Aventurio 2.0 platform phase 2 — daily return systems, all local.
// Daily adventure (deterministic per day + age category), explorer passport
// badges derived from real progress, weekly parent recommendations from
// existing scores, printable SVG sheets, and school/weekend screen limits.
// Nothing here talks to a network; the only storage is localStorage for the
// cumulative adventure-days set (never a punishing streak).
import type { ActivityProgress, AppSettings } from './models'
import type { AgeCategoryId } from './ageCategories'
import { explorerStars, islandForActivity, type IslandId } from './explorerStars'
import { getActivityPresentation } from './progressPresentation'

export type Bilingual = { ro: string; en: string }

export function localDayKey(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

/* ---------------- Daily adventure ---------------- */

export type DailyQuestion = {
  kind: 'language' | 'logic'
  prompt: Bilingual
  options: Bilingual[]
  answer: number
  praise: Bilingual
}
export type DailyAdventure = {
  dayKey: string
  category: AgeCategoryId
  language: DailyQuestion
  logic: DailyQuestion
  curiosity: Bilingual
}

const q = (
  kind: DailyQuestion['kind'],
  promptRo: string, promptEn: string,
  options: Array<[string, string]>, answer: number,
  praiseRo: string, praiseEn: string
): DailyQuestion => ({
  kind,
  prompt: { ro: promptRo, en: promptEn },
  options: options.map(([ro, en]) => ({ ro, en })),
  answer,
  praise: { ro: praiseRo, en: praiseEn }
})

const languagePool: Record<AgeCategoryId, DailyQuestion[]> = {
  early: [
    q('language', 'Ce culoare are soarele? ☀️', 'What colour is the sun? ☀️', [['Galben', 'Yellow'], ['Albastru', 'Blue'], ['Verde', 'Green']], 0, 'Da! Soarele strălucește galben!', 'Yes! The sun shines yellow!'),
    q('language', 'Cum face pisica? 🐱', 'What sound does a cat make? 🐱', [['Miau', 'Meow'], ['Ham', 'Woof'], ['Mu', 'Moo']], 0, 'Miau! Exact așa!', 'Meow! Exactly!'),
    q('language', 'Care este un fruct? 🍎', 'Which one is a fruit? 🍎', [['Măr', 'Apple'], ['Mașină', 'Car'], ['Scaun', 'Chair']], 0, 'Bravo! Mărul e un fruct bun!', 'Well done! An apple is a tasty fruit!'),
    q('language', 'Cu ce literă începe „mama”?', 'Which letter starts “mama” (mum)?', [['M', 'M'], ['P', 'P'], ['S', 'S']], 0, 'M de la mama! Minunat!', 'M for mama! Wonderful!')
  ],
  preschool: [
    q('language', 'Cu ce literă începe „șarpe”? 🐍', 'Which letter starts “șarpe” (snake)? 🐍', [['Ș', 'Ș'], ['S', 'S'], ['Ț', 'Ț']], 0, 'Ș cu căciuliță, bravo!', 'Ș with its little hat, well done!'),
    q('language', 'Câte silabe are „bu-ni-că”?', 'How many syllables in “bu-ni-că” (grandma)?', [['3', '3'], ['2', '2'], ['4', '4']], 0, 'Trei bătăi de palme, exact!', 'Three claps, exactly!'),
    q('language', 'Cum se spune „câine” în engleză? 🐶', 'How do you say “câine” in English? 🐶', [['Dog', 'Dog'], ['Cat', 'Cat'], ['Sun', 'Sun']], 0, 'Dog! Prietenul credincios!', 'Dog! The loyal friend!'),
    q('language', 'Care cuvânt rimează cu „floare”? 🌸', 'Which word rhymes with “floare” (flower)? 🌸', [['Soare', 'Soare (sun)'], ['Măr', 'Măr (apple)'], ['Pește', 'Pește (fish)']], 0, 'Floare–soare, ce frumos sună!', 'Floare–soare, how lovely it sounds!')
  ],
  primary: [
    q('language', 'Care este antonimul lui „curajos”?', 'What is the opposite of “curajos” (brave)?', [['Fricos', 'Fricos (fearful)'], ['Puternic', 'Puternic (strong)'], ['Vesel', 'Vesel (cheerful)']], 0, 'Exact! Curajos ↔ fricos.', 'Exactly! Brave ↔ fearful.'),
    q('language', 'Cum se spune „bibliotecă” în engleză? 📚', 'How do you say “bibliotecă” in English? 📚', [['Library', 'Library'], ['Bakery', 'Bakery'], ['Station', 'Station']], 0, 'Library — locul poveștilor!', 'Library — the place of stories!'),
    q('language', 'Care propoziție este corectă?', 'Which Romanian sentence is correct?', [['Copiii citesc o carte.', 'Copiii citesc o carte.'], ['Copiii citește o carte.', 'Copiii citește o carte.'], ['Copiii citim o carte.', 'Copiii citim o carte.']], 0, 'Perfect! Copiii citesc.', 'Perfect! The children read.'),
    q('language', 'Ce înseamnă „a descoperi”?', 'What does “a descoperi” mean?', [['A găsi ceva nou', 'To find something new'], ['A ascunde', 'To hide'], ['A uita', 'To forget']], 0, 'Da! Exploratorii descoperă!', 'Yes! Explorers discover!')
  ]
}

const logicPool: Record<AgeCategoryId, DailyQuestion[]> = {
  early: [
    q('logic', 'Câte stele vezi? ⭐⭐⭐', 'How many stars do you see? ⭐⭐⭐', [['3', '3'], ['2', '2'], ['5', '5']], 0, 'Trei stele strălucitoare!', 'Three shining stars!'),
    q('logic', 'Ce urmează? 🍎🍌🍎🍌 ?', 'What comes next? 🍎🍌🍎🍌 ?', [['🍎', '🍎'], ['🍌', '🍌'], ['🍇', '🍇']], 0, 'Măr, banană, măr, banană, măr!', 'Apple, banana, apple, banana, apple!'),
    q('logic', 'Care este mai mare? 🐘 sau 🐭', 'Which is bigger? 🐘 or 🐭', [['Elefantul', 'The elephant'], ['Șoricelul', 'The mouse']], 0, 'Elefantul, desigur!', 'The elephant, of course!'),
    q('logic', 'Cât face 2 + 1?', 'What is 2 + 1?', [['3', '3'], ['2', '2'], ['4', '4']], 0, 'Trei! Ai numărat bine!', 'Three! Great counting!')
  ],
  preschool: [
    q('logic', 'Cât face 7 + 5?', 'What is 7 + 5?', [['12', '12'], ['11', '11'], ['13', '13']], 0, '12! Socoteală sigură!', '12! Steady counting!'),
    q('logic', 'Ce urmează? 2, 4, 6, ?', 'What comes next? 2, 4, 6, ?', [['8', '8'], ['7', '7'], ['9', '9']], 0, 'Din doi în doi: 8!', 'Counting by twos: 8!'),
    q('logic', 'Cât face 14 − 6?', 'What is 14 − 6?', [['8', '8'], ['9', '9'], ['7', '7']], 0, '8! Exact!', '8! Exactly!'),
    q('logic', 'Care formă are 3 laturi?', 'Which shape has 3 sides?', [['Triunghiul', 'The triangle'], ['Pătratul', 'The square'], ['Cercul', 'The circle']], 0, 'Triunghiul are trei laturi!', 'A triangle has three sides!')
  ],
  primary: [
    q('logic', 'Cât face 6 × 7?', 'What is 6 × 7?', [['42', '42'], ['36', '36'], ['48', '48']], 0, '42! Tabla înmulțirii e cu tine!', '42! Times tables are on your side!'),
    q('logic', 'Ce urmează? 3, 6, 12, 24, ?', 'What comes next? 3, 6, 12, 24, ?', [['48', '48'], ['30', '30'], ['36', '36']], 0, 'Se dublează: 48!', 'It doubles: 48!'),
    q('logic', 'Dacă 1 măr = 2 pere, câte pere fac 3 mere?', 'If 1 apple = 2 pears, how many pears are 3 apples?', [['6', '6'], ['5', '5'], ['9', '9']], 0, '6 pere! Balanța e dreaptă!', '6 pears! The scale is balanced!'),
    q('logic', 'Cât este 1/2 din 18?', 'What is 1/2 of 18?', [['9', '9'], ['8', '8'], ['10', '10']], 0, '9, jumătate perfectă!', '9, a perfect half!')
  ]
}

const curiosityPool: Record<AgeCategoryId, Bilingual[]> = {
  early: [
    { ro: 'Știai că bufnița își poate întoarce capul aproape de jur împrejur? 🦉', en: 'Did you know an owl can turn its head almost all the way around? 🦉' },
    { ro: 'Știai că soarele ne încălzește și ajută florile să crească? ☀️🌸', en: 'Did you know the sun warms us and helps flowers grow? ☀️🌸' },
    { ro: 'Știai că un melc își poartă casa în spate? 🐌', en: 'Did you know a snail carries its house on its back? 🐌' },
    { ro: 'Știai că curcubeul are șapte culori? 🌈', en: 'Did you know a rainbow has seven colours? 🌈' }
  ],
  preschool: [
    { ro: 'Știai că albinele dansează ca să le arate prietenelor unde sunt florile? 🐝', en: 'Did you know bees dance to show their friends where the flowers are? 🐝' },
    { ro: 'Știai că Luna nu luminează singură, ci reflectă lumina Soarelui? 🌙', en: 'Did you know the Moon does not shine by itself, but reflects sunlight? 🌙' },
    { ro: 'Știai că inima ta bate de peste 100.000 de ori într-o zi? ❤️', en: 'Did you know your heart beats over 100,000 times in a day? ❤️' },
    { ro: 'Știai că frunzele își schimbă culoarea toamna pentru că se odihnesc? 🍂', en: 'Did you know leaves change colour in autumn because they are resting? 🍂' }
  ],
  primary: [
    { ro: 'Știai că râsul din Carpați are smocuri de păr pe urechi și vede foarte bine noaptea? 🐱', en: 'Did you know the Carpathian lynx has ear tufts and sees very well at night? 🐱' },
    { ro: 'Știai că lumina Soarelui ajunge la noi în aproximativ 8 minute? ☀️', en: 'Did you know sunlight takes about 8 minutes to reach us? ☀️' },
    { ro: 'Știai că Dunărea trece prin 10 țări înainte să ajungă la Marea Neagră? 🌊', en: 'Did you know the Danube flows through 10 countries before reaching the Black Sea? 🌊' },
    { ro: 'Știai că gheața plutește pentru că este mai ușoară decât apa lichidă? 🧊', en: 'Did you know ice floats because it is lighter than liquid water? 🧊' }
  ]
}

function hashSeed(text: string): number {
  let hash = 2166136261
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return Math.abs(hash)
}

/** Same day + same category always yields the same adventure. */
export function dailyAdventure(date: Date, category: AgeCategoryId): DailyAdventure {
  const dayKey = localDayKey(date)
  const seed = hashSeed(`${dayKey}:${category}`)
  const pick = <T,>(pool: T[], salt: number) => pool[(seed + salt * 7) % pool.length]
  return {
    dayKey,
    category,
    language: pick(languagePool[category], 1),
    logic: pick(logicPool[category], 2),
    curiosity: pick(curiosityPool[category], 3)
  }
}

export function dailyActivityId(dayKey: string): string {
  return `daily-adventure-${dayKey}`
}

/* Cumulative adventure days — grows forever, never resets as punishment. */
const daysKey = (profileId: string | null) => `aventurio-adventure-days-${profileId ?? 'guest'}`

export function readAdventureDays(profileId: string | null): string[] {
  try {
    const raw = window.localStorage.getItem(daysKey(profileId))
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((d): d is string => typeof d === 'string') : []
  } catch { return [] }
}

export function recordAdventureDay(profileId: string | null, dayKey: string): string[] {
  const days = readAdventureDays(profileId)
  if (!days.includes(dayKey)) {
    days.push(dayKey)
    try { window.localStorage.setItem(daysKey(profileId), JSON.stringify(days)) } catch { /* preference only */ }
  }
  return days
}

/* ---------------- Explorer passport badges ---------------- */

export type PassportBadge = {
  id: string
  icon: string
  title: Bilingual
  description: Bilingual
  earned: boolean
  current: number
  target: number
}

type BadgeRule = {
  id: string
  icon: string
  title: Bilingual
  description: Bilingual
  target: number
  count: (progress: ActivityProgress[]) => number
}

const completedMatching = (progress: ActivityProgress[], test: (id: string) => boolean) =>
  progress.filter((item) => item.completed && test(item.activityId)).length
const islandStars = (progress: ActivityProgress[], island: IslandId) => explorerStars(progress).byIsland[island]

const badgeRules: BadgeRule[] = [
  {
    id: 'diacritics-master', icon: '🔤', target: 3,
    title: { ro: 'Maestrul Diacriticelor', en: 'Diacritics Master' },
    description: { ro: 'Termină 3 activități cu litere și cuvinte.', en: 'Finish 3 letter and word activities.' },
    count: (p) => completedMatching(p, (id) => id.startsWith('trace-') || id.startsWith('first-letter') || id.startsWith('clap-syllables') || id.startsWith('word-detective'))
  },
  {
    id: 'space-explorer', icon: '🚀', target: 2,
    title: { ro: 'Explorator Spațial', en: 'Space Explorer' },
    description: { ro: 'Termină Sistemul Solar și Nava Spațială.', en: 'Finish the Solar System and the Spaceship.' },
    count: (p) => completedMatching(p, (id) => id.startsWith('solar-system') || id.startsWith('spaceship-design'))
  },
  {
    id: 'animal-friend', icon: '🦊', target: 2,
    title: { ro: 'Prietenul Animalelor', en: 'Animal Friend' },
    description: { ro: 'Termină 2 activități cu animale.', en: 'Finish 2 animal activities.' },
    count: (p) => completedMatching(p, (id) => id.startsWith('animal-sounds') || id.startsWith('reading-carpathians') || id.startsWith('hedgehog-leaf') || id.startsWith('maya-bee'))
  },
  {
    id: 'brave-reader', icon: '📖', target: 9,
    title: { ro: 'Cititor Curajos', en: 'Brave Reader' },
    description: { ro: 'Adună 9 stele pe insula Poveștilor.', en: 'Collect 9 stars on the Stories island.' },
    count: (p) => islandStars(p, 'stories')
  },
  {
    id: 'mathematician', icon: '🧮', target: 9,
    title: { ro: 'Matematician', en: 'Mathematician' },
    description: { ro: 'Termină 3 activități de matematică.', en: 'Finish 3 maths activities.' },
    count: (p) => completedMatching(p, (id) => id.startsWith('math-') || id.startsWith('abacus-math') || id.startsWith('times-table') || id.startsWith('fraction-pizza') || id.startsWith('counting-') || id.startsWith('number-train')) * 3
  },
  {
    id: 'artist', icon: '🎨', target: 9,
    title: { ro: 'Artist', en: 'Artist' },
    description: { ro: 'Adună 9 stele în Atelierul creativ.', en: 'Collect 9 stars in the Creative studio.' },
    count: (p) => islandStars(p, 'creative')
  },
  {
    id: 'kind-heart', icon: '💛', target: 6,
    title: { ro: 'Inimă Bună', en: 'Kind Heart' },
    description: { ro: 'Adună 6 stele în Colțul credinței.', en: 'Collect 6 stars in the Faith corner.' },
    count: (p) => islandStars(p, 'faith')
  },
  {
    id: 'daily-explorer', icon: '🌅', target: 3,
    title: { ro: 'Explorator Zilnic', en: 'Daily Explorer' },
    description: { ro: 'Termină Aventura Zilnică în 3 zile diferite.', en: 'Finish the Daily Adventure on 3 different days.' },
    count: (p) => completedMatching(p, (id) => id.startsWith('daily-adventure-'))
  },
  {
    id: 'island-hopper', icon: '🗺️', target: 6,
    title: { ro: 'Călător pe Insule', en: 'Island Hopper' },
    description: { ro: 'Câștigă stele pe toate cele 6 insule.', en: 'Earn stars on all 6 islands.' },
    count: (p) => Object.values(explorerStars(p).byIsland).filter((stars) => stars > 0).length
  },
  {
    id: 'star-collector', icon: '⭐', target: 30,
    title: { ro: 'Colecționar de Stele', en: 'Star Collector' },
    description: { ro: 'Adună 30 de stele de explorator.', en: 'Collect 30 explorer stars.' },
    count: (p) => explorerStars(p).total
  },
  {
    id: 'eco-hero', icon: '♻️', target: 2,
    title: { ro: 'Eco-Erou', en: 'Eco Hero' },
    description: { ro: 'Termină 2 activități de mediu și reciclare.', en: 'Finish 2 environment and recycling activities.' },
    count: (p) => completedMatching(p, (id) => id.startsWith('civic-recycling') || id.startsWith('eco-station') || id.startsWith('civic-volunteering'))
  },
  {
    id: 'careful-pedestrian', icon: '🚦', target: 2,
    title: { ro: 'Pieton Atent', en: 'Careful Pedestrian' },
    description: { ro: 'Termină Semaforul și Urgențe și 112.', en: 'Finish Safe Crossing and Emergency Helper.' },
    count: (p) => completedMatching(p, (id) => id.startsWith('civic-safe-crossing') || id.startsWith('civic-emergency-112'))
  },
  {
    id: 'digital-citizen', icon: '🛡️', target: 2,
    title: { ro: 'Cetățean Digital', en: 'Digital Citizen' },
    description: { ro: 'Termină Cetățenia digitală și Detectivii Dezinformării.', en: 'Finish Digital Citizen and Misinformation Detectives.' },
    count: (p) => completedMatching(p, (id) => id.startsWith('civic-digital-citizen') || id.startsWith('misinformation-detectives'))
  },
  {
    id: 'reliable-friend', icon: '🤝', target: 3,
    title: { ro: 'Prieten de Nădejde', en: 'Reliable Friend' },
    description: { ro: 'Termină Cuvintele magice, Împărțim și Prietenul bun.', en: 'Finish Magic Words, Sharing Time and Good Friend.' },
    count: (p) => completedMatching(p, (id) => id.startsWith('civic-magic-words') || id.startsWith('civic-sharing') || id.startsWith('civic-good-friend'))
  }
]

export function passportBadges(progress: ActivityProgress[]): PassportBadge[] {
  return badgeRules.map((rule) => {
    const current = Math.min(rule.count(progress), rule.target)
    return {
      id: rule.id, icon: rule.icon, title: rule.title, description: rule.description,
      earned: current >= rule.target, current, target: rule.target
    }
  })
}

/** Island glow level 0–3 from stars earned there; access is never blocked. */
export function islandGlow(stars: number): 0 | 1 | 2 | 3 {
  if (stars >= 15) return 3
  if (stars >= 6) return 2
  if (stars >= 1) return 1
  return 0
}

/* ---------------- Weekly recommendations for parents ---------------- */

export type WeeklyRecommendations = {
  totalActivities: number
  totalStars: number
  excelled: { category: string; averageScore: number; count: number } | null
  needsPractice: { category: string; averageScore: number; count: number } | null
  untouchedIslands: IslandId[]
}

export function weeklyRecommendations(progress: ActivityProgress[], language: string): WeeklyRecommendations {
  const done = progress.filter((item) => item.completed)
  const byCategory = new Map<string, { sum: number; count: number }>()
  for (const item of done) {
    const category = getActivityPresentation(item.activityId, language).category
    const entry = byCategory.get(category) ?? { sum: 0, count: 0 }
    entry.sum += item.score
    entry.count += 1
    byCategory.set(category, entry)
  }
  const ranked = [...byCategory.entries()]
    .map(([category, { sum, count }]) => ({ category, averageScore: Math.round(sum / count), count }))
    .sort((a, b) => b.averageScore - a.averageScore || b.count - a.count)
  const stars = explorerStars(progress)
  const untouchedIslands = (Object.keys(stars.byIsland) as IslandId[]).filter((island) => stars.byIsland[island] === 0)
  return {
    totalActivities: done.length,
    totalStars: stars.total,
    excelled: ranked[0] ?? null,
    needsPractice: ranked.length > 1 ? ranked[ranked.length - 1] : null,
    untouchedIslands
  }
}

/* ---------------- Printable sheets (local SVG) ---------------- */

const escapeXml = (text: string) => text
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&apos;')

export function diplomaSvg(name: string, stars: number, language: string): string {
  const en = language.startsWith('en')
  const title = en ? 'Explorer Diploma' : 'Diploma Exploratorului'
  const line1 = en ? 'Proudly awarded to' : 'Se acordă cu mândrie lui'
  const line2 = en ? `for ${stars} explorer stars in Aventurio` : `pentru ${stars} stele de explorator în Aventurio`
  const line3 = en ? 'Keep exploring, learning and being kind!' : 'Continuă să explorezi, să înveți și să fii bun!'
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
<rect width="1123" height="794" fill="#fffaf3"/>
<rect x="36" y="36" width="1051" height="722" rx="36" fill="none" stroke="#ffb84d" stroke-width="8"/>
<rect x="58" y="58" width="1007" height="678" rx="28" fill="none" stroke="#e2608c" stroke-width="3" stroke-dasharray="10 8"/>
<text x="561" y="150" text-anchor="middle" font-family="Verdana, sans-serif" font-size="30" fill="#92899b">✦ AVENTURIO ✦</text>
<text x="561" y="235" text-anchor="middle" font-family="Verdana, sans-serif" font-size="64" font-weight="bold" fill="#39334f">🏆 ${escapeXml(title)}</text>
<text x="561" y="320" text-anchor="middle" font-family="Verdana, sans-serif" font-size="30" fill="#6d6484">${escapeXml(line1)}</text>
<text x="561" y="420" text-anchor="middle" font-family="Verdana, sans-serif" font-size="76" font-weight="bold" fill="#e2608c">${escapeXml(name)}</text>
<text x="561" y="500" text-anchor="middle" font-family="Verdana, sans-serif" font-size="34" fill="#45405c">⭐ ${escapeXml(line2)} ⭐</text>
<text x="561" y="580" text-anchor="middle" font-family="Verdana, sans-serif" font-size="28" fill="#6d6484">${escapeXml(line3)}</text>
<text x="561" y="680" text-anchor="middle" font-size="44">🌈 🧩 📚 🎨 ✨ 🌟</text>
</svg>`
}

export function tracingSheetSvg(language: string): string {
  const en = language.startsWith('en')
  const title = en ? 'Tracing sheet — letters and numbers' : 'Fișă de trasare — litere și cifre'
  const rows = ['A Ă Â B C D', 'E F G H I Î', 'J K L M N O', 'P R S Ș T Ț', '1 2 3 4 5 6', '7 8 9 10 ⭐ 🌈']
  const rowSvg = rows.map((row, r) => row.split(' ').map((glyph, c) =>
    `<text x="${130 + c * 175}" y="${215 + r * 95}" text-anchor="middle" font-family="Verdana, sans-serif" font-size="72" fill="none" stroke="#b9a8d9" stroke-width="2" stroke-dasharray="6 5">${escapeXml(glyph)}</text>`
  ).join('')).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
<rect width="1123" height="794" fill="#ffffff"/>
<text x="561" y="90" text-anchor="middle" font-family="Verdana, sans-serif" font-size="40" font-weight="bold" fill="#39334f">✏️ ${escapeXml(title)}</text>
${rowSvg}
</svg>`
}

export function sudokuSheetSvg(language: string): string {
  const en = language.startsWith('en')
  const title = en ? 'Kids Sudoku 4×4 — one of each per row and column' : 'Sudoku pentru copii 4×4 — câte unul pe rând și coloană'
  // A valid solved grid with some cells blanked for the child to fill.
  const solution = [['🍎', '🍌', '🍇', '🍓'], ['🍇', '🍓', '🍎', '🍌'], ['🍌', '🍎', '🍓', '🍇'], ['🍓', '🍇', '🍌', '🍎']]
  const blanks = new Set(['0-1', '0-3', '1-0', '1-2', '2-1', '2-3', '3-0', '3-2'])
  const cell = 130
  const x0 = 301
  const y0 = 170
  let cells = ''
  for (let r = 0; r < 4; r += 1) {
    for (let c = 0; c < 4; c += 1) {
      const x = x0 + c * cell
      const y = y0 + r * cell
      cells += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="${(r < 2) === (c < 2) ? '#fff6e8' : '#f2ecff'}" stroke="#8d7fc9" stroke-width="3"/>`
      if (!blanks.has(`${r}-${c}`)) {
        cells += `<text x="${x + cell / 2}" y="${y + cell / 2 + 26}" text-anchor="middle" font-size="64">${solution[r][c]}</text>`
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1123" height="794" viewBox="0 0 1123 794">
<rect width="1123" height="794" fill="#ffffff"/>
<text x="561" y="100" text-anchor="middle" font-family="Verdana, sans-serif" font-size="38" font-weight="bold" fill="#39334f">🧩 ${escapeXml(title)}</text>
${cells}
<text x="561" y="745" text-anchor="middle" font-family="Verdana, sans-serif" font-size="28" fill="#6d6484">🍎 🍌 🍇 🍓</text>
</svg>`
}

export function downloadSvg(filename: string, svg: string): void {
  const blob = new Blob([svg], { type: 'image/svg+xml' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

/* ---------------- School / weekend screen limits ---------------- */

/** Effective limit for a day: weekend value Sat/Sun, school value Mon–Fri,
 *  falling back to the classic daily limit when not configured. */
export function effectiveLimitMinutes(settings: AppSettings, date = new Date()): number {
  const day = date.getDay()
  const weekend = day === 0 || day === 6
  const configured = weekend ? settings.weekendLimitMinutes : settings.schoolDayLimitMinutes
  return configured ?? settings.dailyLimitMinutes
}

export { islandForActivity }
