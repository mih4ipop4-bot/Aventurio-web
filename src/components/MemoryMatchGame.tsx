import {useEffect,useMemo,useState} from 'react'
import {useTranslation} from 'react-i18next'
import {useAppStore} from '../state/useAppStore'
import {progressRepository} from '../data/progressRepository'
import {playUiSound} from '../utils/sound'
import {createMemoryDeck,isMatchingPair,type MemoryCard} from '../domain/activity'
import {activeAgeCategory} from '../domain/ageCategories'
const pairs=[{id:'sun',face:'☀️'},{id:'star',face:'⭐'},{id:'rainbow',face:'🌈'},{id:'flower',face:'🌼'},{id:'heart',face:'💜'},{id:'rocket',face:'🚀'}]
function shuffledDeck(pairCount:number){const deck=createMemoryDeck(pairs.slice(0,pairCount));for(let index=deck.length-1;index>0;index-=1){const other=Math.floor(Math.random()*(index+1));[deck[index],deck[other]]=[deck[other],deck[index]]}return deck}
export function MemoryMatchGame(){
 const{t}=useTranslation(),ageCategory=activeAgeCategory(),pairCount=ageCategory.params.memoryPairs,deck=useMemo(()=>shuffledDeck(pairCount),[pairCount]),[selected,setSelected]=useState<MemoryCard[]>([]),[matched,setMatched]=useState<string[]>([]),[moves,setMoves]=useState(0),complete=matched.length===pairCount,activeProfileId=useAppStore(s=>s.activeProfileId),soundEnabled=useAppStore(s=>s.soundEnabled)
 useEffect(()=>{if(complete&&activeProfileId)void progressRepository.recordCompletion(activeProfileId,ageCategory.id==='early'?'mini-memory-3-4':'memory-match',100)},[complete,activeProfileId,ageCategory.id])
 function choose(card:MemoryCard){if(matched.includes(card.pairId)||selected.some(item=>item.id===card.id))return;if(selected.length===2){setSelected([card]);return}const next=[...selected,card];setSelected(next);if(next.length===2){setMoves(count=>count+1);if(isMatchingPair(next[0],next[1])){playUiSound(soundEnabled);setMatched(current=>[...current,card.pairId]);setSelected([])}}}
 function restart(){setSelected([]);setMatched([]);setMoves(0)}
 return <section className="memory-game" aria-label={t('gameUi.memoryTitle')}><div className="game-toolbar"><div><span className="eyebrow">{t('gameUi.eyebrow')}</span><h2>{t('gameUi.memoryTitle')}</h2></div><div className="move-counter"><strong>{moves}</strong><span>{t('gameUi.moves')}</span></div></div><p className="game-instructions">{t('gameUi.instructions')}</p><div className="memory-grid">{deck.map(card=>{const revealed=matched.includes(card.pairId)||selected.some(item=>item.id===card.id);return <button key={card.id} type="button" className={`memory-card ${revealed?'revealed':''} ${matched.includes(card.pairId)?'matched':''}`} onClick={()=>choose(card)} aria-label={revealed?t('gameUi.revealedCard',{face:card.face}):t('gameUi.hiddenCard')} aria-pressed={revealed} disabled={matched.includes(card.pairId)}><span>{revealed?card.face:'✦'}</span></button>})}</div><div className="game-footer"><span aria-live="polite">{complete?'🎉 '+t('gameUi.complete'):t('gameUi.found',{found:matched.length,total:pairCount})}</span><button type="button" className="restart-button" onClick={restart}>↻ {t('gameUi.restart')}</button></div></section>
}
