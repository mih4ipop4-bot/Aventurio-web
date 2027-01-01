import {useTranslation} from 'react-i18next'
import type {AventurioCharacter} from '../domain/characters'
type CharacterCardProps={character:AventurioCharacter}
export function CharacterCard({character}:CharacterCardProps){const{t}=useTranslation();return <article className={`character-card character-${character.color}`}><div className="character-portrait" aria-hidden="true"><img src={character.image} alt="" width={512} height={512} loading="lazy" /></div><div className="character-copy"><div className="character-name-row"><h3>{character.name}</h3><span>{character.age}{' '}{t('characters.years')}</span></div><strong>{t(`characters.${character.id}Role`,{defaultValue:character.role})}</strong><p>{t(`characters.${character.id}Intro`,{defaultValue:character.introduction})}</p></div></article>}
