import {useEffect,useState,type ReactNode} from 'react'
import {Link,useLocation} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import {settingsRepository} from '../data/settingsRepository'
function localDayKey(){const now=new Date();return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`}
export function ScreenTimeGuard({children,tickIntervalMs=60_000}:{children:ReactNode;tickIntervalMs?:number}){
 const{t}=useTranslation(),location=useLocation(),[limit,setLimit]=useState(60),[minutes,setMinutes]=useState(0)
 const isParentArea=location.pathname.startsWith('/parinti')
 useEffect(()=>{
  let day=localDayKey(),cancelled=false
  const key=()=>`aventurio-screen-time-${day}`
  const load=async()=>{const settings=await settingsRepository.get();if(!cancelled)setLimit(settings.dailyLimitMinutes)}
  setMinutes(Number(localStorage.getItem(key())??0))
  void load()
  const refresh=()=>void load()
  window.addEventListener('aventurio-settings-changed',refresh)
  const interval=window.setInterval(()=>{
   if(isParentArea||document.visibilityState==='hidden')return
   const currentDay=localDayKey()
   if(currentDay!==day){day=currentDay;setMinutes(0);localStorage.setItem(key(),'0')}
   setMinutes(current=>{const next=current+1;localStorage.setItem(key(),String(next));return next})
  },tickIntervalMs)
  return()=>{cancelled=true;window.clearInterval(interval);window.removeEventListener('aventurio-settings-changed',refresh)}
 },[isParentArea])
 if(!isParentArea&&limit>0&&minutes>=limit)return <main className="screen-time-block"><section role="alertdialog" aria-modal="true" aria-labelledby="screen-time-title"><div className="faith-icon">🌙</div><span className="eyebrow">AVENTURIO</span><h1 id="screen-time-title">{t('screenTime.title')}</h1><p>{t('screenTime.description',{minutes:limit})}</p><Link className="start-button" to="/parinti">{t('screenTime.parentLink')} →</Link></section></main>
 return <>{children}</>
}
