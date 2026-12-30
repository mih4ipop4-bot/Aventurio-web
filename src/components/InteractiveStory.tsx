import {useEffect,useState} from 'react'
import {useTranslation} from 'react-i18next'
import {useAppStore} from '../state/useAppStore'
import {progressRepository} from '../data/progressRepository'
import {ReadAloudButton} from './ReadAloudButton'
import {StoryAdventure} from './StoryAdventure'
export function InteractiveStory(){
 const{t}=useTranslation(),[step,setStep]=useState<'start'|'plant'|'sun'|'ending'>('start'),activeProfileId=useAppStore(s=>s.activeProfileId)
 useEffect(()=>{if(step==='ending'&&activeProfileId)void progressRepository.recordCompletion(activeProfileId,'story-glowing-seed',100)},[step,activeProfileId])
 const story={start:{title:t('story.startTitle'),text:t('story.startText'),choices:[{label:t('story.plantChoice'),next:'plant' as const},{label:t('story.sunChoice'),next:'sun' as const}]},plant:{title:t('story.plantTitle'),text:t('story.plantText'),choices:[{label:t('story.continue'),next:'ending' as const}]},sun:{title:t('story.sunTitle'),text:t('story.sunText'),choices:[{label:t('story.see'),next:'ending' as const}]},ending:{title:t('story.endTitle'),text:t('story.endText'),choices:[]}}
 const current=story[step]
 return <main className="app-shell story-page"><div className="module-intro"><span className="eyebrow">{t('story.eyebrow')}</span><h1>{t('story.title')}</h1><p>{t('story.description')}</p></div><article className="story-book"><div className="story-art" aria-hidden="true">{step==='ending'?'🌸':step==='plant'?'🌱':step==='sun'?'☀️':'🌰'}</div><span className="eyebrow">{t('story.tag')}</span><h2>{current.title}</h2><p>{current.text}</p><ReadAloudButton text={current.title+'. '+current.text}/><div className="story-choices">{current.choices.length?current.choices.map(choice=><button type="button" key={choice.next} className="story-choice" onClick={()=>setStep(choice.next)}>{choice.label}<span>→</span></button>):<button type="button" className="learning-action" onClick={()=>setStep('start')}>↻ {t('story.restart')}</button>}</div></article><StoryAdventure/></main>
}
