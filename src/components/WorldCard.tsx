import { Link } from 'react-router-dom'

export type WorldCardData = { path: string; icon: string; title: string; detail: string; tone: string }
export function WorldCard({ world }: { world: WorldCardData }) {
  return <Link className={`world-card ${world.tone}`} to={world.path}>
    <span className="world-icon" aria-hidden="true">{world.icon}</span>
    <div><h3>{world.title}</h3><p>{world.detail}</p></div>
    <span className="card-arrow" aria-hidden="true">↗</span>
  </Link>
}
