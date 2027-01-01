import {useState} from 'react'
import {useTranslation} from 'react-i18next'
import {MemoryMatchGame} from './MemoryMatchGame'
import {PatternGame} from './PatternGame'
import {LogicQuizActivity} from './LogicQuizActivity'
import {WordDetectiveGame} from './WordDetectiveGame'
import {AgeCategoryBadge} from './AgeCategoryBadge'
export function GamesHub(){const{t,i18n}=useTranslation(),[game,setGame]=useState<'memory'|'pattern'|'logic'|'detective'>('memory');return <main className="app-shell game-page"><div className="module-intro"><span className="eyebrow">{t('gameUi.libraryEyebrow')}</span><h1>{t('gameUi.libraryTitle')}</h1><p>{t('gameUi.libraryDescription')}</p><AgeCategoryBadge/></div><div className="game-selector"><button type="button" className={game==='memory'?'selected':''} aria-pressed={game==='memory'} onClick={()=>setGame('memory')}>{t('gameUi.memoryTitle')}</button><button type="button" className={game==='pattern'?'selected':''} aria-pressed={game==='pattern'} onClick={()=>setGame('pattern')}>{t('gameUi.patternTitle')}</button><button type="button" className={game==='logic'?'selected':''} aria-pressed={game==='logic'} onClick={()=>setGame('logic')}>{t('logic.title')}</button><button type="button" className={game==='detective'?'selected':''} aria-pressed={game==='detective'} onClick={()=>setGame('detective')}>🔎 {i18n.resolvedLanguage?.startsWith('en')?'Word Detective':'Detectivul de cuvinte'}</button></div>{game==='memory'?<MemoryMatchGame/>:game==='pattern'?<PatternGame/>:game==='logic'?<LogicQuizActivity/>:<WordDetectiveGame/>}</main>}
