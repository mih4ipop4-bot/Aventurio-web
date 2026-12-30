import {useRef,useState} from 'react'
import {useTranslation} from 'react-i18next'
import {advanceTrace,type TracePoint} from '../domain/tracing'
import type {TraceLesson} from '../domain/learningContent'
import {useAppStore} from '../state/useAppStore'
import {playUiSound} from '../utils/sound'
type Props={lesson:TraceLesson;onComplete?:(activityId:string)=>void}
export function LetterTracingActivity({lesson,onComplete}:Props){
 const{t}=useTranslation()
 const[points,setPoints]=useState<TracePoint[]>([]),[progress,setProgress]=useState(0),[complete,setComplete]=useState(false),[hint,setHint]=useState('')
 const svgRef=useRef<SVGSVGElement>(null),drawing=useRef(false),soundEnabled=useAppStore(s=>s.soundEnabled),first=lesson.path[0],last=lesson.path[lesson.path.length-1],isDigit=/^\d$/.test(lesson.character)
 const guide=lesson.path.map((p,i)=>`${i===0?'M':'L'} ${p.x} ${p.y}`).join(' ')
 function localPoint(event:React.PointerEvent<SVGSVGElement>):TracePoint|null{const rect=svgRef.current?.getBoundingClientRect();if(!rect||!rect.width||!rect.height)return null;return{x:(event.clientX-rect.left)*300/rect.width,y:(event.clientY-rect.top)*300/rect.height}}
 function begin(event:React.PointerEvent<SVGSVGElement>){if(complete)return;const p=localPoint(event);if(!p)return;if(Math.hypot(p.x-first.x,p.y-first.y)>30){setHint(t('tracing.startError'));return}drawing.current=true;event.currentTarget.setPointerCapture(event.pointerId);setPoints([p]);setProgress(advanceTrace(p,lesson.path,0).progress);setHint(t('tracing.goodStart'))}
 function move(event:React.PointerEvent<SVGSVGElement>){if(!drawing.current||complete)return;const p=localPoint(event);if(!p)return;const result=advanceTrace(p,lesson.path,progress,27);if(!result.accepted){setHint(t('tracing.offPath'));return}setPoints(current=>[...current,p]);setProgress(result.progress);if(result.complete){setComplete(true);drawing.current=false;setHint(t('tracing.complete',{character:lesson.character}));playUiSound(soundEnabled);onComplete?.(lesson.id)}else setHint(t('tracing.goodMove'))}
 function reset(){drawing.current=false;setPoints([]);setProgress(0);setComplete(false);setHint(t('tracing.startHint'))}
 const drawn=points.map((p,i)=>`${i===0?'M':'L'} ${p.x} ${p.y}`).join(' ')
 return <section className="learning-card tracing-card" aria-labelledby="trace-title"><div className="learning-card-heading"><div><span className="eyebrow">{t('tracing.eyebrow')}</span><h2 id="trace-title">{t('tracing.follow')} {t(isDigit?'tracing.digit':'tracing.letter')} {lesson.character}</h2></div><span className="learning-icon">✍️</span></div><p className="learning-description">{t('tracing.label'+lesson.character,{defaultValue:lesson.label})}. {t('tracing.instruction')}</p><div className="trace-progress" role="progressbar" aria-label={t('tracing.progress')} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress*100)}><span style={{width:`${Math.round(progress*100)}%`}}/></div><svg ref={svgRef} className="trace-board" viewBox="0 0 300 300" role="img" aria-label={t('tracing.board',{character:lesson.character})} onPointerDown={begin} onPointerMove={move} onPointerUp={()=>{drawing.current=false}} onPointerCancel={()=>{drawing.current=false}}><path d={guide} className="trace-guide"/><path d={drawn} className="trace-ink"/><circle cx={first.x} cy={first.y} r="13" className="trace-start"/><circle cx={first.x} cy={first.y} r="4" fill="white"/><circle cx={last.x} cy={last.y} r="10" className="trace-end"/></svg><div className="trace-feedback" aria-live="polite">{hint&&(complete?'🎉':'💡')} {hint}</div><button type="button" className="learning-action" onClick={reset}>↻ {t('tracing.retry')}</button></section>
}
