import {Link} from 'react-router-dom'
import {useTranslation} from 'react-i18next'
export type WorldCardData={path:string;icon:string;titleKey:string;detailKey:string;tone:string}
export function WorldCard({world}:{world:WorldCardData}){const{t}=useTranslation();return <Link className={`world-card ${world.tone}`} to={world.path}><span className="world-icon" aria-hidden="true">{world.icon}</span><div><h3>{t(world.titleKey)}</h3><p>{t(world.detailKey)}</p></div><span className="card-arrow" aria-hidden="true">↗</span></Link>}
