import type { AventurioCharacter } from '../domain/characters'

type CharacterCardProps = { character: AventurioCharacter }
export function CharacterCard({ character }: CharacterCardProps) {
  return <article className={`character-card character-${character.color}`}>
    <div className="character-portrait" aria-hidden="true">{character.emoji}</div>
    <div className="character-copy">
      <div className="character-name-row"><h3>{character.name}</h3><span>{character.age} ani</span></div>
      <strong>{character.role}</strong>
      <p>{character.introduction}</p>
    </div>
  </article>
}
