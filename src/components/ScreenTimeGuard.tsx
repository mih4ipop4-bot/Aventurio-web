import {useEffect,useRef,useState,type ReactNode} from 'react'
import {Link,useLocation} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
import {settingsRepository} from '../data/settingsRepository'
import {characters} from '../domain/characters'
import {readGuideId} from '../domain/ageCategories'
import {effectiveLimitMinutes} from '../domain/platformPhase2'
function localDayKey(){const now=new Date();return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`}
function readLocalStorage(key:string):{ok:boolean;value:string|null}{try{return{ok:true,value:window.localStorage.getItem(key)}}catch{return{ok:false,value:null}}}
function writeLocalStorage(key:string,value:string):boolean{try{window.localStorage.setItem(key,value);return true}catch{return false}}
function removeLocalStorage(key:string):boolean{try{window.localStorage.removeItem(key);return true}catch{return false}}
export function ScreenTimeGuard({children,tickIntervalMs=60_000}:{children:ReactNode;tickIntervalMs?:number}){
 const{t}=useTranslation(),location=useLocation(),[limit,setLimit]=useState(60),[minutes,setMinutes]=useState(0),parentLinkRef=useRef<HTMLAnchorElement>(null)
 const isParentArea=location.pathname.startsWith('/parinti')
 const tabId=useRef(`tab-${Math.random().toString(36).slice(2)}`)
 const isBlocked=!isParentArea&&limit>0&&minutes>=limit
 useEffect(()=>{
  let day=localDayKey(),cancelled=false,storageAvailable=true,fallbackMinutes=0
  const key=()=>`aventurio-screen-time-${day}`
  const leaseKey=()=>`${key()}-leader`
  const reconcileUsage=()=>{const currentDay=localDayKey();if(currentDay!==day){day=currentDay;fallbackMinutes=0}const stored=readLocalStorage(key());if(!stored.ok)storageAvailable=false;else fallbackMinutes=Number(stored.value??0);setMinutes(fallbackMinutes)}
  const releaseLeader=()=>{const stored=readLocalStorage(leaseKey());if(!stored.ok){storageAvailable=false;return}try{const lease=JSON.parse(stored.value??'null');if(lease?.owner===tabId.current&&!removeLocalStorage(leaseKey()))storageAvailable=false}catch{if(!removeLocalStorage(leaseKey()))storageAvailable=false}}
  const leaseDuration=Math.max(tickIntervalMs*2,1000)
  const load=async()=>{const settings=await settingsRepository.get();if(!cancelled)setLimit(effectiveLimitMinutes(settings))}
  reconcileUsage()
  void load()
  const refresh=()=>void load()
  const syncUsage=(event:StorageEvent)=>{
   if(event.key===key()){fallbackMinutes=Number(event.newValue??0);setMinutes(fallbackMinutes)}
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
   if(currentDay!==day){day=currentDay;fallbackMinutes=0;const stored=readLocalStorage(key());if(!stored.ok)storageAvailable=false;else fallbackMinutes=Number(stored.value??0);setMinutes(fallbackMinutes)}
   if(!storageAvailable){fallbackMinutes+=1;setMinutes(fallbackMinutes);return}
   const now=Date.now(),storedLease=readLocalStorage(leaseKey())
   if(!storedLease.ok){storageAvailable=false;fallbackMinutes+=1;setMinutes(fallbackMinutes);return}
   let lease:{owner:string;expiresAt:number}|null=null
   try{lease=JSON.parse(storedLease.value??'null')}catch{lease=null}
   if(lease&&lease.owner!==tabId.current&&lease.expiresAt>now)return
   if(!writeLocalStorage(leaseKey(),JSON.stringify({owner:tabId.current,expiresAt:now+leaseDuration}))){storageAvailable=false;fallbackMinutes+=1;setMinutes(fallbackMinutes);return}
   const storedUsage=readLocalStorage(key())
   if(!storedUsage.ok){storageAvailable=false;fallbackMinutes+=1;setMinutes(fallbackMinutes);return}
   const next=Number(storedUsage.value??0)+1
   if(!writeLocalStorage(key(),String(next))){storageAvailable=false;fallbackMinutes+=1;setMinutes(fallbackMinutes);return}
   fallbackMinutes=next;setMinutes(next)
  },tickIntervalMs)
  return()=>{cancelled=true;window.clearInterval(interval);window.removeEventListener('aventurio-settings-changed',refresh);window.removeEventListener('storage',syncUsage);window.removeEventListener('pageshow',resume);window.removeEventListener('pagehide',releaseLeader);document.removeEventListener('visibilitychange',resume);releaseLeader()}
 },[isParentArea])
 useEffect(()=>{if(isBlocked)parentLinkRef.current?.focus()},[isBlocked])
 if(isBlocked)return <main className="screen-time-block"><section role="alertdialog" aria-modal="true" aria-labelledby="screen-time-title" aria-describedby="screen-time-description" onKeyDown={event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();return}if(event.key==='Tab'){event.preventDefault();parentLinkRef.current?.focus()}}}>{(()=>{const guide=characters.find(c=>c.id===readGuideId())??characters[0];return <img className="screen-time-guide" src={guide.image} alt="" width={512} height={512}/>})()}<span className="eyebrow">AVENTURIO</span><h1 id="screen-time-title">{t('screenTime.title')}</h1><p id="screen-time-description">{t('screenTime.description',{minutes:limit})}</p><Link ref={parentLinkRef} className="start-button" to="/parinti">{t('screenTime.parentLink')} →</Link></section></main>
 return <>{children}</>
}
