import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return <section className="section-page">
    <div className="section-illustration" aria-hidden="true">🧭</div>
    <h1>Nu găsim această aventură</h1>
    <p className="section-description">Pagina căutată nu există sau a fost mutată.</p>
    <Link className="start-button" to="/">Înapoi acasă</Link>
  </section>
}
