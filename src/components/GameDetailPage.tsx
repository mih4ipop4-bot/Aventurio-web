import { Link, Navigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { MemoryMatchGame } from './MemoryMatchGame'
import { PatternGame } from './PatternGame'
import { LogicQuizActivity } from './LogicQuizActivity'
import { WordDetectiveGame } from './WordDetectiveGame'
import { BilingualMemoryGame } from './CatalogActivities'
import { OddOneOutGame } from './CatalogActivities2'
import { KidsSudokuGame, LogicScaleGame } from './CatalogActivities3'
import { BilingualCrosswordGame, CaesarCipherGame } from './CatalogActivities5'

const games = {
  memory: { icon: '🧠', ro: 'Jocul memoriei', en: 'Memory Match', component: MemoryMatchGame },
  bilingual: { icon: '🌍', ro: 'Memorie bilingvă', en: 'Bilingual Memory', component: BilingualMemoryGame },
  odd: { icon: '🔍', ro: 'Ce nu se potrivește?', en: 'Odd One Out', component: OddOneOutGame },
  pattern: { icon: '🧩', ro: 'Șiruri și modele', en: 'Patterns', component: PatternGame },
  crossword: { icon: '✏️', ro: 'Cuvinte încrucișate', en: 'Bilingual Crossword', component: BilingualCrosswordGame },
  cipher: { icon: '🕵️', ro: 'Cifrul lui Cezar', en: 'Caesar Cipher', component: CaesarCipherGame },
  sudoku: { icon: '🔢', ro: 'Sudoku pentru copii', en: 'Kids Sudoku', component: KidsSudokuGame },
  scale: { icon: '⚖️', ro: 'Balanța logică', en: 'Logic Scale', component: LogicScaleGame },
  logic: { icon: '💡', ro: 'Quiz de logică', en: 'Logic Quiz', component: LogicQuizActivity },
  detective: { icon: '🔎', ro: 'Detectivul de cuvinte', en: 'Word Detective', component: WordDetectiveGame }
}

export function GameDetailPage() {
  const { gameId } = useParams()
  const { i18n } = useTranslation()
  const en = i18n.resolvedLanguage?.startsWith('en')
  const game = gameId ? games[gameId as keyof typeof games] : undefined
  if (!game) return <Navigate to="/jocuri" replace />
  const Activity = game.component
  return (
    <main className="app-shell game-detail-page">
      <Link className="back-link" to="/jocuri">← {en ? 'All games' : 'Toate jocurile'}</Link>
      <header className="game-detail-heading">
        <span className="game-detail-icon" aria-hidden="true">{game.icon}</span>
        <div><span className="eyebrow">{en ? 'YOUR GAME' : 'JOCUL TĂU'}</span><h1>{en ? game.en : game.ro}</h1></div>
      </header>
      <Activity />
      <nav className="game-detail-nav"><Link to="/aventuri">{en ? 'Explore missions →' : 'Descoperă misiunile →'}</Link><Link to="/jocuri">{en ? '← Game library' : '← Biblioteca de jocuri'}</Link></nav>
    </main>
  )
}
