import {Fragment,useMemo,useState} from 'react'
import {useTranslation} from 'react-i18next'
import {useAppStore} from '../state/useAppStore'
import {progressRepository} from '../data/progressRepository'
import {learningAgeGroups,traceLessons} from '../domain/learningContent'
import {LetterTracingActivity} from './LetterTracingActivity'
import {CountingActivity} from './CountingActivity'
import {VocabularyActivity} from './VocabularyActivity'
import {LogicQuizActivity} from './LogicQuizActivity'
import {MathActivity} from './MathActivity'
import {ReadingActivity} from './ReadingActivity'
import {CurriculumPath} from './CurriculumPath'
import {AgeAdaptivePractice} from './AgeAdaptivePractice'
import {ScienceGeographyDiscovery} from './ScienceGeographyDiscovery'
import {AgeCategoryBadge} from './AgeCategoryBadge'
import {ColorHuntActivity,MagicShapesActivity,NumberTrainActivity,FirstLetterActivity,TimesTableActivity,RomaniaMapActivity,SolarSystemActivity} from './CatalogActivities'
import {AnimalSoundsActivity,ClapSyllablesActivity,AbacusMathActivity,TellingTimeActivity} from './CatalogActivities2'
import {FractionPizzaActivity} from './CatalogActivities3'
import {WordDetectiveGridActivity,CarpathianReadingActivity,StatesOfMatterActivity} from './CatalogActivities4'
import {PercentQuestActivity,BlueprintMathActivity,GrammarArenaActivity,CircuitSandboxActivity,WorldCapitalsActivity,LogicBlocksActivity} from './CatalogActivities5'
import {activeAgeCategory} from '../domain/ageCategories'
export function LearningHub(){
 const{t}=useTranslation()
 const[ageGroup,setAgeGroup]=useState<string>(()=>activeAgeCategory().id),[selectedLessonId,setSelectedLessonId]=useState('trace-L')
 const activeProfileId=useAppStore(s=>s.activeProfileId)
 const[catalogActivity,setCatalogActivity]=useState<'colors'|'shapes'|'train'|'animals'|'letter'|'syllables'|'abacus'|'clock'|'times'|'romania'|'solar'|'pizza'|'detective'|'reading'|'matter'|'percent'|'blueprint'|'grammar'|'circuit'|'capitals'|'blocks'>('colors')
 const group=learningAgeGroups.find(item=>item.id===ageGroup)??learningAgeGroups[0]
 const availableLessons=useMemo(()=>traceLessons.filter(lesson=>lesson.minAge<=group.max&&lesson.maxAge>=group.min),[group])
 const selectedLesson=availableLessons.find(lesson=>lesson.id===selectedLessonId)??availableLessons[0]??traceLessons[0]
 async function completeLesson(id:string){
  if(!activeProfileId)return
  await progressRepository.recordCompletion(activeProfileId,id,100)
  const romanianAlphabet='AĂÂBCDEFGHIÎJKLMNOPQRSȘTȚUVWXYZ'.split('')
  if(romanianAlphabet.includes(id.replace('trace-',''))){
   const completed=await progressRepository.listForProfile(activeProfileId)
   const traced=new Set(completed.filter(item=>item.completed).map(item=>item.activityId))
   if(romanianAlphabet.every(letter=>traced.has('trace-'+letter))){
    await progressRepository.recordCompletion(activeProfileId,'ro-letters-tracing-5-6',100)
   }
  }
 }
 const ageKey:Record<string,string>={all:'ageAll',early:'ageEarly',preschool:'agePreschool',primary:'agePrimary',older:'ageOlder'}
 const tracks=ageGroup==='all'?['early','preschool','primary','older']:[ageGroup]
 return <main className="app-shell learning-page"><div className="learning-intro"><span className="eyebrow">{t('learningPage.eyebrow')}</span><h1>{t('learningPage.title')}</h1><p>{t('learningPage.description')}</p><AgeCategoryBadge/></div><div className="age-filter"><label htmlFor="learning-age">{t('learningPage.ageLabel')}</label><select id="learning-age" value={ageGroup} onChange={event=>{setAgeGroup(event.target.value);setSelectedLessonId('trace-L')}}>{learningAgeGroups.map(item=><option key={item.id} value={item.id}>{t('learningPage.'+ageKey[item.id])}</option>)}</select></div>{tracks.map(track => <CurriculumPath key={track} ageGroup={track} />)}<section className="letter-library" aria-label={t('learningPage.traceTitle')}><div className="letter-library-heading"><div><span className="eyebrow">{t('learningPage.traceEyebrow')}</span><h2>{t('learningPage.traceTitle')}</h2></div><span>{availableLessons.length} {t('learningPage.lessons')}</span></div><div className="letter-picker">{availableLessons.map(lesson=><button type="button" key={lesson.id} className={selectedLesson.id===lesson.id?'selected':''} onClick={()=>setSelectedLessonId(lesson.id)} aria-pressed={selectedLesson.id===lesson.id}>{lesson.character}</button>)}</div></section><div className="learning-grid">{tracks.map(track => <Fragment key={track}><AgeAdaptivePractice ageGroup={track as 'early'|'preschool'|'primary'|'older'} /><ScienceGeographyDiscovery ageGroup={track as 'early'|'preschool'|'primary'|'older'} /></Fragment>)}<LetterTracingActivity key={selectedLesson.id} lesson={selectedLesson} onComplete={id=>void completeLesson(id)}/><CountingActivity/><VocabularyActivity/><LogicQuizActivity/><MathActivity/><ReadingActivity/></div><section className="catalog-section" aria-label="Catalog"><div className="letter-library-heading"><div><span className="eyebrow">CATALOG AVENTURIO</span><h2>{'Activități noi din catalog'}</h2></div></div><div className="game-selector">{([['colors','🎨 Culori'],['shapes','🔷 Forme'],['train','🚂 Trenulețul'],['animals','🐾 Animale'],['letter','🔤 Prima literă'],['syllables','👏 Silabe'],['abacus','🧮 Abac'],['clock','🕗 Ceasul'],['times','✖️ Înmulțirea'],['romania','🗺️ România'],['solar','🪐 Sistemul Solar'],['pizza','🍕 Pizza Fracțiilor'],['detective','🔎 Detectivul de Cuvinte'],['reading','🐻 Citire Carpați'],['matter','🧪 Stări de Agregare'],['percent','🏷️ Procente'],['blueprint','📐 Arie și Perimetru'],['grammar','🏟️ Gramatica'],['circuit','🔌 Circuitul Electric'],['capitals','🌍 Capitalele Lumii'],['blocks','🤖 Algoritmi fără Cod']] as const).map(([id,label])=><button type="button" key={id} className={catalogActivity===id?'selected':''} aria-pressed={catalogActivity===id} onClick={()=>setCatalogActivity(id)}>{label}</button>)}</div><div className="learning-grid">{catalogActivity==='colors'?<ColorHuntActivity/>:catalogActivity==='shapes'?<MagicShapesActivity/>:catalogActivity==='train'?<NumberTrainActivity/>:catalogActivity==='animals'?<AnimalSoundsActivity/>:catalogActivity==='letter'?<FirstLetterActivity/>:catalogActivity==='syllables'?<ClapSyllablesActivity/>:catalogActivity==='abacus'?<AbacusMathActivity/>:catalogActivity==='clock'?<TellingTimeActivity/>:catalogActivity==='times'?<TimesTableActivity/>:catalogActivity==='romania'?<RomaniaMapActivity/>:catalogActivity==='pizza'?<FractionPizzaActivity/>:catalogActivity==='detective'?<WordDetectiveGridActivity/>:catalogActivity==='reading'?<CarpathianReadingActivity/>:catalogActivity==='matter'?<StatesOfMatterActivity/>:catalogActivity==='percent'?<PercentQuestActivity/>:catalogActivity==='blueprint'?<BlueprintMathActivity/>:catalogActivity==='grammar'?<GrammarArenaActivity/>:catalogActivity==='circuit'?<CircuitSandboxActivity/>:catalogActivity==='capitals'?<WorldCapitalsActivity/>:catalogActivity==='blocks'?<LogicBlocksActivity/>:<SolarSystemActivity/>}</div></section></main>
}
