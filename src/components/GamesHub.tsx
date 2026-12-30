import {useState} from 'react'
import {useTranslation} from 'react-i18next'
import {MemoryMatchGame} from './MemoryMatchGame'
import {PatternGame} from './PatternGame'
export function GamesHub(){const{t}=useTranslation(),[game,setGame]=useState<'memory'|'pattern'>('memory');return <main className="app-shell game-page"><div className="module-intro"><span className="eyebrow">{t('games.libraryEyebrow')}</span><h1>{t('games.libraryTitle')}</h1><p>{t('games.libraryDescription')}</p></div><div className="game-selector"><button type="button" className={game==='memory'?'selected':''} aria-pressed={game==='memory'} onClick={()=>setGame('memory')}>{t('games.memoryTitle')}</button><button type="button" className={game==='pattern'?'selected':''} aria-pressed={game==='pattern'} onClick={()=>setGame('pattern')}>{t('games.patternTitle')}</button></div>{game==='memory'?<MemoryMatchGame/>:<PatternGame/>}</main>}
