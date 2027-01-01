import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { AgeCategoryBadge } from './AgeCategoryBadge'

const games = [
  { id: 'memory', icon: '🧠', ro: 'Jocul memoriei', en: 'Memory Match', detailRo: 'Găsește perechile ascunse.', detailEn: 'Find the hidden pairs.' },
  { id: 'bilingual', icon: '🌍', ro: 'Memorie bilingvă', en: 'Bilingual Memory', detailRo: 'Descoperă cuvinte în română și engleză.', detailEn: 'Discover words in Romanian and English.' },
  { id: 'odd', icon: '🔍', ro: 'Ce nu se potrivește?', en: 'Odd One Out', detailRo: 'Găsește elementul diferit.', detailEn: 'Find the item that does not belong.' },
  { id: 'pattern', icon: '🧩', ro: 'Șiruri și modele', en: 'Patterns', detailRo: 'Continuă șirul logic.', detailEn: 'Continue the logical pattern.' },
  { id: 'crossword', icon: '✏️', ro: 'Cuvinte încrucișate', en: 'Bilingual Crossword', detailRo: 'Completează cuvintele și indiciile.', detailEn: 'Complete the words and clues.' },
  { id: 'cipher', icon: '🕵️', ro: 'Cifrul lui Cezar', en: 'Caesar Cipher', detailRo: 'Descifrează mesajul secret.', detailEn: 'Decode the secret message.' },
  { id: 'sudoku', icon: '🔢', ro: 'Sudoku pentru copii', en: 'Kids Sudoku', detailRo: 'Așază numerele fără repetiții.', detailEn: 'Place numbers without repeats.' },
  { id: 'scale', icon: '⚖️', ro: 'Balanța logică', en: 'Logic Scale', detailRo: 'Găsește echilibrul corect.', detailEn: 'Find the correct balance.' },
  { id: 'logic', icon: '💡', ro: 'Quiz de logică', en: 'Logic Quiz', detailRo: 'Rezolvă întrebări de gândire.', detailEn: 'Solve reasoning questions.' },
  { id: 'detective', icon: '🔎', ro: 'Detectivul de cuvinte', en: 'Word Detective', detailRo: 'Explorează indiciile și cuvintele.', detailEn: 'Explore clues and words.' }
]

export function GamesHub() {
  const { t, i18n } = useTranslation()
  const en = i18n.resolvedLanguage?.startsWith('en')
  return (
    <main className="app-shell game-page">
      <div className="module-intro">
        <span className="eyebrow">{t('gameUi.libraryEyebrow')}</span>
        <h1>{t('gameUi.libraryTitle')}</h1>
        <p>{en ? 'Choose a game to open its own page and play without a crowded menu.' : 'Alege un joc pentru a-i deschide pagina proprie și joacă fără un meniu aglomerat.'}</p>
        <AgeCategoryBadge />
      </div>
      <div className="individual-game-grid">
        {games.map((game) => (
          <Link className="individual-game-card" key={game.id} to={`/jocuri/${game.id}`}>
            <span className="individual-game-icon" aria-hidden="true">{game.icon}</span>
            <span className="individual-game-copy">
              <strong>{en ? game.en : game.ro}</strong>
              <small>{en ? game.detailEn : game.detailRo}</small>
            </span>
            <span className="individual-game-arrow" aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </main>
  )
}
