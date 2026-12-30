import {useEffect,useState} from 'react'
import {useTranslation} from 'react-i18next'
import {useAppStore} from '../state/useAppStore'
import {isSpeechAvailable,speakText,stopSpeech} from '../utils/speech'
export function ReadAloudButton({text}:{text:string}){
 const{t,i18n}=useTranslation(),voiceEnabled=useAppStore(s=>s.voiceEnabled),[speaking,setSpeaking]=useState(false),available=isSpeechAvailable()
 useEffect(()=>()=>stopSpeech(),[])
 useEffect(()=>{if(!voiceEnabled){stopSpeech();setSpeaking(false)}},[voiceEnabled])
 function toggle(){if(speaking){stopSpeech();setSpeaking(false);return}const started=speakText(text,i18n.language==='en'?'en':'ro',()=>setSpeaking(false));setSpeaking(started)}
 return <button type="button" className="read-aloud-button" disabled={!voiceEnabled||!available} onClick={toggle} aria-pressed={speaking} title={!available ? t("voice.unavailable") : undefined}>{speaking?'■ '+t('voice.stop'):'🔊 '+t('voice.play')}</button>
}
