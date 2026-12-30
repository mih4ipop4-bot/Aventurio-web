import { useState } from 'react'
import { useTranslation } from 'react-i18next'
const missions = [{id:'observe',icon:'🔎'},{id:'count',icon:'🌟'},{id:'kindness',icon:'💛'}]
export function AdventureWorld(){
 const {t}=useTranslation()
 const [done,setDone]=useState<string[]>([])
 return <main className="app-shell adventure-page"><div className="module-intro"><span className="eyebrow">{t('adventure.eyebrow')}</span><h1>{t('adventure.title')}</h1><p>{t('adventure.description')}</p></div><div className="mission-progress"><strong>{done.length} / {missions.length}</strong><span>{t('adventure.completed')}</span><div><i style={{width:`${done.length/missions.length*100}%`}}/></div></div><div className="mission-list">{missions.map((mission,index)=><article className={`mission-card ${done.includes(mission.id)?'mission-done':''}`} key={mission.id}><span className="mission-number">{index+1}</span><span className="mission-icon">{mission.icon}</span><div className="mission-copy"><h2>{t(`adventure.missions.${index}.title`)}</h2><p>{t(`adventure.missions.${index}.detail`)}</p></div><button type="button" className="mission-toggle" aria-pressed={done.includes(mission.id)} onClick={()=>setDone(current=>current.includes(mission.id)?current.filter(id=>id!==mission.id):[...current,mission.id])}>{done.includes(mission.id)?'✓ ':''}{done.includes(mission.id)?t('adventure.done'):t('adventure.complete')}</button></article>)}</div>{done.length===missions.length&&<p className="mission-congrats" role="status">🏆 {t('adventure.congrats')}</p>}</main>
}
