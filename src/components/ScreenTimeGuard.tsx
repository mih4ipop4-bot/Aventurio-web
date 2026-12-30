import {useEffect,useRef,useState,type ReactNode} from 'react'
import {Link,useLocation} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import {settingsRepository} from '../data/settingsRepository'
function localDayKey(){const now=new Date();return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`}
export function ScreenTimeGuard({children,tickIntervalMs=60_000}:{children:ReactNode;tickIntervalMs?:number}){
 const{t}=useTranslation(),location=useLocation(),[limit,setLimit]=useState(60),[minutes,setMinutes]=useState(0),parentLinkRef=useRef<HTMLAnchorElement>(null)
 const isParentArea=location.pathname.startsWith('/parinti')
 const tabId=useRef(`tab-${Math.random().toString(36).slice(2)}`)
 const isBlocked=!isParentArea&&limit>0&&minutes>=limit
 useEffect(()=>{
  let day=localDayKey(),cancelled=false
  const key=()=>`aventurio-screen-time-${day}`
  const leaseKey=()=>`${key()}-leader`
  const reconcileUsage=()=>{const currentDay=localDayKey();if(currentDay!==day)day=currentDay;setMinutes(Number(localStorage.getItem(key())??0))}
  const releaseLeader=()=>{try{const lease=JSON.parse(localStorage.getItem(leaseKey())??'null');if(lease?.owner===tabId.current)localStorage.removeItem(leaseKey())}catch{localStorage.removeItem(leaseKey())}}
  const leaseDuration=Math.max(tickIntervalMs*2,1000)
  const load=async()=>{const settings=await settingsRepository.get();if(!cancelled)setLimit(settings.dailyLimitMinutes)}
  setMinutes(Number(localStorage.getItem(key())??0))
  void load()
  const refresh=()=>void load()
  const syncUsage=(event:StorageEvent)=>{
   if(event.key===key())setMinutes(Number(event.newValue??0))
   else if(event.key===null)reconcileUsage()
  }
  const resume=()=>{if(document.visibilityState==='hidden')releaseLeader();else reconcileUsage()}
  window.addEventListener('pageshow',resume)
  window.addEventListener('pagehide',releaseLeader)
  document.addEventListener('visibilitychange',resume)
  window.addEventListener('aventurio-settings-changed',refresh)
  window.addEventListener('storage',syncUsage)
  const interval=window.setInterval(()=>{
   if(isParentArea||document.visibilityState==='hidden')return
   const currentDay=localDayKey()
   if(currentDay!==day){day=currentDay;setMinutes(Number(localStorage.getItem(key())??0))}
   const now=Date.now()
   let lease:{owner:string;expiresAt:number}|null=null
   try{lease=JSON.parse(localStorage.getItem(leaseKey())??'null')}catch{lease=null}
   if(lease&&lease.owner!==tabId.current&&lease.expiresAt>now)return
   localStorage.setItem(leaseKey(),JSON.stringify({owner:tabId.current,expiresAt:now+leaseDuration}))
   setMinutes(current=>{const next=current+1;localStorage.setItem(key(),String(next));return next})
  },tickIntervalMs)
  return()=>{cancelled=true;window.clearInterval(interval);window.removeEventListener('aventurio-settings-changed',refresh);window.removeEventListener('storage',syncUsage);window.removeEventListener('pageshow',resume);window.removeEventListener('pagehide',releaseLeader);document.removeEventListener('visibilitychange',resume);releaseLeader()}
 },[isParentArea])
 useEffect(()=>{if(isBlocked)parentLinkRef.current?.focus()},[isBlocked])
 if(isBlocked)return <main className="screen-time-block"><section role="alertdialog" aria-modal="true" aria-labelledby="screen-time-title" aria-describedby="screen-time-description" onKeyDown={event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();return}if(event.key==='Tab'){event.preventDefault();parentLinkRef.current?.focus()}}}><div className="faith-icon">🌙</div><span className="eyebrow">AVENTURIO</span><h1 id="screen-time-title">{t('screenTime.title')}</h1><p id="screen-time-description">{t('screenTime.description',{minutes:limit})}</p><Link ref={parentLinkRef} className="start-button" to="/parinti">{t('screenTime.parentLink')} →</Link></section></main>
 return <>{children}</>
}
