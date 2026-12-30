import {useTranslation} from 'react-i18next'
type SectionHeadingProps={eyebrow:string;title:string;id?:string}
export function SectionHeading({eyebrow,title,id}:SectionHeadingProps){const{t}=useTranslation();return <div className="section-heading"><div><span className="eyebrow">{t(eyebrow)}</span><h2 id={id}>{t(title)}</h2></div><span className="section-decoration" aria-hidden="true">✧</span></div>}
