import {useEffect,useMemo,useState} from 'react'
import {useTranslation} from 'react-i18next'
import {useAppStore} from '../state/useAppStore'
import {progressRepository} from '../data/progressRepository'
import {playUiSound} from '../utils/sound'
import {createMemoryDeck,isMatchingPair,type MemoryCard} from '../domain/activity'
const pairs=[{id:'sun',face:'☀️'},{id:'star',face:'⭐'},{id:'rainbow',face:'🌈'},{id:'flower',face:'🌼'},{id:'heart',face:'💜'},{id:'rocket',face:'🚀'}]
function shuffledDeck(){const deck=createMemoryDeck(pairs);for(let index=deck.length-1;index>0;index-=1){const other=Math.floor(Math.random()*(index+1));[deck[index],deck[other]]=[deck[other],deck[index]]}return deck}
export function MemoryMatchGame(){
 const{t}=useTranslation(),deck=useMemo(()=>shuffledDeck(),[]),[selected,setSelected]=useState<MemoryCard[]>([]),[matched,setMatched]=useState<string[]>([]),[moves,setMoves]=useState(0),complete=matched.length===pairs.length,activeProfileId=useAppStore(s=>s.activeProfileId),soundEnabled=useAppStore(s=>s.soundEnabled)
 useEffect(()=>{if(complete&&activeProfileId)void progressRepository.recordCompletion(activeProfileId,'memory-match',100)},[complete,activeProfileId])
 function choose(card:MemoryCard){if(matched.includes(card.pairId)||selected.some(item=>item.id===card.id))return;if(selected.length===2){setSelected([card]);return}const next=[...selected,card];setSelected(next);if(next.length===2){setMoves(count=>count+1);if(isMatchingPair(next[0],next[1])){playUiSound(soundEnabled);setMatched(current=>[...current,card.pairId]);setSelected([])}}}
 function restart(){setSelected([]);setMatched([]);setMoves(0)}
 return <section className="memory-game" aria-label={t('games.memoryTitle')}><div className="game-toolbar"><div><span className="eyebrow">{t('games.eyebrow')}</span><h2>{t('games.memoryTitle')}</h2></div><div className="move-counter"><strong>{moves}</strong><span>{t('games.moves')}</span></div></div><p className="game-instructions">{t('games.instructions')}</p><div className="memory-grid">{deck.map(card=>{const revealed=matched.includes(card.pairId)||selected.some(item=>item.id===card.id);return <button key={card.id} type="button" className={`memory-card ${revealed?'revealed':''} ${matched.includes(card.pairId)?'matched':''}`} onClick={()=>choose(card)} aria-label={revealed?t('games.revealedCard',{face:card.face}):t('games.hiddenCard')} aria-pressed={revealed} disabled={matched.includes(card.pairId)}><span>{revealed?card.face:'✦'}</span></button>})}</div><div className="game-footer"><span aria-live="polite">{complete?'🎉 '+t('games.complete'):t('games.found',{found:matched.length,total:pairs.length})}</span><button type="button" className="restart-button" onClick={restart}>↻ {t('games.restart')}</button></div></section>
}
