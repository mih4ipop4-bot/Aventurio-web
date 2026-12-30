import { Link } from 'react-router-dom'

type SectionPageProps = { icon: string; title: string; description: string; ageNote?: string }
export function SectionPage({ icon, title, description, ageNote = 'Activitățile vor fi adaptate pe grupe de vârstă.' }: SectionPageProps) {
  return <section className="section-page">
    <Link className="back-link" to="/">← Înapoi la Aventurio</Link>
    <div className="section-illustration" aria-hidden="true">{icon}</div>
    <p className="eyebrow">LUMEA AVENTURIO</p>
    <h1>{title}</h1>
    <p className="section-description">{description}</p>
    <div className="coming-panel">
      <span aria-hidden="true">✨</span>
      <div><strong>Pregătim această aventură!</strong><p>{ageNote}</p></div>
    </div>
  </section>
}
