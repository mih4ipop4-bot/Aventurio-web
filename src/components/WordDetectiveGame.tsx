import {useState} from 'react'
import {useTranslation} from 'react-i18next'
import {progressRepository} from '../data/progressRepository'
import {useAppStore} from '../state/useAppStore'
import {playUiSound} from '../utils/sound'

const rounds=[
 {question:{ro:'Care dintre acestea nu este un animal?',en:'Which of these is not an animal?'},options:[{ro:'🐶 Câine',en:'🐶 Dog'},{ro:'🐱 Pisică',en:'🐱 Cat'},{ro:'🚗 Mașină',en:'🚗 Car'}],answer:2},
 {question:{ro:'Care dintre acestea nu este un fruct?',en:'Which of these is not a fruit?'},options:[{ro:'🍎 Măr',en:'🍎 Apple'},{ro:'🍌 Banană',en:'🍌 Banana'},{ro:'🧦 Șosetă',en:'🧦 Sock'}],answer:2},
 {question:{ro:'Care dintre acestea nu este un mijloc de transport?',en:'Which of these is not a means of transport?'},options:[{ro:'🚲 Bicicletă',en:'🚲 Bicycle'},{ro:'🚌 Autobuz',en:'🚌 Bus'},{ro:'🌳 Copac',en:'🌳 Tree'}],answer:2},
 {question:{ro:'Care dintre acestea nu este o formă geometrică?',en:'Which of these is not a geometric shape?'},options:[{ro:'🔵 Cerc',en:'🔵 Circle'},{ro:'🔺 Triunghi',en:'🔺 Triangle'},{ro:'🍞 Pâine',en:'🍞 Bread'}],answer:2},
 {question:{ro:'Care dintre acestea nu este un fenomen al vremii?',en:'Which of these is not a weather condition?'},options:[{ro:'☀️ Soare',en:'☀️ Sunshine'},{ro:'🌧️ Ploaie',en:'🌧️ Rain'},{ro:'🐟 Pește',en:'🐟 Fish'}],answer:2},
 {question:{ro:'Care dintre acestea nu este un obiect școlar?',en:'Which of these is not a school item?'},options:[{ro:'📚 Cărți',en:'📚 Books'},{ro:'✏️ Creion',en:'✏️ Pencil'},{ro:'🍓 Căpșună',en:'🍓 Strawberry'}],answer:2}
]
export function WordDetectiveGame(){
 const{t,i18n}=useTranslation(),english=i18n.resolvedLanguage?.startsWith('en')??false
 const[round,setRound]=useState(0),[choice,setChoice]=useState<number|null>(null),[score,setScore]=useState(0),[finished,setFinished]=useState(false)
 const activeProfileId=useAppStore(s=>s.activeProfileId),soundEnabled=useAppStore(s=>s.soundEnabled)
 const current=rounds[round],correct=choice===current.answer
 function select(index:number){if(choice!==null||finished)return;setChoice(index);const ok=index===current.answer;playUiSound(soundEnabled,ok?'success':'tap');if(ok){const next=score+1;setScore(next);if(next===rounds.length&&activeProfileId)void progressRepository.recordCompletion(activeProfileId,'word-detective-basic',100)}}
 function advance(){if(!correct)return;if(round===rounds.length-1){setFinished(true);return}setRound(value=>value+1);setChoice(null)}
 function replay(){setRound(0);setChoice(null);setScore(0);setFinished(false)}
 return <section className="learning-card logic-card" aria-labelledby="detective-title">
  <div className="learning-card-heading"><div><span className="eyebrow">{english?'OBSERVE • THINK • DISCOVER':'OBSERVĂ • GÂNDEȘTE • DESCOPERĂ'}</span><h2 id="detective-title">{english?'Word Detective':'Detectivul de cuvinte'}</h2></div><span className="learning-icon">🔎</span></div>
  {finished?<><p className="learning-description" aria-live="polite">{english?`Wonderful! You solved all ${score} challenges.`:`Minunat! Ai rezolvat toate cele ${score} provocări.`}</p><button type="button" className="learning-action" onClick={replay}>{english?'Play again':'Joacă din nou'} ↻</button></>:<>
   <p className="learning-description">{english?'Find the item that does not belong.':'Găsește obiectul care nu se potrivește.'} • {english?'Round':'Runda'} {round+1}/{rounds.length} • {english?'Score':'Scor'}: {score}</p>
   <h3 className="logic-sequence">{english?current.question.en:current.question.ro}</h3>
   <div className="answer-options">{current.options.map((option,index)=><button key={option.en} type="button" className={choice===index?(correct?'correct':'incorrect'):''} onClick={()=>select(index)} aria-pressed={choice===index} disabled={choice!==null}>{english?option.en:option.ro}</button>)}</div>
   <p className="quiz-feedback" aria-live="polite">{choice===null?(english?'Choose your answer.':'Alege răspunsul.'):correct?(english?'🎉 Correct! Great observation!':'🎉 Corect! Ai observat foarte bine!'):(english?'Not quite. Try once more.':'Nu chiar. Mai încearcă o dată.')}</p>
   {choice!==null&&<button type="button" className="learning-action" onClick={()=>correct?advance():setChoice(null)}>{correct?(english?'Next challenge':'Următoarea provocare'):(english?'Try again':'Încearcă din nou')} →</button>}
  </>}
 </section>
}
